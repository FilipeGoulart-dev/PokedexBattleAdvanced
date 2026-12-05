import { towns } from './guide.js';

// Curated, schematic positions. The Markdown supplies encounter data, not coordinates.
const routes = [
  [1, 200, 355, 1],
  [2, 200, 265, 2],
  [3, 275, 127, 3],
  [4, 410, 122, 3],
  [5, 480, 201, 4],
  [6, 480, 329, 4],
  [7, 414, 265, 6],
  [8, 577, 271, 6],
  [9, 577, 119, 5],
  [10, 697, 219, 5],
  [11, 575, 382, 4],
  [12, 669, 348, 6],
  [13, 648, 436, 7],
  [14, 608, 474, 7],
  [15, 548, 491, 7],
  [16, 305, 259, 6],
  [17, 270, 389, 7],
  [18, 367, 491, 7],
  [19, 480, 544, 9],
  [20, 399, 578, 9],
  [21, 200, 492, 9],
  [22, 143, 306, 10],
  [23, 90, 268, 11],
  [24, 480, 88, 3],
  [25, 575, 70, 3],
].map(([number, x, y, chapter]) => ({
  id: `route-${number}`,
  name: `Rota ${number}`,
  pt: 'Rota de Kanto',
  kind: 'route',
  number,
  x,
  y,
  chapter,
  desc: 'Os encontros abaixo correspondem às áreas desta rota registradas no Markdown.',
}));

export const mapNodes = [
  ...towns.map(({ pokemon, pois = [], ...town }) => ({
    ...town,
    // Keep landmarks separate from reference-game gifts and legendary encounters.
    pois: pois
      .filter((poi) => !poi.startsWith('Encontro com '))
      .map((poi) => (poi === 'Eevee na mansão' ? 'Mansão de Celadon' : poi)),
  })),
  ...routes,
  {
    id: 'safari',
    name: 'Safari Zone',
    pt: 'Zona Safari',
    kind: 'forest',
    x: 480,
    y: 435,
    chapter: 7,
    desc: 'Explore os registros das áreas Norte, Leste, Oeste e Centro da Zona Safari.',
  },
  {
    id: 'tower',
    name: 'Pokémon Tower',
    pt: 'Torre Pokémon',
    kind: 'poi',
    x: 711,
    y: 314,
    chapter: 6,
    desc: 'Consulte os encontros dos diferentes andares da Torre Pokémon.',
  },
  {
    id: 'diglett',
    name: 'Diglett’s Cave',
    pt: 'Caverna de Diglett',
    kind: 'cave',
    x: 375,
    y: 347,
    chapter: 4,
    desc: 'Consulte a caverna e suas áreas de cogumelos, conforme o Markdown.',
  },
  {
    id: 'victory',
    name: 'Victory Road',
    pt: 'Estrada da Vitória',
    kind: 'cave',
    x: 90,
    y: 205,
    chapter: 11,
    desc: 'Encontros dos três andares da Estrada da Vitória registrados no documento.',
  },
  {
    id: 'volcano',
    name: 'Cinnabar Volcano',
    pt: 'Vulcão de Cinnabar',
    kind: 'cave',
    x: 121,
    y: 566,
    chapter: 9,
    desc: 'Os andares, as tocas e a câmara de lava do vulcão descritos no Markdown.',
  },
  {
    id: 'unmapped',
    name: 'Sem posição definida',
    pt: 'Locais do Markdown',
    kind: 'unmapped',
    desc: 'O documento informa os encontros destas áreas, mas não permite posicioná-las com segurança no mapa. Os registros continuam disponíveis aqui.',
  },
];

export const routePaths = [
  'M200 405V129H275L350 104L410 129H480',
  'M480 70V382H669V271H480L357 259H270V491H608V455L669 417V106H577L480 129',
  'M669 417L608 455V491H480',
  'M480 491V435',
  'M200 306H90V126',
  'M480 70H610',
];
export const seaPath = 'M200 405V578H480V491';
