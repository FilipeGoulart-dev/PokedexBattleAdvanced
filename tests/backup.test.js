import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyBackup,
  backupFileName,
  createBackup,
  decodeTransferCode,
  describeBackup,
  encodeTransferCode,
  parseBackup,
} from '../src/backup.js';

function fakeStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    get length() {
      return map.size;
    },
    key: (i) => [...map.keys()][i] ?? null,
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
    dump: () => Object.fromEntries(map),
  };
}

const sample = () =>
  fakeStorage({
    'pokeatlas-caught': '[1,4,7,25]',
    'pokeatlas-favorites': '[25]',
    'pokeatlas-team': '[6,9]',
    'pokeatlas-trainer-name': '"Ash"',
    'pokeatlas-dark': 'true',
    'outro-app': '"não exportar"',
  });

test('backup exporta só as chaves do PokéAtlas e descreve o conteúdo', () => {
  const backup = createBackup(sample(), new Date('2026-12-06T12:00:00Z'));
  assert.equal(backup.app, 'PokeAtlas');
  assert.equal(backup.exportedAt, '2026-12-06T12:00:00.000Z');
  assert.ok(!('outro-app' in backup.data));
  assert.deepEqual(backup.data['pokeatlas-caught'], [1, 4, 7, 25]);
  assert.deepEqual(describeBackup(backup), {
    caught: 4,
    favorites: 1,
    progress: 0,
    team: 2,
    trainer: 'Ash',
  });
  assert.equal(
    backupFileName(new Date('2026-12-06T12:00:00Z')),
    'pokeatlas-backup-2026-12-06.json',
  );
});

test('restaurar substitui o progresso e preserva outras chaves', () => {
  const backup = createBackup(sample());
  const target = fakeStorage({
    'pokeatlas-caught': '[150]',
    'pokeatlas-quiz-best': '9',
    'outro-app': '1',
  });
  applyBackup(JSON.stringify(backup), target);
  const data = target.dump();
  assert.equal(data['pokeatlas-caught'], '[1,4,7,25]');
  assert.equal(data['pokeatlas-trainer-name'], '"Ash"');
  assert.equal(data['pokeatlas-dark'], 'true');
  assert.ok(!('pokeatlas-quiz-best' in data));
  assert.equal(data['outro-app'], '1');
});

test('backups inválidos são recusados com mensagens em português', () => {
  assert.throws(() => parseBackup('{oops'), /JSON válido/);
  assert.throws(() => parseBackup({ app: 'Outro', format: 1, data: {} }), /não é um backup/);
  assert.throws(() => parseBackup({ app: 'PokeAtlas', format: 99, data: {} }), /Versão/);
  assert.throws(() => parseBackup('x'.repeat(600 * 1024)), /grande demais/);
  const clean = parseBackup({
    app: 'PokeAtlas',
    format: 1,
    data: { 'pokeatlas-caught': [1, '2', 2, -5, 'x', 1.5], 'evil-key': 1, 'pokeatlas-team': 'x' },
  });
  assert.deepEqual(clean.data['pokeatlas-caught'], [1, 2]);
  assert.ok(!('evil-key' in clean.data));
  assert.ok(!('pokeatlas-team' in clean.data));
});

test('código de transferência faz ida e volta, inclusive com acentos', () => {
  const backup = createBackup(
    fakeStorage({ 'pokeatlas-trainer-name': '"Joãozinho"', 'pokeatlas-caught': '[1]' }),
  );
  const code = encodeTransferCode(backup);
  assert.match(code, /^PKA1\.[A-Za-z0-9_-]+$/);
  const decoded = decodeTransferCode(`  ${code.slice(0, 20)}\n${code.slice(20)} `);
  assert.equal(decoded.data['pokeatlas-trainer-name'], 'Joãozinho');
  assert.throws(() => decodeTransferCode('abc'), /PKA1/);
  assert.throws(() => decodeTransferCode('PKA1.@@@'), /corrompido|JSON/);
});
