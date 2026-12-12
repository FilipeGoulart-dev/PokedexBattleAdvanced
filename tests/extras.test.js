import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRound, nextStreak, quizRank, seededRandom } from '../src/quiz.js';
import { achievementSummary, computeAchievements, typeProgress } from '../src/achievements.js';
import {
  duplicateSpecies,
  nuzlockeSummary,
  sanitizeNuzlocke,
  setEncounter,
} from '../src/nuzlocke.js';

const pokemon = JSON.parse(readFileSync(new URL('../src/data/pokemon.json', import.meta.url)));

test('quiz: 4 alternativas distintas incluindo a resposta, sem repetir recentes', () => {
  const random = seededRandom(42);
  const recent = [];
  for (let i = 0; i < 60; i++) {
    const round = createRound(pokemon, { random, recent });
    const ids = round.options.map((o) => o.id);
    assert.equal(ids.length, 4);
    assert.equal(new Set(ids).size, 4);
    assert.ok(ids.includes(round.answer.id));
    assert.ok(!recent.includes(round.answer.id));
    recent.unshift(round.answer.id);
    recent.length = Math.min(recent.length, 20);
  }
  assert.throws(() => createRound(pokemon.slice(0, 3)), /insuficientes/);
  assert.equal(createRound(pokemon, { random: () => 0.999999 }).answer.name, 'Pecharunt');
  assert.equal(nextStreak(4, true), 5);
  assert.equal(nextStreak(4, false), 0);
  assert.equal(quizRank(0), 'Novato');
  assert.equal(quizRank(25), 'Mestre do quiz');
});

test('conquistas refletem o progresso salvo', () => {
  const empty = computeAchievements({ pokemon });
  assert.equal(achievementSummary(empty).unlocked, 0);
  const caught = [1, 4, 7, 134, 135, 136, 144, 145, 146];
  const list = computeAchievements({
    pokemon,
    caught,
    team: [1, 4, 7, 134, 135, 136],
    quizBest: 12,
    progress: [1],
  });
  const unlocked = new Set(list.filter((a) => a.unlocked).map((a) => a.id));
  for (const id of [
    'first-catch',
    'starters',
    'eeveelutions',
    'birds',
    'full-team',
    'quiz-eye',
    'first-steps',
  ])
    assert.ok(unlocked.has(id), id);
  assert.ok(!unlocked.has('legends'));
  assert.ok(list.every((a) => a.value <= a.goal));
  const fire = typeProgress(pokemon, [4, 5, 6]).find((r) => r.type === 'Fire');
  assert.equal(fire.caught, 3);
  assert.equal(fire.total, pokemon.filter((p) => p.types.includes('Fire')).length);
});

test('capturas nacionais contam uma vez nas conquistas gerais, sem completar Kanto indevidamente', () => {
  const caught = [700, 700, 1025, 9000];
  const list = computeAchievements({ caught });
  assert.equal(list.find((a) => a.id === 'first-catch').unlocked, true);
  assert.equal(list.find((a) => a.id === 'kanto-master').value, 0);
  const dex = list.find((a) => a.id === 'dex-master');
  assert.equal(dex.value, 2);
  assert.equal(dex.goal, pokemon.length);
  const progress = typeProgress(pokemon, caught);
  assert.equal(progress.length, 18);
  assert.equal(progress.find((r) => r.type === 'Fairy').caught, 1);
  assert.equal(progress.find((r) => r.type === 'Ghost').caught, 1);
  const full = computeAchievements({ caught: pokemon.map((p) => p.id) });
  for (const id of ['dex-master', 'kanto-master', 'coop', 'type-expert']) {
    assert.ok(full.find((a) => a.id === id).unlocked, id);
  }
});

test('Nuzlocke: registro, higienização e duplicatas', () => {
  const areas = new Set(['route-1', 'route-2', 'forest']);
  const valid = new Set(pokemon.map((p) => p.id));
  let run = sanitizeNuzlocke(null, areas, valid);
  run = setEncounter(run, 'route-1', { pokemonId: 16 }, new Date('2026-12-06T00:00:00Z'));
  run = setEncounter(run, 'route-2', { pokemonId: 16, nickname: 'Pidge' });
  run = setEncounter(run, 'forest', { pokemonId: 10 });
  run = setEncounter(run, 'forest', { status: 'fainted' });
  assert.equal(run.startedAt, '2026-12-06T00:00:00.000Z');
  assert.deepEqual(nuzlockeSummary(run), { total: 3, alive: 2, boxed: 0, fainted: 1, missed: 0 });
  assert.deepEqual([...duplicateSpecies(run)], [16]);
  run = setEncounter(run, 'route-2', null);
  assert.equal(nuzlockeSummary(run).total, 2);
  const dirty = {
    startedAt: 5,
    encounters: {
      'route-1': { pokemonId: '25', status: 'zumbi', nickname: 'x'.repeat(40) },
      hacker: { pokemonId: 1 },
      'route-2': { pokemonId: 99999 },
      forest: { pokemonId: true },
    },
  };
  const clean = sanitizeNuzlocke(dirty, areas, valid);
  assert.equal(clean.startedAt, null);
  assert.deepEqual(Object.keys(clean.encounters), ['route-1']);
  assert.equal(clean.encounters['route-1'].pokemonId, 25);
  assert.equal(clean.encounters['route-1'].status, 'alive');
  assert.equal(clean.encounters['route-1'].nickname.length, 16);
});
