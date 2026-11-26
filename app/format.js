// Small number formatters, one job each. All figures are shown with the
// unit the reader expects: millions for people, percent for rates.

export function formatMillions(value) {
  return `${value.toFixed(1)} million`;
}

export function formatPercent(value) {
  return `${value.toFixed(2)}%`;
}

export function formatCount(value) {
  return Math.round(value).toLocaleString('en-US');
}

export function formatDensity(popMillions, areaKm2) {
  const density = (popMillions * 1000000) / areaKm2;
  if (density >= 1000) return formatCount(density);
  if (density >= 100) return density.toFixed(0);
  return density.toFixed(1);
}

export function formatArea(areaKm2) {
  return `${formatCount(areaKm2)} km²`;
}

export function formatRpTrillion(value) {
  return `Rp ${formatCount(value)} trillion`;
}

export function formatUsdBn(value) {
  return `US$ ${value.toFixed(1)} billion`;
}
