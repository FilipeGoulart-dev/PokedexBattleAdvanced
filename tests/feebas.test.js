import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FEEBAS_GAMES,
  initialFeebasProgress,
  sanitizeFeebasProgress,
  missedFeebasChance,
} from '../src/feebas.js';

test('todos os jogos suportados têm limites e progresso independente', () => {
  assert.equal(FEEBAS_GAMES.length, 8);
  assert.equal(new Set(FEEBAS_GAMES.map((game) => game.id)).size, 8);
  assert.equal(FEEBAS_GAMES.find((game) => game.id === 'emerald').limit, 437);
  assert.equal(FEEBAS_GAMES.find((game) => game.id === 'platinum').limit, 528);
  assert.equal(FEEBAS_GAMES.find((game) => game.id === 'shining-pearl').limit, 531);
  assert.deepEqual(sanitizeFeebasProgress(null, 437), initialFeebasProgress());
});

test('progresso salvo é limitado e preserva zeros dos números anotados', () => {
  const p = sanitizeFeebasProgress(
    { tile: 999, hooked: -2, checked: 9999, today: '06538', yesterday: '00a12', finished: true },
    437,
  );
  assert.equal(p.tile, 437);
  assert.equal(p.hooked, 0);
  assert.equal(p.checked, 437);
  assert.equal(p.today, '06538');
  assert.equal(p.yesterday, '0012');
  assert.equal(p.finished, true);
  assert.equal(sanitizeFeebasProgress({ tile: 1, finished: true }, 437).finished, false);
});

test('chance condicional de não encontrar Feebas por peixe fisgado', () => {
  assert.equal(missedFeebasChance(0), 1);
  assert.equal(missedFeebasChance(1), 0.5);
  assert.equal(missedFeebasChance(5), 1 / 32);
  assert.equal(missedFeebasChance(-1), null);
});
