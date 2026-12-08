#!/usr/bin/env node
/**
 * validate-batch.mjs — Fase 0 · Preparação, aprovado por Filipe em 08/12/2026.
 *
 * Valida um lote de Pokémon já transcrito (não raspa o pokemon.com: os valores
 * numéricos dos atributos não aparecem como texto no site oficial — ver
 * ../docs/fase-0-atributos-fonte-oficial.md §2.3. A transcrição é manual/visual, e este
 * script confere estrutura, intervalos, tipos, duplicatas/lacunas e divergências
 * contra um lote de referência).
 *
 * Uso:
 *   node scripts/validate-batch.mjs --batch scripts/examples/johto-lote-exemplo.json
 *   node scripts/validate-batch.mjs --batch <lote.json> --reference <ref.json> --out <dir>
 *
 * O lote de referência é, por padrão, um arquivo com o mesmo formato do lote
 * (ex.: o pokemon.json atual, adaptado). Se não for informado, as verificações
 * de divergência são puladas e registradas como "a informar".
 *
 * Saída: relatório JSON + Markdown no diretório --out (padrão: ao lado do lote,
 * em <nome-do-lote>.relatorio.json/.md). Exit code: 0 = sem erros (avisos ok),
 * 1 = há erros, 2 = uso inválido.
 *
 * Formato do lote (ver scripts/examples/johto-lote-exemplo.json):
 * {
 *   "lote": "Fase 1 · Johto (exemplo)",
 *   "fase": 1, "regiao": "Johto", "jogo_referencia": "Crystal",
 *   "fonte": "pokemon.com/pokedex — geração atual (transcrição manual/visual)",
 *   "faixa": [152, 251],
 *   "entradas": [ { "id", "name", "types", "stats": {HP, Attack, Defense,
 *     "Sp. Attack", "Sp. Defense", Speed}, "height", "weight",
 *     "abilities", "evolution", "localizacao": "mapeado" | "a informar",
 *     "verificacao": "confirmado" | "pendente", "notas" } ]
 * }
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const STAT_KEYS = ['HP', 'Attack', 'Defense', 'Sp. Attack', 'Sp. Defense', 'Speed'];
export const TYPES = [
  'Normal', 'Fire', 'Water', 'Electric', 'Grass', 'Ice', 'Fighting', 'Poison',
  'Ground', 'Flying', 'Psychic', 'Bug', 'Rock', 'Ghost', 'Dragon', 'Dark', 'Steel', 'Fairy',
];
// IDs fora da faixa do lote, aceitos só quando declarados (ex.: linha Coop 443–445).
export const ALLOWLIST_FORA_DA_FAIXA = [443, 444, 445];

function parseArgs(argv) {
  const args = { batch: null, reference: null, out: null };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--batch') args.batch = argv[++i];
    else if (a === '--reference') args.reference = argv[++i];
    else if (a === '--out') args.out = argv[++i];
    else if (a === '--help' || a === '-h') args.help = true;
    else throw new Error(`argumento desconhecido: ${a}`);
  }
  if (!args.help && !args.batch) throw new Error('informe --batch <arquivo.json>');
  return args;
}

function isInt(v) { return Number.isInteger(v); }

export function validateBatch(batch, reference = null) {
  const errors = [];
  const warnings = [];
  const divergences = [];
  const pending = [];

  if (!batch || typeof batch !== 'object') return { errors: ['lote inválido: esperado um objeto JSON'], warnings, divergences, pending };
  if (!Array.isArray(batch.entradas) || batch.entradas.length === 0) {
    errors.push('lote sem entradas: "entradas" deve ser um array não vazio');
    return { errors, warnings, divergences, pending };
  }
  const [from, to] = batch.faixa ?? [];
  if (!isInt(from) || !isInt(to) || from > to) {
    errors.push(`faixa inválida: ${JSON.stringify(batch.faixa)} (esperado [inicio, fim])`);
  }

  const seen = new Map();
  const refById = new Map((reference?.entradas ?? reference ?? []).map((p) => [p.id, p]));
  const hasReference = refById.size > 0;

  for (const [index, p] of batch.entradas.entries()) {
    const label = `#${p?.id ?? '?'} ${p?.name ?? '(sem nome)'} (entrada ${index})`;
    if (!isInt(p?.id)) { errors.push(`${label}: id ausente ou não inteiro`); continue; }
    if (seen.has(p.id)) { errors.push(`id duplicado: #${p.id} (${seen.get(p.id)} e ${p.name})`); continue; }
    seen.set(p.id, p.name);
    if (isInt(from) && (p.id < from || p.id > to) && !ALLOWLIST_FORA_DA_FAIXA.includes(p.id)) {
      const msg = `${label}: id fora da faixa do lote (${from}–${to}) e fora da allowlist`;
      if (batch.amostra === true) warnings.push(`${msg} (amostra: conferência de faixa relaxada)`);
      else errors.push(msg);
    }
    if (typeof p.name !== 'string' || !p.name.trim()) errors.push(`${label}: nome ausente`);
    if (!Array.isArray(p.types) || p.types.length < 1 || p.types.length > 2) {
      errors.push(`${label}: types deve ter 1 ou 2 itens`);
    } else {
      for (const t of p.types) if (!TYPES.includes(t)) errors.push(`${label}: tipo inválido: ${t}`);
      if (new Set(p.types).size !== p.types.length) errors.push(`${label}: tipo duplicado`);
    }
    if (!p.stats || typeof p.stats !== 'object') {
      errors.push(`${label}: stats ausente`);
    } else {
      const keys = Object.keys(p.stats);
      for (const k of STAT_KEYS) {
        if (!(k in p.stats)) errors.push(`${label}: stat ausente: ${k}`);
        else if (!isInt(p.stats[k]) || p.stats[k] < 1 || p.stats[k] > 255) {
          errors.push(`${label}: stat ${k} fora do intervalo 1–255: ${p.stats[k]}`);
        }
      }
      for (const k of keys) if (!STAT_KEYS.includes(k)) errors.push(`${label}: chave de stat desconhecida: ${k}`);
    }
    if (typeof p.height !== 'string' || !/^\d+(\.\d+)? m$/.test(p.height)) {
      errors.push(`${label}: height fora do formato "X m": ${JSON.stringify(p.height)}`);
    }
    if (typeof p.weight !== 'string' || !/^\d+(\.\d+)? kg$/.test(p.weight)) {
      errors.push(`${label}: weight fora do formato "Y kg": ${JSON.stringify(p.weight)}`);
    }
    if (!Array.isArray(p.abilities) || p.abilities.length === 0) {
      errors.push(`${label}: abilities ausente ou vazio`);
    }
    if (p.localizacao !== 'mapeado' && p.localizacao !== 'a informar') {
      errors.push(`${label}: localizacao deve ser "mapeado" ou "a informar" (regra do Notion: estado explícito)`);
    }
    if (p.verificacao === 'pendente') {
      pending.push({ id: p.id, name: p.name, motivo: p.notas ?? 'valores aguardando conferência visual no site oficial' });
    } else if (p.verificacao !== 'confirmado') {
      warnings.push(`${label}: verificacao deve ser "confirmado" ou "pendente": ${JSON.stringify(p.verificacao)}`);
    }
    // Divergências contra a referência (ex.: Kanto FR/LG vs. site oficial, geração atual).
    const ref = refById.get(p.id);
    if (ref) {
      for (const k of STAT_KEYS) {
        if (isInt(ref.stats?.[k]) && isInt(p.stats?.[k]) && ref.stats[k] !== p.stats[k]) {
          divergences.push({ id: p.id, name: p.name, campo: `stats.${k}`, referencia: ref.stats[k], lote: p.stats[k] });
        }
      }
      if (JSON.stringify([...(ref.types ?? [])].sort()) !== JSON.stringify([...(p.types ?? [])].sort())) {
        divergences.push({ id: p.id, name: p.name, campo: 'types', referencia: ref.types, lote: p.types });
      }
    }
  }

  // Lacunas na faixa (a allowlist não cobre lacunas: ela só aceita IDs fora da faixa).
  // Amostras (batch.amostra === true) pulam esta checagem: não são lotes completos.
  if (isInt(from) && isInt(to) && batch.amostra !== true) {
    for (let id = from; id <= to; id += 1) {
      if (!seen.has(id)) errors.push(`lacuna na faixa: #${id} ausente do lote`);
    }
  }
  if (!hasReference) warnings.push('sem lote de referência: divergências não verificadas (a informar)');

  return { errors, warnings, divergences, pending };
}

export function renderReport(batch, result) {
  const { errors, warnings, divergences, pending } = result;
  const lines = [
    `# Relatório de validação — ${batch.lote ?? 'lote sem nome'}`,
    ``,
    `- Fase: ${batch.fase ?? 'a informar'} · Região: ${batch.regiao ?? 'a informar'} · Jogo de referência: ${batch.jogo_referencia ?? 'a informar'}`,
    `- Fonte: ${batch.fonte ?? 'a informar'}`,
    `- Entradas: ${batch.entradas?.length ?? 0} · Erros: ${errors.length} · Avisos: ${warnings.length} · Divergências: ${divergences.length} · Pendentes de conferência: ${pending.length}`,
    ``,
  ];
  if (errors.length) { lines.push('## Erros', '', ...errors.map((e) => `- [ ] ${e}`), ''); }
  if (divergences.length) {
    lines.push('## Divergências contra a referência (decidir manualmente — nada é sobrescrito)', '');
    for (const d of divergences) lines.push(`- #${d.id} ${d.name} · ${d.campo}: referência ${JSON.stringify(d.referencia)} → lote ${JSON.stringify(d.lote)}`);
    lines.push('');
  }
  if (pending.length) {
    lines.push('## Pendentes de conferência visual no site oficial ("a informar")', '');
    for (const p of pending) lines.push(`- #${p.id} ${p.name} — ${p.motivo}`);
    lines.push('');
  }
  if (warnings.length) { lines.push('## Avisos', '', ...warnings.map((w) => `- ${w}`), ''); }
  if (!errors.length && !divergences.length && !pending.length) lines.push('Sem erros, divergências ou pendências.');
  return `${lines.join('\n')}\n`;
}

async function main() {
  let args;
  try {
    args = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`Uso: node validate-batch.mjs --batch <lote.json> [--reference <ref.json>] [--out <dir>]\n${error.message}`);
    process.exitCode = 2;
    return;
  }
  if (args.help) {
    console.log('node validate-batch.mjs --batch <lote.json> [--reference <ref.json>] [--out <dir>]');
    return;
  }
  const batchPath = path.resolve(args.batch);
  const batch = JSON.parse(await readFile(batchPath, 'utf8'));
  let reference = null;
  if (args.reference) reference = JSON.parse(await readFile(path.resolve(args.reference), 'utf8'));
  const result = validateBatch(batch, reference);
  const outDir = path.resolve(args.out ?? path.dirname(batchPath));
  await mkdir(outDir, { recursive: true });
  const base = path.basename(batchPath, '.json');
  const jsonPath = path.join(outDir, `${base}.relatorio.json`);
  const mdPath = path.join(outDir, `${base}.relatorio.md`);
  await writeFile(jsonPath, `${JSON.stringify({ lote: batch.lote, ...result }, null, 2)}\n`);
  await writeFile(mdPath, renderReport(batch, result));
  console.log(renderReport(batch, result));
  console.log(`Relatórios: ${jsonPath}\n           ${mdPath}`);
  process.exitCode = result.errors.length ? 1 : 0;
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isDirectRun) main().catch((error) => { console.error(error); process.exitCode = 1; });
