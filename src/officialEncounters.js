import data from './data/official-encounters.json' with { type: 'json' };
import { pokemonById } from './pokedex.js';

export const versions = Object.entries(data.versions).map(([id, name]) => ({
  id: Number(id),
  name,
}));
export const regions = [
  { id: 1, name: 'Kanto', image: 'kanto' },
  { id: 2, name: 'Johto', image: 'johto' },
  { id: 3, name: 'Hoenn', image: 'hoenn' },
  { id: 4, name: 'Sinnoh', image: 'sinnoh' },
  { id: 5, name: 'Unova', image: 'unova' },
  { id: 6, name: 'Kalos', image: 'kalos' },
  { id: 7, name: 'Alola', image: 'alola' },
  { id: 8, name: 'Galar', image: 'galar', mapHeight: 2263 },
  { id: 10, name: 'Paldea', image: 'paldea' },
];
const areaLabels = {
  '': 'Área principal',
  '1f': '1º andar',
  '2f': '2º andar',
  b1f: 'Subsolo 1',
  b2f: 'Subsolo 2',
};
export const methodLabels = {
  walk: 'Caminhando',
  surf: 'Surf',
  'old-rod': 'Old Rod',
  'good-rod': 'Good Rod',
  'super-rod': 'Super Rod',
  'rock-smash': 'Rock Smash',
  headbutt: 'Headbutt',
  'headbutt-low': 'Headbutt · árvore comum',
  'headbutt-normal': 'Headbutt · árvore',
  'headbutt-high': 'Headbutt · árvore rara',
  'feebas-tile-fishing': 'Pesca no ponto de Feebas',
  overworld: 'No mapa',
  'overworld-water': 'Na água',
  'overworld-flying': 'Voando',
  'max-raid': 'Max Raid',
  wanderer: 'Pokémon errante',
  'wanderer-water': 'Pokémon errante na água',
  'bubbling-spots': 'Ponto de bolhas',
  'berry-trees': 'Árvores de frutas',
};
export const conditionLabels = {
  'time-morning': 'Manhã',
  'time-day': 'Dia',
  'time-night': 'Noite',
  'swarm-yes': 'Durante surto',
  'swarm-no': 'Sem surto',
  'radar-on': 'Poké Radar ativo',
  'radar-off': 'Sem Poké Radar',
  'slot2-none': 'Sem cartucho extra',
  'season-spring': 'Primavera',
  'season-summer': 'Verão',
  'season-autumn': 'Outono',
  'season-winter': 'Inverno',
};
export function readable(value) {
  return value.replaceAll('-', ' ');
}
// O filtro usa o número da espécie, nunca o ID de uma forma alternativa.
export function getPlaces(regionId, versionId, pokemonId = null) {
  const ids = new Set(
    data.records
      .filter(
        (r) => r[0] === Number(versionId) && (pokemonId == null || r[2] === Number(pokemonId)),
      )
      .map((r) => r[1]),
  );
  return Object.entries(data.locations)
    .filter(([id, loc]) => loc[0] === Number(regionId) && ids.has(Number(id)))
    .map(([id, loc]) => ({ id: Number(id), name: loc[1], slug: loc[2] }))
    .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR', { numeric: true }));
}
export function getEncounters(placeId, versionId, pokemonId = null) {
  return data.records
    .filter(
      (r) =>
        r[0] === Number(versionId) &&
        r[1] === Number(placeId) &&
        (pokemonId == null || r[2] === Number(pokemonId)),
    )
    .map((r) => ({
      pokemonId: r[2],
      name: pokemonById[r[2]]?.name || `#${r[2]}`,
      form: r[3],
      area: areaLabels[r[4]] || readable(r[4]),
      method: methodLabels[r[5]] || readable(r[5]),
      min: r[6],
      max: r[7],
      rarity: r[8],
      conditions: r[9].map((v) => conditionLabels[v] || readable(v)),
    }));
}
export function nodeForSlug(slug) {
  const route = slug.match(/^kanto-(?:sea-)?route-(\d+)$/);
  if (route && Number(route[1]) <= 25) return `route-${Number(route[1])}`;
  return (
    {
      'pallet-town': 'pallet',
      'viridian-city': 'viridian',
      'pewter-city': 'pewter',
      'cerulean-city': 'cerulean',
      'lavender-town': 'lavender',
      'celadon-city': 'celadon',
      'saffron-city': 'saffron',
      'vermilion-city': 'vermilion',
      'fuchsia-city': 'fuchsia',
      'cinnabar-island': 'cinnabar',
      'indigo-plateau': 'indigo',
      'mt-moon': 'moon',
      'seafoam-islands': 'seafoam',
      'power-plant': 'power',
      'viridian-forest': 'forest',
      'rock-tunnel': 'rock',
      'pokemon-tower': 'tower',
      'digletts-cave': 'diglett',
      'victory-road': 'victory',
      'kanto-safari-zone': 'safari',
    }[slug] || null
  );
}
