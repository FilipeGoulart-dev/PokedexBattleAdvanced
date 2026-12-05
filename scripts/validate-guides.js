import { readFileSync } from 'node:fs';
import { parseMovesMarkdown, parseItemsMarkdown } from '../src/parseGuideMarkdown.js';
import { validateGenerationOne } from '../src/generationOne.js';
import { itemImage } from '../src/guideCatalogue.js';

const read = (name) => readFileSync(new URL(`../src/data/${name}`, import.meta.url), 'utf8');
const moves = validateGenerationOne(parseMovesMarkdown(read('pba_golpes_pokemon.md')), 'moves');
const items = validateGenerationOne(parseItemsMarkdown(read('pba_itens_pokemon.md')), 'items');
let illustrated = 0;
for (const item of items.entries) {
  if (item.move && !moves.entries.some((move) => move.name === item.move.name))
    console.log(
      `Nota: ${item.name} ensina ${item.move.name}, que não consta no Markdown de golpes. Tipo não inferido.`,
    );
  const image = itemImage(item, moves.entries);
  if (!image) continue;
  const bytes = readFileSync(new URL(`../public/items/${image.file}`, import.meta.url));
  if (bytes.subarray(1, 4).toString() !== 'PNG') throw new Error(`Imagem inválida: ${image.file}`);
  illustrated++;
}
console.log(
  `Guias válidos: ${moves.entries.length} golpes e ${items.entries.length} itens. ${illustrated} itens com imagem; ${items.entries.length - illustrated} sem correspondência confirmada.`,
);
