import movesMarkdown from './pba_golpes_pokemon.md?raw';
import itemsMarkdown from './pba_itens_pokemon.md?raw';
import { parseMovesMarkdown, parseItemsMarkdown } from '../parseGuideMarkdown.js';

import { validateGenerationOne } from '../generationOne.js';

export const movesGuide = validateGenerationOne(parseMovesMarkdown(movesMarkdown), 'moves');
export const itemsGuide = validateGenerationOne(parseItemsMarkdown(itemsMarkdown), 'items');
