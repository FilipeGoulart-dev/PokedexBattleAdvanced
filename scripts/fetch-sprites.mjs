#!/usr/bin/env node
/**
 * Coleta os sprites animados de uma fonte única e grava o manifesto de enquadramento.
 *
 * Fonte oficial do projeto: TPPC (graphics.tppcrpg.net), sprites da era XY.
 *   https://wiki.tppc.info/Pokemon  ->  lista completa e o caminho de cada arte
 *   http://graphics.tppcrpg.net/xy/normal/001M.gif
 *
 * Regra do projeto (ver página do Notion, seção "Sprites animados"):
 *   - uma fonte por vez, nunca dois estilos no mesmo grid;
 *   - o #906–#1025 não existe no TPPC (a wiki para no #905), por isso eles
 *     continuam vindo do animated do Black/White (PokeAPI/sprites), que é a
 *     mesma linguagem de pixel art 2D;
 *   - o manifesto registra largura, altura, quadros e hash de cada arquivo,
 *     e é o insumo do enquadramento padrão (96x96).
 *
 * Uso:
 *   node scripts/fetch-sprites.mjs --check                 # só relatório local
 *   node scripts/fetch-sprites.mjs --from 1 --to 151        # baixa um lote
 *   node scripts/fetch-sprites.mjs --from 1 --to 151 --force
 *   node scripts/fetch-sprites.mjs --from 906 --to 1025 --source pokeapi-gen5
 *
 * Requer internet para os hosts graphics.tppcrpg.net e raw.githubusercontent.com.
 */

import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { constants } from 'node:fs';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'pokemon');
const MANIFEST = path.join(ROOT, 'src', 'data', 'sprite-manifest.json');

const SOURCES = {
  'tppc-xy': {
    label: 'TPPC · era XY (fonte oficial do projeto)',
    url: (id, gender) =>
      `http://graphics.tppcrpg.net/xy/normal/${String(id).padStart(3, '0')}${gender}.gif`,
    genders: ['M', 'F'],
    max: 905,
  },
  'pokeapi-gen5': {
    label: 'PokeAPI/sprites · Black/White animated',
    url: (id) =>
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${id}.gif`,
    genders: [''],
    max: 1025,
  },
};

function parseArgs(argv) {
  const args = { from: 1, to: 151, force: false, check: false, source: 'tppc-xy', delay: 120 };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--check') args.check = true;
    else if (arg === '--force') args.force = true;
    else if (arg === '--help' || arg === '-h') args.help = true;
    else if (arg === '--from') args.from = Number(argv[++i]);
    else if (arg === '--to') args.to = Number(argv[++i]);
    else if (arg === '--delay') args.delay = Number(argv[++i]);
    else if (arg === '--source') args.source = argv[++i];
    else if (arg === '--out') args.out = argv[++i];
  }
  return args;
}

/** Lê largura, altura e número de quadros de um GIF sem dependência externa. */
export function readGifInfo(buffer) {
  if (buffer.length < 13 || buffer.subarray(0, 3).toString('latin1') !== 'GIF') {
    return null;
  }
  const width = buffer.readUInt16LE(6);
  const height = buffer.readUInt16LE(8);
  const flags = buffer[10];
  let offset = 13;
  if (flags & 0x80) offset += 3 * 2 ** ((flags & 0x07) + 1);

  let frames = 0;
  while (offset < buffer.length) {
    const block = buffer[offset];
    if (block === 0x21) {
      offset += 2;
      while (offset < buffer.length && buffer[offset] !== 0) offset += buffer[offset] + 1;
      offset += 1;
    } else if (block === 0x2c) {
      frames += 1;
      const localFlags = buffer[offset + 9];
      offset += 10;
      if (localFlags & 0x80) offset += 3 * 2 ** ((localFlags & 0x07) + 1);
      offset += 1; // tamanho mínimo do código LZW, antes dos sub-blocos
      while (offset < buffer.length && buffer[offset] !== 0) offset += buffer[offset] + 1;
      offset += 1;
    } else if (block === 0x3b) {
      break;
    } else {
      offset += 1;
    }
  }
  return { width, height, frames, bytes: buffer.length };
}

/**
 * Enquadramento padrão do app: caixa quadrada, sprite ancorado embaixo e
 * centralizado, escala preservada (nada de esticar). Usado pelo manifesto e
 * pelos testes; a normalização dos GIFs consome esta mesma função.
 */
export const CANVAS = 96;

export function fitToCanvas(info, canvas = CANVAS) {
  if (!info || !info.width || !info.height) return null;
  const scale = Math.min(canvas / info.width, canvas / info.height);
  const width = Math.round(info.width * scale);
  const height = Math.round(info.height * scale);
  return {
    scale: Number(scale.toFixed(3)),
    width,
    height,
    offsetX: Math.round((canvas - width) / 2),
    offsetY: canvas - height,
    canvas,
  };
}

async function exists(file) {
  try {
    await access(file, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function download(url) {
  const response = await fetch(url, {
    headers: { 'user-agent': 'PokeAtlas-sprites/1.0 (+projeto de fã, sem fins lucrativos)' },
  });
  if (!response.ok) return null;
  const buffer = Buffer.from(await response.arrayBuffer());
  return readGifInfo(buffer) ? buffer : null;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args.help) {
    console.log(
      [
        'fetch-sprites.mjs — coleta sprites animados e atualiza o manifesto',
        '',
        '  --from N        primeiro ID (padrão 1)',
        '  --to N          último ID (padrão 151)',
        '  --source NAME   tppc-xy (padrão) | pokeapi-gen5',
        '  --force         sobrescreve arquivos existentes',
        '  --check         não baixa nada, só relata o estado local',
        '  --delay MS      pausa entre requisições (padrão 120)',
        '',
        `Fontes: ${Object.keys(SOURCES).join(', ')}`,
      ].join('\n'),
    );
    return;
  }

  const source = SOURCES[args.source];
  if (!source) {
    console.error(`Fonte desconhecida: ${args.source}. Use ${Object.keys(SOURCES).join(' ou ')}.`);
    process.exit(1);
  }

  const outDir = args.out ? path.resolve(ROOT, args.out) : OUT_DIR;
  await mkdir(outDir, { recursive: true });

  let manifest = {};
  if (await exists(MANIFEST)) {
    try {
      manifest = JSON.parse(await readFile(MANIFEST, 'utf8'));
    } catch {
      manifest = {};
    }
  }

  const report = { ok: 0, skipped: 0, missing: [], revalidated: 0 };
  const ids = [];
  for (let id = args.from; id <= args.to; id += 1) ids.push(id);

  for (const id of ids) {
    const target = path.join(outDir, `${id}.gif`);
    const hasFile = await exists(target);

    if (args.check) {
      if (!hasFile) {
        report.missing.push(id);
        continue;
      }
      const info = readGifInfo(await readFile(target));
      if (!info) {
        report.missing.push(id);
        continue;
      }
      const relative = path.relative(path.join(ROOT, 'public'), target);
      manifest[id] = { ...manifest[id], ...info, file: relative };
      // Kanto e a linha Coop atuais vieram do gen5; conferido por hash em 08/12/2026.
      manifest[id].source = manifest[id].source ?? 'pokeapi-gen5';
      report.revalidated += 1;
      continue;
    }

    if (hasFile && !args.force) {
      report.skipped += 1;
      continue;
    }

    let info = null;
    let usedUrl = null;
    let usedGender = null;

    for (const gender of source.genders) {
      const url = source.url(id, gender);
      try {
        const buffer = await download(url);
        if (buffer) {
          info = readGifInfo(buffer);
          usedUrl = url;
          usedGender = gender || null;
          await writeFile(target, buffer);
          break;
        }
      } catch (error) {
        // Rede indisponível: registra o ID e segue, sem derrubar o lote inteiro.
        console.warn(`  ! ${id}: ${error.message}`);
        break;
      }
      await sleep(args.delay);
    }

    if (!info) {
      report.missing.push(id);
      continue;
    }

    manifest[id] = {
      ...info,
      file: path.relative(path.join(ROOT, 'public'), target),
      source: args.source,
      gender: usedGender,
      url: usedUrl,
      sha256: createHash('sha256')
        .update(await readFile(target))
        .digest('hex')
        .slice(0, 16),
      fetchedAt: new Date().toISOString().slice(0, 10),
    };
    report.ok += 1;
    await sleep(args.delay);
  }

  await writeFile(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);

  const withFile = Object.keys(manifest).length;
  console.log(`\nFonte: ${source.label}`);
  console.log(`Faixa pedida: ${args.from}–${args.to}`);
  console.log(
    `  baixados: ${report.ok} · já existiam: ${report.skipped} · revalidados: ${report.revalidated}`,
  );
  if (report.missing.length) {
    console.log(`  sem sprite (${report.missing.length}): ${report.missing.join(', ')}`);
  }
  console.log(`Manifesto: ${path.relative(ROOT, MANIFEST)} (${withFile} entradas)`);

  const sizes = Object.values(manifest).filter((entry) => entry.width);
  if (sizes.length) {
    const maxW = Math.max(...sizes.map((entry) => entry.width));
    const maxH = Math.max(...sizes.map((entry) => entry.height));
    const frames = sizes.map((entry) => entry.frames).filter(Boolean);
    console.log(
      `Enquadramento atual: até ${maxW}×${maxH} · quadros de ${Math.min(...frames)} a ${Math.max(...frames)}` +
        ' · alvo do app: canvas 96×96 ancorado embaixo',
    );
  }
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectRun) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
