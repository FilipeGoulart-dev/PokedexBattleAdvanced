import learnsetData from './data/kanto-learnsets.json' with { type: 'json' };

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

export const learnsetSource = learnsetData.source;

/**
 * Dados de um golpe para exibição. Golpes presentes no catálogo da PBA Wiki usam
 * nome em português, categoria e poder do catálogo; os demais vêm de FR/LG.
 */
export function moveInfo(key, catalogue = EMPTY, data = learnsetData) {
  const base = data.moves[key];
  const guide = catalogue.get(key);
  if (!base && !guide) return null;
  return {
    key,
    name: guide?.name || base.name,
    portugueseName: guide?.portugueseName || null,
    type: guide?.type || base.type,
    category: guide?.category || base.category,
    power: guide ? guide.power : base.power,
    accuracy: guide ? guide.accuracy : base.accuracy,
    pp: guide ? guide.pp : base.pp,
    inCatalogue: Boolean(guide),
    catalogueId: guide?.id || null,
  };
}

export function hasLearnset(pokemonId, data = learnsetData) {
  return Boolean(data.species[String(pokemonId)]);
}

export function evYield(pokemonId, data = learnsetData) {
  return data.species[String(pokemonId)]?.evYield || {};
}

/** Golpes por nível (sem duplicatas exatas) e por MT/MO de um Pokémon. */
export function learnsetFor(pokemonId, catalogue = EMPTY, data = learnsetData) {
  const entry = data.species[String(pokemonId)];
  if (!entry) return null;
  const seen = new Set();
  const levelUp = [];
  for (const [level, key] of entry.levelUp) {
    const id = `${level}-${key}`;
    if (seen.has(id)) continue;
    seen.add(id);
    levelUp.push({ level, ...moveInfo(key, catalogue, data) });
  }
  levelUp.sort((a, b) => a.level - b.level);
  const machines = entry.machines.map(([machine, key]) => ({
    machine,
    ...moveInfo(key, catalogue, data),
  }));
  return { levelUp, machines };
}

/** Todos os golpes distintos que o Pokémon pode aprender por nível ou MT/MO. */
export function learnableMoves(pokemonId, catalogue = EMPTY, data = learnsetData) {
  const set = learnsetFor(pokemonId, catalogue, data);
  if (!set) return [];
  const byKey = new Map();
  for (const move of set.levelUp) {
    if (!byKey.has(move.key)) byKey.set(move.key, { ...move, source: `Nv. ${move.level}` });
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
