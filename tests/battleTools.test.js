import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  attackProfile,
  effectivenessLabel,
  estimateDamage,
  koLabel,
  speedComparison,
} from '../src/battleTools.js';
import { recommendBuild } from '../src/teamBuilder.js';
import { learnableMoves } from '../src/learnsets.js';

const pokemon = JSON.parse(readFileSync(new URL('../src/data/pokemon.json', import.meta.url)));
const byId = (id) => pokemon.find((p) => p.id === id);

test('rótulos de efetividade', () => {
  assert.equal(effectivenessLabel(4).tone, 'super');
  assert.equal(effectivenessLabel(2).text, 'Super efetivo');
  assert.equal(effectivenessLabel(1).tone, 'neutral');
  assert.equal(effectivenessLabel(0.5).tone, 'weak');
  assert.equal(effectivenessLabel(0).text, 'Não afeta');
});

test('perfil ofensivo de um tipo', () => {
  const electric = attackProfile('Electric');
  assert.deepEqual(electric.immune, ['Ground']);
  assert.ok(electric.super.includes('Water') && electric.super.includes('Flying'));
  assert.ok(electric.weak.includes('Grass'));
  assert.deepEqual(attackProfile('Normal').super, []);
});

test('estimativa de dano: Charizard Flamethrower em Venusaur (nível 50)', () => {
  const attacker = byId(6);
  const defender = byId(3);
  const move = learnableMoves(6).find((m) => m.key === 'flamethrower');
  const result = estimateDamage({
    attacker,
    defender,
    move,
    attackerBuild: recommendBuild(attacker),
    defenderBuild: recommendBuild(defender),
  });
  assert.equal(result.min, 146);
  assert.equal(result.max, 174);
  assert.equal(result.hp, 156);
  assert.equal(result.effectiveness, 2);
  assert.equal(result.stab, true);
  assert.equal(koLabel(result), 'Pode derrubar com 1 golpe');
  // Golpes de status não causam dano.
  assert.equal(
    estimateDamage({ attacker, defender, move: { category: 'Status', power: 0 } }),
    null,
  );
  // Imunidade: Thunderbolt em Golem.
  const zero = estimateDamage({
    attacker: byId(26),
    defender: byId(76),
    move: { type: 'Electric', category: 'Especial', power: 95 },
  });
  assert.equal(zero.max, 0);
  assert.equal(koLabel(zero), 'Não causa dano');
});

test('comparação de velocidade', () => {
  assert.equal(speedComparison(100, 90), 'first');
  assert.equal(speedComparison(90, 100), 'second');
  assert.equal(speedComparison(90, 90), 'tie');
});
