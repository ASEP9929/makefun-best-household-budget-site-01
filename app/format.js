// Money and date formatting for HearthLedger. One job: turn numbers into readable text.
const moneyFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const moneyWholeFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function money(amount) {
  return moneyFmt.format(amount);
}

export function moneyWhole(amount) {
  return moneyWholeFmt.format(amount);
}

export function signedMoney(amount) {
  return (amount < 0 ? '−' : '+') + moneyFmt.format(Math.abs(amount));
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function monthName(isoMonth) {
  const parts = isoMonth.split('-');
  return MONTH_NAMES[Number(parts[1]) - 1] + ' ' + parts[0];
}

export function shortDate(isoDate) {
  const parts = isoDate.split('-');
  const day = Number(parts[2]);
  const month = MONTH_NAMES[Number(parts[1]) - 1].slice(0, 3);
  return month + ' ' + day;
}

export function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
