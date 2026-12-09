import test from 'node:test';
import assert from 'node:assert/strict';
import { regionalCityPlaques } from '../src/data/regional-city-plaques.js';
import { MAP_WIDTH, MAP_HEIGHT } from '../src/data/kanto-map.js';

test('cidades regionais têm plaquinhas únicas dentro das ilustrações', () => {
  for (const [region, cities] of Object.entries(regionalCityPlaques)) {
    assert.ok(cities.length >= 9, region);
    assert.equal(new Set(cities.map((c) => c.slug)).size, cities.length);
    for (const city of cities) {
      assert.equal(city.kind, 'city');
      assert.ok(city.x >= 100 && city.x <= MAP_WIDTH - 80, city.name);
      assert.ok(city.y >= 70 && city.y <= (region === '8' ? 2263 : MAP_HEIGHT), city.name);
      assert.equal(city.plaque.length, 2);
    }
  }
});
