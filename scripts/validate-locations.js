import { readFile } from 'node:fs/promises';
import { pokemon } from '../src/pokedex.js';
import { parseLocationsMarkdown } from '../src/parseLocationsMarkdown.js';

try {
  const markdown = await readFile(
    new URL('../src/data/pba_localizacoes_pokemon.md', import.meta.url),
    'utf8',
  );
  const { coverage } = parseLocationsMarkdown(markdown, pokemon);
  console.log(
    `Markdown válido: ${coverage.includedSpecies} espécies documentadas e ${coverage.includedRecords} registros de aparição.`,
  );
  for (const entry of coverage.excludedSpecies) {
    console.log(`Preservado no arquivo, fora da Pokédex nacional: #${entry.id} ${entry.name}.`);
  }
} catch (error) {
  console.error(`Não foi possível validar as localizações: ${error.message}`);
  process.exitCode = 1;
}
