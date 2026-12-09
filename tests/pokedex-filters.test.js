import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { filterPokemon, pokemonGeneration } from '../src/lib.js';
import {
  genderOptions,
  variantSprite,
  variantFallback,
  pokemonForms,
  variantCandidates,
} from '../src/pokemonVariants.js';

const pokemon = JSON.parse(readFileSync(new URL('../src/data/pokemon.json', import.meta.url)));
test('gerações usam os limites nacionais corretos', () => {
  for (const [id, generation] of [
    [1, 1],
    [151, 1],
    [152, 2],
    [251, 2],
    [252, 3],
    [386, 3],
    [387, 4],
    [493, 4],
    [494, 5],
    [649, 5],
    [650, 6],
    [721, 6],
    [722, 7],
    [809, 7],
    [810, 8],
    [905, 8],
    [906, 9],
    [1025, 9],
  ]) {
    assert.equal(pokemonGeneration(id), generation);
  }
  assert.equal(pokemonGeneration(1026), null);
});

test('filtro de geração combina com captura e tipo', () => {
  assert.equal(filterPokemon(pokemon, { generation: '2' }).length, 100);
  assert.deepEqual(
    filterPokemon(pokemon, {
      generation: '1',
      type: 'Electric',
      status: 'caught',
      caught: [25, 4],
    }).map((p) => p.id),
    [25],
  );
});

test('variantes respeitam gênero, shiny, movimento reduzido e fontes de reserva', () => {
  assert.deepEqual(
    genderOptions(25).map((x) => x.value),
    ['M', 'F'],
  );
  assert.deepEqual(
    genderOptions(29).map((x) => x.value),
    ['F'],
  );
  assert.equal(genderOptions(81)[0].label, 'Sem gênero');
  assert.match(
    variantSprite(25, true, 'F', false),
    /anim\/pokemon\/versions\/generation-ix\/scarlet-violet\/shiny\/female\/25.webp$/,
  );
  assert.match(
    variantFallback(25, true, 'F', false),
    /pokemon\/versions\/generation-ix\/scarlet-violet\/shiny\/female\/25.webp$/,
  );
  assert.match(variantSprite(25, true, 'F', true), /scarlet-violet\/shiny\/female\/25.webp$/);
  assert.match(variantSprite(1025, true, 'M', false), /scarlet-violet\/shiny\/1025.webp$/);
  assert.match(variantFallback(1, false, 'F', true), /legends-za\/1.webp$/);
  assert.match(variantCandidates(1, false, 'F', true).at(-1), /sprites\/1.png$/);
  assert.equal(variantCandidates(25, true, 'F', false).length, 13);
});

test('formas regionais, Mega e Gigantamax pertencem à espécie sem alterar seu número', () => {
  assert.deepEqual(
    pokemonForms(6).map((f) => f.label),
    ['Mega X', 'Mega Y', 'Gigantamax'],
  );
  assert.ok(pokemonForms(26).some((f) => f.label === 'Alola' && f.id === 10100));
  assert.ok(pokemonForms(52).some((f) => f.label === 'Galar'));
  assert.ok(pokemonForms(128).some((f) => f.label === 'Paldea · Raça Aquática'));
  assert.ok(pokemonForms(58).some((f) => f.label === 'Hisui'));
  assert.deepEqual(
    pokemonForms(678).map((f) => [f.label, f.gender]),
    [
      ['Mega · Macho', 'M'],
      ['Mega · Fêmea', 'F'],
    ],
  );
  assert.deepEqual(pokemonForms(1), []);
  assert.match(variantSprite(6, true, 'M', false, 10034), /legends-za\/shiny\/10034.webp$/);
  assert.match(variantSprite(26, false, 'M', false, 10100), /scarlet-violet\/10100.webp$/);
  assert.match(variantSprite(3, false, 'F', false), /scarlet-violet\/female\/3.webp$/);
  assert.equal(variantCandidates(6, true, 'M', false, 10034).length, 11);
});

test('todas as Megas priorizam Legends: Z-A normal, Shiny e estático', () => {
  for (const p of pokemon) {
    for (const form of pokemonForms(p.id).filter((entry) => entry.kind === 'mega')) {
      const id = form.id;
      assert.equal(
        variantSprite(p.id, false, 'M', false, id),
        `https://assets.pokestats.gg/pokeapi/v1/anim/pokemon/versions/generation-ix/legends-za/${id}.webp`,
      );
      assert.equal(
        variantSprite(p.id, true, 'F', false, id),
        `https://assets.pokestats.gg/pokeapi/v1/anim/pokemon/versions/generation-ix/legends-za/shiny/${id}.webp`,
      );
      assert.equal(
        variantSprite(p.id, true, 'F', true, id),
        `https://assets.pokestats.gg/pokeapi/v1/pokemon/versions/generation-ix/legends-za/shiny/${id}.webp`,
      );
      assert.equal(
        variantFallback(p.id, false, 'M', false, id),
        `https://assets.pokestats.gg/pokeapi/v1/pokemon/versions/generation-ix/legends-za/${id}.webp`,
      );
    }
  }
  assert.match(variantSprite(6, false, 'M', false, 10196), /scarlet-violet\/10196.webp$/);
});
