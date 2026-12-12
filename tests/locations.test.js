import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseLocationsMarkdown } from '../src/parseLocationsMarkdown.js';
import {
  filterWikiEncounters,
  formatChance,
  wikiPokemonUrl,
  WIKI_POKEDEX,
} from '../src/locations.js';

const markdown = readFileSync(
  new URL('../src/data/pba_localizacoes_pokemon.md', import.meta.url),
  'utf8',
);
const pokemon = JSON.parse(readFileSync(new URL('../src/data/pokemon.json', import.meta.url)));
const data = parseLocationsMarkdown(markdown, pokemon);
const onePokemon = [pokemon[0]];
const table = '| Localização | Nível | Chance | Horário |\n|---|---|---|---|\n';
const empty =
  '*Sem registros de aparição nas localizações do mapa* (evolução, evento ou obtenção especial).';
const fixture = (body, species = 1, records = 1) =>
  `# PBA Wiki\n\nLista completa das localizações de **${species} Pokémon** (${records} registros de aparição), extraída de [pbawiki.server.tec.br](${WIKI_POKEDEX}) em 04/12/2026.\n\n${body}`;
const section = (body) => `## #001 Bulbasaur\n*Planta / Veneno*\n\n${body}`;
const goodRow = '| Floresta Viridiana | Nv 4–6 | 0.09% | noite |';

test('the supplied Markdown covers all 151 Kanto Pokémon and all 1,016 encounter rows', () => {
  assert.equal(data.source.format, 'markdown');
  assert.equal(data.source.fileName, 'pba_localizacoes_pokemon.md');
  assert.equal(data.source.url, WIKI_POKEDEX);
  assert.equal(data.source.extractedAt, '2026-12-04');
  assert.equal(data.coverage.documentSpecies, 152);
  assert.equal(data.coverage.documentRecords, 1016);
  assert.equal(data.coverage.includedSpecies, 152);
  assert.equal(data.coverage.includedRecords, 1016);
  for (const p of pokemon.filter((p) => p.id <= 151)) {
    const entry = data.species[p.id];
    assert.ok(entry);
    assert.equal(entry.status, 'documented');
    assert.equal(new URL(entry.sourceUrl).origin, 'https://pbawiki.server.tec.br');
    for (const row of entry.encounters) {
      assert.ok(row.location.length > 0);
      assert.ok(row.min >= 1 && row.max <= 100 && row.min <= row.max);
      assert.ok(row.chance >= 0 && row.chance <= 100);
      assert.ok(['dia', 'noite', 'sempre'].includes(row.period));
      assert.equal(row.version, undefined);
    }
  }
  assert.ok(pokemon.every((p) => !Object.hasOwn(p, 'encounters')));
});

test('o catálogo nacional inclui Kingdra sem inventar encontros para referências e Coop', () => {
  assert.ok(markdown.includes('## #230 Kingdra'));
  assert.deepEqual(data.coverage.excludedSpecies, []);
  assert.deepEqual(data.species[230].encounters, []);
  assert.equal(data.species[230].status, 'documented');
  for (const id of [152, 443, 444, 445, 700, 1025]) assert.equal(data.species[id], undefined);
  const kanto = parseLocationsMarkdown(markdown, pokemon.slice(0, 151));
  assert.deepEqual(kanto.coverage.excludedSpecies, [{ id: 230, name: 'Kingdra' }]);
});

test('explicit no-record declarations are data, not missing imports or inferred capture methods', () => {
  assert.equal(Object.values(data.species).filter((entry) => !entry.encounters.length).length, 40);
  assert.deepEqual(data.species[2].encounters, []);
  assert.deepEqual(data.species[150].encounters, []);
  assert.equal(data.species[2].status, 'documented');
  assert.equal(data.species[150].status, 'documented');
});

test('new Markdown records replace the old partial locations without merging or changing their order', () => {
  assert.deepEqual(data.species[1].encounters, [
    { location: 'Floresta Viridiana', min: 4, max: 6, chance: 0.09, period: 'noite' },
  ]);
  assert.equal(data.species[3].encounters[0].location, 'Zona Safari Norte');
  assert.equal(data.species[10].encounters.length, 12);
  assert.equal(data.species[10].encounters[0].location, 'Pewter City (árvores e jardim de flores)');
  assert.equal(data.species[10].encounters[11].chance, 70);
  assert.equal(data.species[7].encounters[2].location, 'route_24_water');
  assert.equal(data.species[148].encounters[0].location, 'Ilhas Seafoam – o lago');
});

test('Viridian Forest interior and exterior names are corrected without changing encounter details', () => {
  for (const [id, min, max, interiorChance, exteriorChance] of [
    [10, 3, 5, 40, 70],
    [11, 5, 5, 60, 30],
    [13, 3, 5, 40, 70],
    [14, 4, 6, 60, 30],
  ]) {
    const encounters = data.species[id].encounters;
    for (const [location, chance] of [
      ['Parte interna da Floresta de Viridian', interiorChance],
      ['Arredores da Floresta de Viridian', exteriorChance],
    ]) {
      assert.deepEqual(
        encounters.filter((row) => row.location === location),
        [{ location, min, max, chance, period: 'sempre' }],
      );
    }
  }
  assert.doesNotMatch(
    markdown,
    /Floresta Viridian(?:a)?\s*[–-]\s*(?:interior sem manteiga|exterior sem manteiga|beedrill interior|beedrill exterior)/i,
  );
});

test('day/night filtering includes always-available rows without summing percentages', () => {
  const rows = data.species[25].encounters;
  assert.equal(rows.length, 4);
  assert.equal(filterWikiEncounters(rows, 'dia').length, 3);
  assert.equal(filterWikiEncounters(rows, 'noite').length, 2);
  assert.equal(filterWikiEncounters(rows, 'noite')[1].chance, 27.99);
  assert.equal(formatChance(0.09), '0,09%');
  assert.equal(formatChance(100), '100%');
  assert.equal(formatChance('2.5'), '2,5%');
  for (const unknown of [undefined, null, '', Number.NaN]) assert.equal(formatChance(unknown), '—');
});

test('source links preserve the wiki spellings of names with punctuation and symbols', () => {
  for (const p of pokemon.filter((p) => p.id <= 151))
    assert.equal(data.species[p.id].sourceUrl, wikiPokemonUrl(p));
  assert.equal(wikiPokemonUrl(pokemon[28]), WIKI_POKEDEX + '/Nidoran%20F');
  assert.equal(wikiPokemonUrl(pokemon[31]), WIKI_POKEDEX + '/Nidoran%20M');
  assert.equal(wikiPokemonUrl(pokemon[121]), WIKI_POKEDEX + '/Mr.%20Mime');
  assert.equal(wikiPokemonUrl(pokemon[82]), WIKI_POKEDEX + "/Farfetch'd");
});

test('parser supports CRLF, decimal commas, single levels, escaped pipes, and retains duplicate rows', () => {
  const row = '| Lago \\| caverna | Nv. 5 | 2,32% | sempre |';
  const input = fixture(section(table + row + '\n' + row), 1, 2).replaceAll('\n', '\r\n');
  const result = parseLocationsMarkdown(input, onePokemon);
  assert.deepEqual(result.species[1].encounters, [
    { location: 'Lago | caverna', min: 5, max: 5, chance: 2.32, period: 'sempre' },
    { location: 'Lago | caverna', min: 5, max: 5, chance: 2.32, period: 'sempre' },
  ]);
});

test('parser rejects invalid rows, levels, chances, times and incomplete tables', () => {
  for (const row of [
    '| Local | Nv 8–3 | 5% | dia |',
    '| Local | Nv 0–3 | 5% | dia |',
    '| Local | Nv 1–101 | 5% | dia |',
    '| Local | Nv 1–3 | 101% | dia |',
    '| Local | Nv 1–3 | 5% | tarde |',
    '| Local | Nv 1–3 | 5 | dia |',
    '| Local | Nv 1–3 | 5% |',
    '| Local | Nv 1–3 | 5% | dia',
  ])
    assert.throws(() => parseLocationsMarkdown(fixture(section(table + row)), onePokemon));
  assert.throws(() => parseLocationsMarkdown(fixture(section(goodRow)), onePokemon), /cabeçalho/);
});

test('parser rejects duplicate IDs, missing catalogue entries, wrong names and declared totals', () => {
  const full = section(table + goodRow);
  assert.throws(
    () => parseLocationsMarkdown(fixture(full + '\n' + full, 2, 2), onePokemon),
    /duplicado/,
  );
  assert.throws(
    () => parseLocationsMarkdown(fixture(full.replace('Bulbasaur', 'Charmander')), onePokemon),
    /incompatível/,
  );
  assert.throws(() => parseLocationsMarkdown(fixture(full), pokemon), /ausente/);
  assert.throws(() => parseLocationsMarkdown(fixture(full, 1, 2), onePokemon), /totais/);
  assert.throws(() => parseLocationsMarkdown(fixture(full, 2, 1), onePokemon), /totais/);
});

test('empty rows require an explicit declaration and cannot contradict encounter tables', () => {
  assert.deepEqual(
    parseLocationsMarkdown(fixture(section(empty), 1, 0), onePokemon).species[1].encounters,
    [],
  );
  assert.throws(
    () => parseLocationsMarkdown(fixture(section(''), 1, 0), onePokemon),
    /declaração explícita/,
  );
  assert.throws(
    () => parseLocationsMarkdown(fixture(section(table + goodRow + '\n' + empty)), onePokemon),
    /contraditórios/,
  );
});

test('parser validates source attribution and extraction date without making network requests', () => {
  const input = fixture(section(table + goodRow));
  assert.throws(
    () => parseLocationsMarkdown(input.replace(WIKI_POKEDEX, 'https://example.com'), onePokemon),
    /fonte/,
  );
  assert.throws(
    () => parseLocationsMarkdown(input.replace('04/12/2026', '31/02/2026'), onePokemon),
    /data/,
  );
  assert.throws(() => parseLocationsMarkdown(input.replace('04/12/2026', ''), onePokemon), /data/);
  assert.throws(() => parseLocationsMarkdown(input, []), /catálogo/);
});
