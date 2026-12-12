import pokemon from './data/pokemon.json' with { type: 'json' };

// A ficha, os seletores e o progresso usam as mesmas espécies. `referenceOnly`
// indica a origem dos dados, não uma restrição de uso. Formas não ganham IDs aqui.
export { pokemon };
export const pokemonById = Object.fromEntries(pokemon.map((p) => [p.id, p]));
export const validPokemonIds = new Set(pokemon.map((p) => p.id));
export const dexCount = pokemon.length.toLocaleString('pt-BR');

export function sanitizePokemonId(value, validIds = validPokemonIds) {
  const id = typeof value === 'string' && /^\d+$/.test(value) ? Number(value) : value;
  return validIds.has(id) ? id : null;
}

export function sanitizePokemonIds(ids, validIds = validPokemonIds) {
  if (!Array.isArray(ids)) return [];
  const unique = new Set();
  for (const value of ids) {
    const id = sanitizePokemonId(value, validIds);
    if (id !== null) unique.add(id);
  }
  return [...unique];
}
