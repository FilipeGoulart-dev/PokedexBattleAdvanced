import { WIKI_POKEDEX, wikiPokemonUrl } from './locations.js';

const EMPTY_RECORD = 'Sem registros de aparição nas localizações do mapa';
const TABLE_HEADINGS = ['Localização', 'Nível', 'Chance', 'Horário'];

function cells(line) {
  return line
    .slice(1, -1)
    .split(/(?<!\\)\|/u)
    .map((cell) => cell.trim().replaceAll('\\|', '|'));
}

function extractedDate(markdown) {
  const match = markdown.match(/extraída de[^\n]*\bem\s+(\d{2})\/(\d{2})\/(\d{4})\./u);
  if (!match) throw new Error('Markdown: data de extração ausente (DD/MM/AAAA).');
  const iso = `${match[3]}-${match[2]}-${match[1]}`;
  const date = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== iso) {
    throw new Error('Markdown: data de extração inválida.');
  }
  return iso;
}

function encounterFromCells(values, context) {
  if (values.length !== 4) throw new Error(`${context}: a linha deve ter quatro colunas.`);
  const [location, level, chanceText, period] = values;
  const levels = level.match(/^Nv\.?\s*(\d+)(?:\s*[–—-]\s*(\d+))?$/iu);
  if (!location || !levels || !/^\d+(?:[.,]\d{1,4})?%$/u.test(chanceText)) {
    throw new Error(`${context}: local, nível ou porcentagem inválidos.`);
  }
  const min = Number(levels[1]);
  const max = Number(levels[2] ?? levels[1]);
  const chance = Number(chanceText.slice(0, -1).replace(',', '.'));
  if (min < 1 || max > 100 || min > max || chance < 0 || chance > 100) {
    throw new Error(`${context}: nível ou porcentagem fora dos limites.`);
  }
  if (!['dia', 'noite', 'sempre'].includes(period)) {
    throw new Error(`${context}: horário inválido; use dia, noite ou sempre.`);
  }
  return { location, min, max, chance, period };
}

/** Parse data only. No Markdown rendering, HTML injection, network or remote scripts. */
export function parseLocationsMarkdown(markdown, catalogue) {
  if (!Array.isArray(catalogue) || !catalogue.length) {
    throw new Error('Markdown: forneça o catálogo de Pokémon a exibir.');
  }
  if (!markdown.includes(`](${WIKI_POKEDEX})`)) {
    throw new Error('Markdown: a fonte deve ser a Pokédex da PBA Wiki.');
  }
  const declared = markdown.match(/\*\*(\d+) Pokémon\*\*\s*\((\d+) registros? de aparição\)/u);
  if (!declared) throw new Error('Markdown: totais de Pokémon e registros ausentes.');
  const date = extractedDate(markdown);
  const sections = new Map();
  let current;
  for (const [index, rawLine] of markdown
    .replace(/^\uFEFF/u, '')
    .split(/\r?\n/u)
    .entries()) {
    const line = rawLine.trim();
    if (line.startsWith('## ')) {
      const heading = line.match(/^## #(\d+)\s+(.+)$/u);
      if (!heading) throw new Error(`Markdown, linha ${index + 1}: título de Pokémon inválido.`);
      const id = Number(heading[1]);
      if (!Number.isInteger(id) || id < 1 || sections.has(id)) {
        throw new Error(`Markdown, linha ${index + 1}: número de Pokémon inválido ou duplicado.`);
      }
      current = { id, name: heading[2].trim(), encounters: [], explicitEmpty: false, table: false };
      sections.set(id, current);
      continue;
    }
    if (!current) continue;
    const context = `Markdown #${current.id}, linha ${index + 1}`;
    if (line.includes(EMPTY_RECORD)) {
      current.explicitEmpty = true;
    } else if (line.startsWith('|')) {
      if (!line.endsWith('|')) throw new Error(`${context}: linha de tabela incompleta.`);
      const values = cells(line);
      if (values.length === 4 && values.every((value, i) => value === TABLE_HEADINGS[i])) {
        current.table = true;
      } else if (values.length === 4 && values.every((value) => /^:?-+:?$/u.test(value))) {
        if (!current.table) throw new Error(`${context}: cabeçalho da tabela ausente.`);
      } else {
        if (!current.table) throw new Error(`${context}: cabeçalho da tabela ausente.`);
        current.encounters.push(encounterFromCells(values, context));
      }
    }
  }
  for (const entry of sections.values()) {
    if (!entry.encounters.length && !entry.explicitEmpty) {
      throw new Error(
        `Markdown #${entry.id}: faltam encontros ou a declaração explícita de ausência de registros.`,
      );
    }
    if (entry.encounters.length && entry.explicitEmpty) {
      throw new Error(
        `Markdown #${entry.id}: encontros e ausência de registros são contraditórios.`,
      );
    }
  }
  const documentRecords = [...sections.values()].reduce(
    (total, entry) => total + entry.encounters.length,
    0,
  );
  if (sections.size !== Number(declared[1]) || documentRecords !== Number(declared[2])) {
    throw new Error(
      'Markdown: os totais declarados não correspondem às seções e linhas de encontros.',
    );
  }
  const species = {};
  for (const p of catalogue) {
    const entry = sections.get(p.id);
    // A Wiki não cobre toda a Pokédex nacional. Valide também suas seções
    // extras (ex.: Kingdra), sem exigir cobertura do mod ou de referências.
    if (!entry && (p.referenceOnly || p.special)) continue;
    if (!entry) throw new Error(`Markdown: o Pokémon #${p.id} (${p.name}) está ausente.`);
    const expectedName = { 29: 'Nidoran F', 32: 'Nidoran M' }[p.id] || p.name;
    if (entry.name !== expectedName || species[p.id]) {
      throw new Error(`Markdown: nome ou identificador incompatível com o catálogo em #${p.id}.`);
    }
    species[p.id] = {
      name: entry.name,
      status: 'documented',
      sourceUrl: wikiPokemonUrl(p),
      encounters: entry.encounters,
    };
  }
  const excludedSpecies = [...sections.values()]
    .filter((entry) => !species[entry.id])
    .map((entry) => ({ id: entry.id, name: entry.name }));
  return {
    source: {
      name: 'PBA Wiki',
      url: WIKI_POKEDEX,
      format: 'markdown',
      fileName: 'pba_localizacoes_pokemon.md',
      extractedAt: date,
    },
    coverage: {
      documentSpecies: sections.size,
      documentRecords,
      includedSpecies: Object.keys(species).length,
      includedRecords: Object.values(species).reduce(
        (total, entry) => total + entry.encounters.length,
        0,
      ),
      excludedSpecies,
    },
    species,
  };
}
