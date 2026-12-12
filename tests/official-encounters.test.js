import test from 'node:test';
import assert from 'node:assert/strict';
import { getPlaces, getEncounters, nodeForSlug } from '../src/officialEncounters.js';
import { shinyChance, attemptsForChance } from '../src/shinyHunts.js';

test('encontros oficiais são filtrados por região e versão', () => {
  for (const [region, version] of [
    [1, 10],
    [2, 15],
    [3, 9],
    [4, 14],
  ])
    assert.ok(getPlaces(region, version).length > 10);
  const route = getPlaces(1, 10).find((p) => p.slug === 'kanto-route-1');
  assert.ok(route);
  assert.equal(nodeForSlug(route.slug), 'route-1');
  const entries = getEncounters(route.id, 10);
  assert.ok(entries.some((e) => e.name === 'Pidgey' && e.method === 'Caminhando'));
  assert.ok(entries.every((e) => e.min <= e.max));
  assert.deepEqual(getEncounters(-1, 10), []);
});

test('chance shiny acumulada e marcos seguem tentativas independentes', () => {
  assert.equal(shinyChance(0, 8192), 0);
  assert.equal(shinyChance(1, 1), 1);
  assert.equal(shinyChance(2, 2), 0.75);
  assert.equal(attemptsForChance(0.5, 8192), 5678);
  assert.equal(attemptsForChance(0.9, 8192), 18862);
  assert.equal(shinyChance(1, 0), null);
});

test('dados disponíveis incluem Unova, Kalos, Alola e Galar e não inventam dados para Paldea', () => {
  for (const [region, version] of [
    [5, 17],
    [6, 23],
    [7, 27],
    [8, 33],
  ]) {
    const places = getPlaces(region, version);
    assert.ok(places.length > 10);
    assert.ok(getEncounters(places[0].id, version).length > 0);
  }
  assert.deepEqual(getPlaces(10, 40), []);
  assert.deepEqual(getPlaces(10, 41), []);
});

test('filtro por espécie respeita os registros oficiais da versão, não os do mod', () => {
  const places = getPlaces(4, 14, 443);
  assert.deepEqual(
    places.map((p) => p.slug),
    ['wayward-cave'],
  );
  const entries = getEncounters(places[0].id, 14, 443);
  assert.ok(entries.length);
  assert.ok(entries.every((entry) => entry.name === 'Gible' && entry.pokemonId === 443));
  assert.deepEqual(getPlaces(1, 10, 443), []);
  assert.deepEqual(getPlaces(10, 40, 1025), []);
});
