import { TYPES, attackMultiplier } from './typeChart.js';
import { statsAt } from './teamBuilder.js';

export function effectivenessLabel(multiplier) {
  if (multiplier === 0) return { text: 'Não afeta', tone: 'immune' };
  if (multiplier >= 4) return { text: 'Extremamente efetivo', tone: 'super' };
  if (multiplier >= 2) return { text: 'Super efetivo', tone: 'super' };
  if (multiplier <= 0.25) return { text: 'Quase sem efeito', tone: 'weak' };
  if (multiplier < 1) return { text: 'Pouco efetivo', tone: 'weak' };
  return { text: 'Dano normal', tone: 'neutral' };
}

/** Como um tipo de ataque se sai contra cada tipo isolado. */
export function attackProfile(attackType) {
  const groups = { super: [], weak: [], immune: [] };
  for (const type of TYPES) {
    const m = attackMultiplier(attackType, [type]);
    if (m === 0) groups.immune.push(type);
    else if (m > 1) groups.super.push(type);
    else if (m < 1) groups.weak.push(type);
  }
  return groups;
}

/**
 * Estimativa de dano da Geração III (sem críticos, clima, itens ou habilidades).
 * Retorna dano mínimo/máximo e a porcentagem do HP do defensor.
 */
export function estimateDamage({
  attacker,
  defender,
  move,
  level = 50,
  attackerBuild,
  defenderBuild,
}) {
  if (!move || move.category === 'Status' || !(move.power > 1)) return null;
  const a = statsAt(attacker, attackerBuild, level);
  const d = statsAt(defender, defenderBuild, level);
  const physical = move.category === 'Físico';
  const attack = physical ? a.Attack : a['Sp. Attack'];
  const defense = physical ? d.Defense : d['Sp. Defense'];
  const base =
    Math.floor(Math.floor((Math.floor((2 * level) / 5 + 2) * move.power * attack) / defense) / 50) +
    2;
  const stab = attacker.types.includes(move.type) ? 1.5 : 1;
  const effectiveness = attackMultiplier(move.type, defender.types);
  const max = Math.floor(Math.floor(base * stab) * effectiveness);
  const min = Math.floor(Math.floor(Math.floor((base * 85) / 100) * stab) * effectiveness);
  const hp = d.HP;
  const minPercent = Math.round((min / hp) * 1000) / 10;
  const maxPercent = Math.round((max / hp) * 1000) / 10;
  const hitsToKo = max > 0 ? Math.ceil(hp / max) : Infinity;
  const hitsToKoWorst = min > 0 ? Math.ceil(hp / min) : Infinity;
  return {
    min,
    max,
    hp,
    minPercent,
    maxPercent,
    stab: stab > 1,
    effectiveness,
    hitsToKo,
    hitsToKoWorst,
  };
}

export function koLabel({ hitsToKo, hitsToKoWorst }) {
  if (!Number.isFinite(hitsToKo)) return 'Não causa dano';
  if (hitsToKo === 1 && hitsToKoWorst === 1) return 'Derruba com 1 golpe (garantido)';
  if (hitsToKo === 1) return 'Pode derrubar com 1 golpe';
  if (hitsToKo === hitsToKoWorst) return `Derruba em ${hitsToKo} golpes`;
  return `Derruba em ${hitsToKo}–${hitsToKoWorst} golpes`;
}

export function speedComparison(a, b) {
  if (a === b) return 'tie';
  return a > b ? 'first' : 'second';
}
