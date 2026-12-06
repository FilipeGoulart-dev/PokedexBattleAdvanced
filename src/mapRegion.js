import { mapNodes } from './data/kanto-map.js';
import locations from './data/pba-locations.js';
import pokemon from './data/pokemon.json';
import { buildMapIndex } from './kantoMap.js';

// Índice compartilhado: destinos do mapa com áreas e registros de encontro.
export const region = buildMapIndex(locations, pokemon, mapNodes);
