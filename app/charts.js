// Charts drawn as plain SVG and HTML bars — no library, no network. Both builders
// take already-computed numbers and return a string of markup.
import { escapeHtml } from './format.js';

export function donutChart(segments, size) {
  const radius = 62;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  if (total <= 0) {
    return '<p class="empty">No spending recorded yet.</p>';
  }
  let offset = 0;
  const rings = segments
    .filter((s) => s.value > 0)
    .map((s) => {
      const frac = s.value / total;
      const len = frac * circumference;
      const dash = len.toFixed(1) + ' ' + (circumference - len).toFixed(1);
      const rot = (offset * 360).toFixed(1);
      offset += frac;
      return '<circle cx="90" cy="90" r="' + radius + '" fill="none" stroke="' + s.color +
        '" stroke-width="26" stroke-dasharray="' + dash +
        '" stroke-dashoffset="0" transform="rotate(' + (rot - 90) + ' 90 90)"></circle>';
    })
    .join('');
  const center = '<text x="90" y="86" text-anchor="middle" font-size="15" fill="#6b6a5e">spent in</text>' +
    '<text x="90" y="106" text-anchor="middle" font-size="15" font-weight="700" fill="#22302a">November</text>';
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 180 180" role="img" ' +
    'aria-label="Donut chart of November spending by category">' + rings + center + '</svg>';
}

export function monthBars(months, maxValue) {
  const columns = months.map((m) => {
    const incH = Math.max(4, Math.round((m.income / maxValue) * 130));
    const spendH = Math.max(4, Math.round((m.spending / maxValue) * 130));
    return '<div class="month-col"><div class="bars">' +
      '<div class="bar inc" style="height:' + incH + 'px" title="Income ' + escapeHtml(m.label) + '"></div>' +
      '<div class="bar spend" style="height:' + spendH + 'px" title="Spending ' + escapeHtml(m.label) + '"></div>' +
      '</div><span class="mlabel">' + escapeHtml(m.label) + '</span>' +
      '<span class="mvals">' + escapeHtml(m.incomeText) + '<br>' + escapeHtml(m.spendingText) + '</span></div>';
  }).join('');
  return '<div class="month-bars">' + columns + '</div>' +
    '<p class="hint">Green bar: money in. Terracotta bar: money out. Amounts are the household’s real monthly totals.</p>';
}
