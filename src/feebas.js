export const FEEBAS_GAMES = [
  { id: 'emerald', name: 'Emerald', region: 'hoenn', limit: 437 },
  { id: 'ruby', name: 'Ruby', region: 'hoenn', limit: 437 },
  { id: 'sapphire', name: 'Sapphire', region: 'hoenn', limit: 437 },
  { id: 'diamond', name: 'Diamond', region: 'sinnoh', limit: 528 },
  { id: 'pearl', name: 'Pearl', region: 'sinnoh', limit: 528 },
  { id: 'platinum', name: 'Platinum', region: 'sinnoh', limit: 528 },
  { id: 'brilliant-diamond', name: 'Brilliant Diamond', region: 'remake', limit: 531 },
  { id: 'shining-pearl', name: 'Shining Pearl', region: 'remake', limit: 531 },
];

export function initialFeebasProgress() {
  return {
    tile: 1,
    hooked: 0,
    checked: 0,
    finished: false,
    phrase: '',
    trainer: '',
    yesterday: '',
    today: '',
    notes: '',
  };
}

// Os números são um diário manual da varredura, não coordenadas do jogo.
export function sanitizeFeebasProgress(value, limit) {
  const raw = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const integer = (n, fallback, min, max) =>
    Number.isInteger(n) ? Math.max(min, Math.min(max, n)) : fallback;
  const text = (s, max) => (typeof s === 'string' ? s.slice(0, max) : '');
  return {
    tile: integer(raw.tile, 1, 1, limit),
    hooked: integer(raw.hooked, 0, 0, 999),
    checked: integer(raw.checked, 0, 0, limit),
    finished: raw.finished === true && integer(raw.tile, 1, 1, limit) === limit,
    phrase: text(raw.phrase, 80),
    trainer: text(raw.trainer, 5).replace(/\D/g, ''),
    yesterday: text(raw.yesterday, 5).replace(/\D/g, ''),
    today: text(raw.today, 5).replace(/\D/g, ''),
    notes: text(raw.notes, 500),
  };
}

// Probabilidade condicional de não encontrar Feebas após N peixes fisgados,
// supondo 50% por peixe, tentativas independentes e um ponto válido.
export function missedFeebasChance(hooked) {
  return Number.isInteger(hooked) && hooked >= 0 ? Math.pow(0.5, hooked) : null;
}
