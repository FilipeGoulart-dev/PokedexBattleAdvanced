import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { filterPokemon } from '../src/lib.js';
import { defenseMatchups } from '../src/typeChart.js';
const pokemon = JSON.parse(readFileSync(new URL('../src/data/pokemon.json', import.meta.url)));
test('Pokédex has 151 Kanto entries and the Coop evolutionary line, with local sprites', () => {
  assert.equal(pokemon.length, 154);
  for (let i = 1; i <= 151; i++) {
    assert.equal(pokemon[i - 1].id, i);
    assert.ok(existsSync(`public/pokemon/${i}.gif`));
    assert.ok(existsSync(`public/sprites/${i}.png`));
    assert.equal(Object.keys(pokemon[i - 1].stats).length, 6);
  }
  assert.deepEqual(
    pokemon.slice(151).map((p) => p.id),
    [443, 444, 445],
  );
  for (const p of pokemon.slice(151)) {
    assert.ok(existsSync(`public/pokemon/${p.id}.gif`));
    assert.ok(existsSync(`public/sprites/${p.id}.png`));
  }
});
test('types, stats and abilities use original Generation III data', () => {
  assert.deepEqual(pokemon[34].types, ['Normal']);
  assert.deepEqual(pokemon[80].types, ['Electric', 'Steel']);
  assert.equal(pokemon[24].stats.Defense, 30);
  assert.equal(pokemon[11].stats['Sp. Attack'], 80);
  assert.deepEqual(pokemon[93].abilities, ['Levitate']);
});
test('search and collection filters compose without mutating source', () => {
  assert.equal(filterPokemon(pokemon, { search: '#025' })[0].name, 'Pikachu');
  assert.equal(filterPokemon(pokemon, { search: 'char', type: 'Fire' }).length, 3);
  assert.equal(filterPokemon(pokemon, { status: 'caught', caught: [25, 151] }).length, 2);
  assert.equal(filterPokemon(pokemon, { status: 'favorites', favorites: [6] })[0].id, 6);
  assert.equal(filterPokemon(pokemon, { sort: 'name' })[0].name, 'Abra');
  assert.equal(pokemon[0].name, 'Bulbasaur');
});
test('reference Pokémon data and its importer contain no alternative location source', () => {
  for (const p of pokemon) assert.equal(Object.hasOwn(p, 'encounters'), false);
  const importer = readFileSync(new URL('../scripts/import-data.py', import.meta.url), 'utf8');
  assert.equal(importer.includes('wild_encounters.json'), false);
  assert.equal(importer.includes("'encounters':"), false);
});
test('Generation III defensive type multipliers include double weaknesses and immunities', () => {
  const charizard = defenseMatchups(['Fire', 'Flying']);
  assert.equal(charizard.find((x) => x.type === 'Rock').multiplier, 4);
  assert.equal(charizard.find((x) => x.type === 'Ground').multiplier, 0);
  assert.equal(defenseMatchups(['Steel']).find((x) => x.type === 'Ghost').multiplier, 0.5);
});

test('Coop Gible family has official stats and linked evolutions', () => {
  const [gible, gabite, garchomp] = pokemon.slice(151);
  assert.deepEqual(gible.types, ['Dragon', 'Ground']);
  assert.equal(gible.stats.HP, 58);
  assert.equal(gabite.stats.Speed, 82);
  assert.equal(garchomp.stats.Attack, 130);
  assert.deepEqual(gible.evolution.next, [['444', 'Level 24']]);
  assert.deepEqual(gabite.evolution.next, [['445', 'Level 48']]);
  assert.deepEqual(garchomp.evolution.prev, ['444', 'Level 48']);
  assert.equal(filterPokemon(pokemon, { search: '#0443' })[0].name, 'Gible');
});
