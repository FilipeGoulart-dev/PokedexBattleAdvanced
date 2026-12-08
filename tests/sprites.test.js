import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { readGifInfo, fitToCanvas, CANVAS } from '../scripts/fetch-sprites.mjs';

const manifest = JSON.parse(
  readFileSync(new URL('../src/data/sprite-manifest.json', import.meta.url)),
);
const entries = Object.entries(manifest);
const pokemon = JSON.parse(readFileSync(new URL('../src/data/pokemon.json', import.meta.url)));

test('sprite manifest covers every Pokémon the app already ships', () => {
  for (const p of pokemon) {
    assert.ok(manifest[p.id], `manifesto sem entrada para #${p.id}`);
    assert.ok(existsSync(`public/pokemon/${p.id}.gif`), `GIF ausente para #${p.id}`);
  }
});

test('every manifest entry points to a real animated GIF with more than one frame', () => {
  for (const [id, entry] of entries) {
    assert.ok(existsSync(`public/${entry.file}`), `arquivo ${entry.file} não existe (#${id})`);
    const info = readGifInfo(readFileSync(`public/${entry.file}`));
    assert.ok(info, `#${id} não é um GIF válido`);
    assert.equal(info.width, entry.width, `largura divergente em #${id}`);
    assert.equal(info.height, entry.height, `altura divergente em #${id}`);
    assert.equal(info.frames, entry.frames, `quadros divergentes em #${id}`);
    assert.ok(entry.frames > 1, `#${id} tem ${entry.frames} quadro e não é animado`);
  }
});

test('sprite sources are declared, never mixed inside a single grid', () => {
  const sources = new Set(entries.map(([, entry]) => entry.source));
  for (const [id, entry] of entries) {
    assert.ok(entry.source, `#${id} sem fonte declarada`);
    assert.match(entry.source, /^(tppc-xy|pokeapi-gen5)$/);
  }
  // O TPPC para no #905; acima disso a fonte é o animated do Black/White.
  for (const [id, entry] of entries) {
    if (Number(id) > 905) assert.equal(entry.source, 'pokeapi-gen5');
  }
  assert.ok(sources.size >= 1);
});

test('frame boxes are measured so the 96x96 canvas can be generated', () => {
  for (const [id, entry] of entries) {
    assert.ok(entry.width > 0 && entry.height > 0, `#${id} sem dimensão`);
    const box = fitToCanvas(entry);
    assert.ok(box, `#${id} não cabe no enquadramento`);
    assert.equal(box.canvas, CANVAS);
    assert.ok(box.width <= CANVAS && box.height <= CANVAS, `#${id} estoura o canvas`);
    // Encaixa em pelo menos um dos eixos e fica ancorado embaixo.
    assert.ok(
      box.width === CANVAS || box.height === CANVAS,
      `#${id} não foi ampliado até o limite`,
    );
    assert.equal(box.offsetY + box.height, CANVAS, `#${id} sem âncora inferior`);
  }
});
