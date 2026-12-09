import { readFile } from 'node:fs/promises';
import { parseLocationsMarkdown } from '../src/parseLocationsMarkdown.js';

try {
  const markdown = await readFile(
    new URL('../src/data/pba_localizacoes_pokemon.md', import.meta.url),
    'utf8',
  );
  const catalogue = JSON.parse(
    await readFile(new URL('../src/data/pokemon.json', import.meta.url), 'utf8'),
  );
  const { coverage } = parseLocationsMarkdown(
    markdown,
    catalogue.filter((p) => p.id <= 151),
  );
  console.log(
    `Markdown válido: ${coverage.includedSpecies} Pokémon da Pokédex e ${coverage.includedRecords} registros de aparição.`,
  );
  for (const entry of coverage.excludedSpecies) {
    console.log(`Preservado no arquivo, fora da Pokédex de Kanto: #${entry.id} ${entry.name}.`);
  }
} catch (error) {
  console.error(`Não foi possível validar as localizações: ${error.message}`);
  process.exitCode = 1;
}
