import kanto from './data/kanto-learnsets.json' with { type: 'json' };
import national from './data/national-learnsets.json' with { type: 'json' };
import { pokemon } from './pokedex.js';

// Mesma normalização do importador: "Double-Edge" -> "doubleedge".
export const moveKey = (value) =>
  String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

const EMPTY = new Map();

/** Índice do catálogo da PBA Wiki (golpes da 1ª geração) por chave normalizada. */
export function buildMoveCatalogue(moves) {
  return new Map(moves.map((move) => [moveKey(move.name), move]));
}

export const learnsetSource = kanto.source;
const nationalMoves = buildMoveCatalogue(Object.values(national.moves));
const keys = Object.fromEntries(
  Object.entries(national.moves).map(([id, move]) => [id, moveKey(move.name)]),
);

// Expande os códigos da PokeAPI no mesmo formato de FR/LG. Uma espécie só
// entra uma vez, na ordem da Pokédex, e nunca combina máquinas de jogos distintos.
const learnsetData = { moves: kanto.moves, species: {} };
for (const { id } of pokemon) {
  if (kanto.species[id]) {
    learnsetData.species[id] = kanto.species[id];
    continue;
  }
  const entry = national.species[id];
  if (!entry) continue;
  const { game, levelUp, machines, evYield } = entry;
  learnsetData.species[id] = {
    game: national.games[game],
    levelUp: levelUp.map(([level, move]) => [level, keys[move]]),
    machines: machines.map((move) => [national.machines[game][move], keys[move]]),
    evYield,
  };
}

export function referenceGame(pokemonId) {
  return learnsetData.species[pokemonId]?.game || null;
}

/** Na referência nacional, a Wiki só fornece a tradução, não o poder ou a categoria. */
export function moveInfo(key, catalogue = EMPTY, data = learnsetData, reference = false) {
  const guide = catalogue.get(key);
  const move = reference
    ? nationalMoves.get(key)
    : guide || data.moves[key] || nationalMoves.get(key);
  if (!move) return null;
  return {
    key,
    name: move.name,
    portugueseName: guide?.portugueseName || null,
    type: move.type,
    category: move.category,
    power: move.power,
    accuracy: move.accuracy,
    pp: move.pp,
    inCatalogue: Boolean(guide),
    catalogueId: guide?.id || null,
  };
}

export function hasLearnset(pokemonId, data = learnsetData) {
  return Boolean(data.species[pokemonId]);
}

export function evYield(pokemonId, data = learnsetData) {
  return data.species[pokemonId]?.evYield || {};
}

/** Golpes por nível (sem duplicatas exatas) e por máquina de um Pokémon. */
export function learnsetFor(pokemonId, catalogue = EMPTY, data = learnsetData) {
  const entry = data.species[pokemonId];
  if (!entry) return null;
  const info = (key) => moveInfo(key, catalogue, data, Boolean(entry.game));
  const seen = new Set();
  const levelUp = [];
  for (const [level, key] of entry.levelUp) {
    const id = `${level}-${key}`;
    if (seen.has(id)) continue;
    seen.add(id);
    levelUp.push({ level, ...info(key) });
  }
  levelUp.sort((a, b) => a.level - b.level);
  const machines = entry.machines.map(([machine, key]) => ({ machine, ...info(key) }));
  return { levelUp, machines };
}

export const levelLabel = (level) => (level === 0 ? 'Evolução' : `Nv. ${level}`);

/** Todos os golpes distintos que o Pokémon pode aprender por nível ou máquina. */
export function learnableMoves(pokemonId, catalogue = EMPTY, data = learnsetData) {
  const set = learnsetFor(pokemonId, catalogue, data);
  if (!set) return [];
  const byKey = new Map();
  for (const move of set.levelUp) {
    if (!byKey.has(move.key)) byKey.set(move.key, { ...move, source: levelLabel(move.level) });
  }
  for (const move of set.machines) {
    if (!byKey.has(move.key)) byKey.set(move.key, { ...move, source: move.machine });
  }
  return [...byKey.values()];
}

/** Índice reverso: quais Pokémon aprendem um golpe (por nome em inglês do catálogo). */
export function learnersOf(moveName, data = learnsetData) {
  const key = moveKey(moveName);
  const result = [];
  for (const [id, entry] of Object.entries(data.species)) {
    const levels = entry.levelUp.filter(([, k]) => k === key).map(([level]) => level);
    const machine = entry.machines.find(([, k]) => k === key)?.[0] || null;
    if (levels.length || machine)
      result.push({ id: Number(id), level: levels.length ? Math.min(...levels) : null, machine });
  }
  return result.sort((a, b) => a.id - b.id);
}
