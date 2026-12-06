import test from 'node:test';
import assert from 'node:assert/strict';
import {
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
  assert.equal(hasLearnset(445), false);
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
