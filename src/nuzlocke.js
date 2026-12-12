import { sanitizePokemonId } from './pokedex.js';

// Modo Nuzlocke: o primeiro encontro de cada área é o único que pode ser capturado,
// e Pokémon derrotados são considerados perdidos.

export const NUZLOCKE_STATUS = {
  alive: { label: 'Na equipe / vivo', short: 'Vivo' },
  boxed: { label: 'No PC', short: 'No PC' },
  fainted: { label: 'Derrotado (perdido)', short: 'Perdido' },
  missed: { label: 'Fugiu / não capturado', short: 'Fugiu' },
};

export const NUZLOCKE_RULES = [
  'Só o primeiro Pokémon encontrado em cada área pode ser capturado.',
  'Se ele desmaiar, está perdido: mova para o PC e não use mais.',
  'Dê apelido a todos para criar laços (opcional, mas recomendado).',
  'Cláusula de duplicata (opcional): se o primeiro encontro for uma espécie já registrada, você pode tentar o próximo.',
];

export function emptyNuzlocke() {
  return { startedAt: null, encounters: {} };
}

/** Valida dados salvos (localStorage/backup), descartando entradas inválidas. */
export function sanitizeNuzlocke(value, validAreas, validPokemon) {
  const clean = emptyNuzlocke();
  if (!value || typeof value !== 'object') return clean;
  if (typeof value.startedAt === 'string') clean.startedAt = value.startedAt;
  for (const [area, entry] of Object.entries(value.encounters || {})) {
    if (!validAreas.has(area) || !entry || typeof entry !== 'object') continue;
    const pokemonId = sanitizePokemonId(entry.pokemonId, validPokemon);
    if (pokemonId === null) continue;
    clean.encounters[area] = {
      pokemonId,
      status: NUZLOCKE_STATUS[entry.status] ? entry.status : 'alive',
      nickname: typeof entry.nickname === 'string' ? entry.nickname.slice(0, 16) : '',
    };
  }
  return clean;
}

export function setEncounter(run, area, patch, now = new Date()) {
  const encounters = { ...run.encounters };
  if (patch === null) delete encounters[area];
  else encounters[area] = { status: 'alive', nickname: '', ...encounters[area], ...patch };
  return { startedAt: run.startedAt || now.toISOString(), encounters };
}

export function nuzlockeSummary(run) {
  const entries = Object.values(run.encounters);
  const count = (status) => entries.filter((e) => e.status === status).length;
  return {
    total: entries.length,
    alive: count('alive'),
    boxed: count('boxed'),
    fainted: count('fainted'),
    missed: count('missed'),
  };
}

/** Espécies repetidas (para a cláusula de duplicata). */
export function duplicateSpecies(run) {
  const seen = new Map();
  for (const [area, entry] of Object.entries(run.encounters)) {
    seen.set(entry.pokemonId, [...(seen.get(entry.pokemonId) || []), area]);
  }
  return new Set([...seen].filter(([, areas]) => areas.length > 1).map(([id]) => id));
}
