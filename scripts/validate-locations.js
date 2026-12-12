import { readFile } from 'node:fs/promises';
import { pokemon } from '../src/pokedex.js';

try {
  const data = JSON.parse(
    await readFile(new URL('../src/data/game-locations.json', import.meta.url), 'utf8'),
  );
  if (!data.source?.name || data.source?.fileName !== 'game-locations.json') {
    throw new Error('origem ou nome do arquivo inválido.');
  }
  if (!data.species || Object.keys(data.species).length !== pokemon.length) {
    throw new Error('a cobertura não corresponde à Pokédex nacional.');
  }
  let encounterRecords = 0;
  let speciesWithEncounters = 0;
  for (const p of pokemon) {
    const entry = data.species[p.id];
    if (!entry || entry.status !== 'game' || !Array.isArray(entry.encounters)) {
      throw new Error(`dados ausentes ou inválidos para #${p.id} ${p.name}.`);
    }
    if (entry.encounters.length) speciesWithEncounters++;
    for (const [index, row] of entry.encounters.entries()) {
      const context = `#${p.id}, encontro ${index + 1}`;
      if (
        typeof row.location !== 'string' ||
        !row.location.trim() ||
        !Number.isInteger(row.min) ||
        !Number.isInteger(row.max) ||
        row.min < 1 ||
        row.max > 100 ||
        row.min > row.max ||
        typeof row.weight !== 'number' ||
        row.weight < 0 ||
        !['dia', 'noite', 'sempre'].includes(row.period)
      ) {
        throw new Error(`${context}: localização, nível, peso ou horário inválido.`);
      }
      encounterRecords++;
    }
  }
  if (
    encounterRecords !== data.coverage?.encounterRecords ||
    speciesWithEncounters !== data.coverage?.speciesWithEncounters
  ) {
    throw new Error('os totais declarados não correspondem aos registros.');
  }
  console.log(
    `Dados válidos: ${speciesWithEncounters} espécies com encontros e ${encounterRecords} registros em ${data.coverage.encounterTables} tabelas.`,
  );
} catch (error) {
  console.error(`Não foi possível validar as localizações: ${error.message}`);
  process.exitCode = 1;
}
