// Probabilidade acumulada para tentativas independentes com chance constante.
export function shinyChance(attempts, denominator) {
  if (
    !Number.isFinite(attempts) ||
    !Number.isFinite(denominator) ||
    attempts < 0 ||
    denominator < 1
  )
    return null;
  if (denominator === 1) return attempts === 0 ? 0 : 1;
  return -Math.expm1(Math.floor(attempts) * Math.log1p(-1 / denominator));
}
export function attemptsForChance(probability, denominator) {
  if (!(probability > 0 && probability < 1) || !Number.isFinite(denominator) || denominator < 1)
    return null;
  if (denominator === 1) return 1;
  return Math.ceil(Math.log1p(-probability) / Math.log1p(-1 / denominator));
}
