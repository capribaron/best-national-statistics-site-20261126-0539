// Hand-rolled SVG charts. No library: each chart is a string of SVG the
// page drops into place, so the first load stays small and the site works
// with no network at all.

const WIDTH = 640;
const HEIGHT = 300;
const PAD_LEFT = 44;
const PAD_RIGHT = 14;
const PAD_TOP = 26;
const PAD_BOTTOM = 30;

function niceTicks(min, max) {
  const span = max - min || 1;
  const step = 10 ** Math.floor(Math.log10(span));
  const nice = span / step <= 2 ? step / 2 : span / step <= 5 ? step : step * 2;
  const start = Math.floor(min / nice) * nice;
  const ticks = [];
  for (let v = start; v <= max + 1e-9; v += nice) ticks.push(v);
  return ticks;
}

function axisLabels(ticks, yFor, formatTick) {
  return ticks
    .map(
      (t) =>
        `<line x1="${PAD_LEFT}" y1="${yFor(t)}" x2="${WIDTH - PAD_RIGHT}" y2="${yFor(t)}" stroke="#e2e8ee" />` +
        `<text x="${PAD_LEFT - 8}" y="${yFor(t) + 4}" text-anchor="end" class="axis">${formatTick(t)}</text>`,
    )
    .join('');
}

function svgOpen(title) {
  return `<svg viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-label="${title}" preserveAspectRatio="xMidYMid meet">`;
}

// Vertical bars, one per series point. The last bar is highlighted so the
// reader's eye lands on the latest figure.
export function barChart(series, { title, formatValue, formatTick }) {
  const values = series.map((p) => p.value);
  const max = Math.max(...values);
  const min = Math.min(0, ...values);
  const plotW = WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotH = HEIGHT - PAD_TOP - PAD_BOTTOM;
  const yFor = (v) => PAD_TOP + ((max - v) / (max - min)) * plotH;
  const ticks = niceTicks(min, max);
  const slot = plotW / series.length;
  const barW = Math.min(46, slot * 0.62);
  const bars = series
    .map((p, i) => {
      const x = PAD_LEFT + i * slot + (slot - barW) / 2;
      const y = yFor(Math.max(p.value, 0));
      const h = Math.max(1, yFor(0) - y);
      const fill = i === series.length - 1 ? '#d9930d' : '#0b6e5d';
      return (
        `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${fill}" />` +
        `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" class="value">${formatValue(p.value)}</text>` +
        `<text x="${(x + barW / 2).toFixed(1)}" y="${HEIGHT - 8}" text-anchor="middle" class="axis">${p.year}</text>`
      );
    })
    .join('');
  return (
    svgOpen(title) +
    axisLabels(ticks, yFor, formatTick) +
    `<line x1="${PAD_LEFT}" y1="${yFor(0)}" x2="${WIDTH - PAD_RIGHT}" y2="${yFor(0)}" stroke="#94a3b8" />` +
    bars +
    '</svg>'
  );
}

// Line chart with dots and a soft fill under the line.
export function lineChart(series, { title, formatValue, formatTick }) {
  const values = series.map((p) => p.value);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const pad = (max - min) * 0.15 || 1;
  const lo = min - pad;
  const hi = max + pad;
  const plotW = WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotH = HEIGHT - PAD_TOP - PAD_BOTTOM;
  const xFor = (i) => PAD_LEFT + (i / (series.length - 1)) * plotW;
  const yFor = (v) => PAD_TOP + ((hi - v) / (hi - lo)) * plotH;
  const ticks = niceTicks(lo, hi);
  const points = series.map((p, i) => `${xFor(i).toFixed(1)},${yFor(p.value).toFixed(1)}`).join(' ');
  const area = `${PAD_LEFT},${yFor(lo).toFixed(1)} ${points} ${xFor(series.length - 1).toFixed(1)},${yFor(lo).toFixed(1)}`;
  // The first and last points sit on the plot's edges, so their labels
  // anchor inward (start / end) instead of centring over the y-axis ticks.
  const dots = series
    .map((p, i) => {
      const anchor = i === 0 ? 'start' : i === series.length - 1 ? 'end' : 'middle';
      return (
        `<circle cx="${xFor(i).toFixed(1)}" cy="${yFor(p.value).toFixed(1)}" r="4.5" fill="#0b6e5d" stroke="#fff" stroke-width="1.5" />` +
        `<text x="${xFor(i).toFixed(1)}" y="${(yFor(p.value) - 10).toFixed(1)}" text-anchor="${anchor}" class="value">${formatValue(p.value)}</text>` +
        `<text x="${xFor(i).toFixed(1)}" y="${HEIGHT - 8}" text-anchor="${anchor}" class="axis">${p.year}</text>`
      );
    })
    .join('');
  return (
    svgOpen(title) +
    axisLabels(ticks, yFor, formatTick) +
    `<polygon points="${area}" fill="#0b6e5d" opacity="0.08" />` +
    `<polyline points="${points}" fill="none" stroke="#0b6e5d" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />` +
    dots +
    '</svg>'
  );
}

// Horizontal bars for ranked lists: provinces, sectors, trade partners.
// `items` are {label, value}; `formatValue` prints the value at the end.
export function hbarChart(items, { title, formatValue, maxValue }) {
  const max = maxValue ?? Math.max(...items.map((i) => i.value));
  const rowH = 34;
  const height = items.length * rowH + 16;
  const labelW = 190;
  const valueW = 86;
  const barX = labelW + 10;
  const barW = WIDTH - barX - valueW - 10;
  const rows = items
    .map((item, i) => {
      const y = 8 + i * rowH;
      const w = Math.max(2, (item.value / max) * barW);
      const fill = i === 0 ? '#d9930d' : '#0b6e5d';
      return (
        `<text x="${labelW}" y="${y + 15}" text-anchor="end" class="hbar-label">${item.label}</text>` +
        `<rect x="${barX}" y="${y + 4}" width="${w.toFixed(1)}" height="16" rx="3" fill="${fill}" />` +
        `<text x="${barX + w + 8}" y="${y + 17}" class="value">${formatValue(item.value)}</text>`
      );
    })
    .join('');
  return `<svg viewBox="0 0 ${WIDTH} ${height}" role="img" aria-label="${title}" preserveAspectRatio="xMidYMid meet">${rows}</svg>`;
}
