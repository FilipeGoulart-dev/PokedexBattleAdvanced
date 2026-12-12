import test from 'node:test';
import assert from 'node:assert/strict';
import { pokemon } from '../src/pokedex.js';
import { TYPES } from '../src/typeChart.js';
import {
  buildMoveCatalogue,
  referenceGame,
  evYield,
  hasLearnset,
  learnableMoves,
  learnersOf,
  learnsetFor,
  learnsetSource,
  moveKey,
} from '../src/learnsets.js';

test('learnsets cobrem os 151 Pokémon de Kanto com fonte rastreável', () => {
  for (let id = 1; id <= 151; id++) assert.ok(hasLearnset(id), `sem learnset: ${id}`);
  assert.equal(referenceGame(151), null);
  assert.match(
    String(learnsetSource?.repository || learnsetSource?.url || JSON.stringify(learnsetSource)),
    /pokefirered/,
  );
});

test('golpes por nível e por TM/HM', () => {
  const bulbasaur = learnsetFor(1);
  assert.ok(bulbasaur.levelUp.some((m) => m.key === 'vinewhip'));
  assert.ok(bulbasaur.levelUp.every((m, i, a) => i === 0 || a[i - 1].level <= m.level));
  assert.ok(bulbasaur.machines.some((m) => /^HM/.test(m.machine)));
  assert.ok(learnsetFor(25).levelUp.some((m) => m.key === 'thundershock'));
  assert.deepEqual(learnsetFor(132).machines, []);
  assert.equal(moveKey('Double-Edge'), 'doubleedge');
});

test('busca reversa: quem aprende cada golpe', () => {
  const surfers = learnersOf('Surf').map((r) => r.id ?? r.pokemonId ?? r.pokemon?.id);
  assert.ok(surfers.includes(9));
  assert.ok(!surfers.includes(6));
  assert.ok(learnersOf('Transform').some((r) => (r.id ?? r.pokemonId ?? r.pokemon?.id) === 132));
  const moves = learnableMoves(6).map((m) => m.key);
  assert.ok(moves.includes('flamethrower'));
  assert.equal(new Set(moves).size, moves.length);
});

test('rendimento de EVs da Geração III', () => {
  assert.equal(evYield(41).Speed, 1);
  assert.equal(evYield(143).HP, 2);
  assert.equal(evYield(150)['Sp. Attack'], 3);
});

test('cada espécie tem um conjunto completo de golpes e rendimento de EVs', () => {
  for (const { id, name } of pokemon) {
    assert.ok(hasLearnset(id), name);
    const { levelUp, machines } = learnsetFor(id);
    assert.ok(levelUp.length, name);
    assert.ok(
      [...levelUp, ...machines].every(
        (move) => move.key && move.name && TYPES.includes(move.type) && move.category,
      ),
      name,
    );
    assert.ok(
      machines.every((m) => /^(TM|HM|TR)\d+$/.test(m.machine)),
      name,
    );
    assert.ok(
      Object.values(evYield(id)).some((amount) => amount > 0),
      name,
    );
    if (id > 151) assert.ok(referenceGame(id), name);
  }
  assert.equal(hasLearnset(1026), false);
  assert.equal(learnsetFor(1026), null);
  assert.equal(referenceGame(152), 'Scarlet/Violet');
  assert.equal(referenceGame(165), 'Brilliant Diamond/Shining Pearl');
  assert.equal(referenceGame(169), 'Sword/Shield');
  assert.equal(referenceGame(504), 'Ultra Sun/Ultra Moon');
});

test('os jogos de referência não misturam máquinas, poder ou categoria com a Wiki', () => {
  assert.equal(learnableMoves(445).find((m) => m.key === 'crunch').source, 'Evolução');
  assert.equal(learnableMoves(94).find((m) => m.key === 'shadowball').category, 'Físico');
  assert.equal(learnableMoves(1025).find((m) => m.key === 'shadowball').category, 'Especial');
  const catalogue = buildMoveCatalogue([
    { name: 'Surf', portugueseName: 'Surfar', power: 95, category: 'Especial', type: 'Water' },
  ]);
  const surf = (id) => learnableMoves(id, catalogue).find((m) => m.key === 'surf');
  assert.equal(surf(9).power, 95);
  assert.equal(surf(914).power, 90);
  assert.equal(surf(914).portugueseName, 'Surfar');
  assert.equal(evYield(445).Attack, 3);
  assert.equal(evYield(1025).Defense, 3);
  const toxic = learnersOf('Toxic');
  assert.equal(new Set(toxic.map((r) => r.id)).size, toxic.length);
  assert.deepEqual(toxic.at(-1), { id: 1025, level: 56, machine: 'TM175' });
});
