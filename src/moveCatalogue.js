import { movesGuide } from './data/pba-guides.js';
import { buildMoveCatalogue } from './learnsets.js';

// Catálogo de golpes da PBA Wiki indexado para cruzar com os golpes aprendidos (FR/LG).
export const moveCatalogue = buildMoveCatalogue(movesGuide.entries);
