import { typeNames } from './lib.js';

export const GUIDE_TYPES = {
  ...Object.fromEntries(Object.entries(typeNames).map(([key, value]) => [value, key])),
  Terrestre: 'Ground',
  '—': null,
};
const clean = (value) => value.replace(/\*\*/g, '').replace(/\\\|/g, '|').trim();
const slug = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

function parseDocument(markdown, kind, headings, parseRow) {
  const plural = kind === 'moves' ? 'golpes' : 'itens';
  const url = `https://pbawiki.server.tec.br/pt/${plural}`;
  const totalMatch = markdown.match(new RegExp(`\\*\\*(\\d+) ${plural}\\*\\*`));
  const dateMatch = markdown.match(/extraída em (\d{2})\/(\d{2})\/(\d{4})/);
  if (!totalMatch || !dateMatch || !markdown.includes(`](${url})`))
    throw new Error(`Guia de ${plural}: cabeçalho, fonte ou data ausente.`);
  const extractedAt = `${dateMatch[3]}-${dateMatch[2]}-${dateMatch[1]}`;
  const date = new Date(`${extractedAt}T12:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== extractedAt)
    throw new Error('Data inválida no guia.');
  const entries = [],
    groups = [],
    ids = new Set();
  let group = null,
    table = false;
  for (const raw of markdown.replace(/\r\n?/g, '\n').split('\n')) {
    const line = raw.trim();
    if (line.startsWith('## ')) {
      const match = line.match(new RegExp(`^## (.+) \\((\\d+) ${plural}\\)$`));
      if (!match) throw new Error(`Seção inválida: ${line}`);
      group = {
        name: kind === 'moves' ? match[1].replace(/^Tipo /, '') : match[1],
        count: Number(match[2]),
        actual: 0,
      };
      if (groups.some((g) => g.name === group.name)) throw new Error('Seção duplicada no guia.');
      groups.push(group);
      table = false;
      continue;
    }
    if (!line.startsWith('|')) {
      if (line === '---') table = false;
      continue;
    }
    if (!group || !line.endsWith('|')) throw new Error('Tabela fora de seção ou linha incompleta.');
    const values = line
      .slice(1, -1)
      .split(/(?<!\\)\|/)
      .map(clean);
    if (values[0] === headings[0]) {
      const expected = group.name.startsWith('MTs ')
        ? ['ID', 'Nome', 'Ensina (inglês)', 'Preço', 'Como obter']
        : headings;
      if (values.join('|') !== expected.join('|')) throw new Error('Colunas incorretas no guia.');
      table = true;
      continue;
    }
    if (values.every((value) => /^:?-+:?$/.test(value))) continue;
    if (!table || values.length !== headings.length)
      throw new Error('Tabela incompleta ou quantidade de colunas incorreta.');
    const entry = parseRow(values, group.name);
    if (!entry.name || ids.has(entry.id))
      throw new Error(`Nome ausente ou duplicado: ${entry.name}`);
    ids.add(entry.id);
    group.actual++;
    entries.push(entry);
  }
  if (entries.length !== Number(totalMatch[1]) || groups.some((g) => g.count !== g.actual))
    throw new Error(`Total de ${plural} não corresponde às tabelas.`);
  return {
    source: { url, extractedAt, fileName: `pba_${plural}_pokemon.md` },
    groups: groups.map(({ actual, ...g }) => g),
    entries,
  };
}
const number = (value, label) => {
  if (!/^-?\d+$/.test(value)) throw new Error(`${label} inválido.`);
  return Number(value);
};
const optional = (value) => (value === '—' ? null : value);

export function parseMovesMarkdown(markdown) {
  return parseDocument(
    markdown,
    'moves',
    ['Golpe (inglês)', 'Nome no site', 'Cat.', 'Poder', 'Prec.', 'PP', 'TM', 'Descrição'],
    (values, sourceType) => {
      const [name, portugueseName, category, power, accuracy, pp, tm, description] = values;
      if (
        !Object.hasOwn(GUIDE_TYPES, sourceType) ||
        !['Físico', 'Especial', 'Status'].includes(category)
      )
        throw new Error('Tipo ou categoria de golpe inválido.');
      const entry = {
        id: slug(name),
        name,
        portugueseName,
        type: GUIDE_TYPES[sourceType],
        sourceType,
        category,
        power: number(power, 'Poder'),
        accuracy: number(accuracy, 'Precisão'),
        pp: number(pp, 'PP'),
        tm: optional(tm),
        description: optional(description),
      };
      if (
        entry.power < 0 ||
        entry.accuracy < -1 ||
        entry.accuracy > 100 ||
        entry.pp < 1 ||
        (entry.tm && !/^TM\d{2}$/.test(entry.tm))
      )
        throw new Error(`Valores inválidos em ${name}.`);
      return entry;
    },
  );
}

export function parseItemsMarkdown(markdown) {
  return parseDocument(
    markdown,
    'items',
    ['ID', 'Nome', 'Preço', 'Descrição', 'Como obter'],
    (values, category) => {
      const [name, portugueseName, third, fourth, obtain] = values;
      const technical = category.startsWith('MTs ');
      const taught = technical ? third.match(/^(.+?)\s+\((.+)\)$/) : null;
      if (technical && !taught) throw new Error('Golpe ensinado ausente na MT.');
      const price = number(technical ? fourth : third, 'Preço');
      if (price < 0) throw new Error('Preço negativo.');
      return {
        id: slug(name),
        name,
        portugueseName,
        category,
        price,
        description: technical ? null : optional(fourth),
        obtain: optional(obtain),
        move: technical ? { name: taught[1], portugueseName: taught[2] } : null,
      };
    },
  );
}
