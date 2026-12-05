import reference from './data/generation-one.json' with { type: 'json' };

const moves = new Set(reference.moveIdentifiers);
const items = new Set(reference.itemConstants);
export const generationOneSources = reference.sources;

export function isGenerationOneMove(move) {
  const identifier =
    reference.moveAliases[move.name] || move.name.toLowerCase().replaceAll(' ', '-');
  return moves.has(identifier);
}

export function isGenerationOneItem(item) {
  if (item.move) {
    const match = item.name.match(/^TM(\d{2})(?:\s|$)/);
    return (
      !!match &&
      Number(match[1]) >= 1 &&
      Number(match[1]) <= reference.maximumTm &&
      isGenerationOneMove(item.move)
    );
  }
  const constant = reference.itemAliases[item.name] || item.name.toUpperCase().replaceAll(' ', '_');
  return items.has(constant);
}

// Fail closed if a later edit accidentally reintroduces later-generation/custom entries.
// This classifies identity only: types, prices, effects and TM assignments remain PBA data.
export function validateGenerationOne(guide, kind) {
  const accepts = kind === 'moves' ? isGenerationOneMove : isGenerationOneItem;
  const invalid = guide.entries.filter((entry) => !accepts(entry));
  if (invalid.length)
    throw new Error(`Fora da primeira geração: ${invalid.map((entry) => entry.name).join(', ')}`);
  return guide;
}
