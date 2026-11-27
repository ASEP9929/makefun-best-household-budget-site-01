// Transactions: the full ledger — search, filter by category, add and delete entries.
import {
  getBook, addTransaction, deleteTransaction, CATEGORIES, categoryLabel, categoryColor,
} from './data.js';
import { money, shortDate, escapeHtml } from './format.js';

let filterCategory = 'all';
let filterText = '';

function rowHtml(t) {
  return '<tr><td>' + shortDate(t.date) + '</td><td>' + escapeHtml(t.name) + '</td>' +
    '<td><span class="cat-dot" style="background:' + categoryColor(t.category) + '"></span>' +
    escapeHtml(categoryLabel(t.category)) + '</td>' +
    '<td class="num ' + (t.kind === 'income' ? 'money-in' : 'money-out') + '">' +
    (t.kind === 'income' ? '+' : '−') + money(t.amount) + '</td>' +
    '<td class="num"><button class="small danger" data-delete="' + t.id + '">Delete</button></td></tr>';
}

function listHtml() {
  const book = getBook();
  const query = filterText.trim().toLowerCase();
  const rows = [...book.transactions]
    .filter((t) => filterCategory === 'all' || t.category === filterCategory)
    .filter((t) => !query || t.name.toLowerCase().includes(query))
    .sort((a, b) => (a.date < b.date ? 1 : (a.date > b.date ? -1 : 0)));
  if (rows.length === 0) {
    return '<p class="empty">No entries match that filter. Try a different category or clear the search.</p>';
  }
  const spent = rows.filter((t) => t.kind === 'spending').reduce((s, t) => s + t.amount, 0);
  const earned = rows.filter((t) => t.kind === 'income').reduce((s, t) => s + t.amount, 0);
  return '<p class="hint">' + rows.length + ' entries &middot; in ' + money(earned) + ' &middot; out ' + money(spent) + '</p>' +
    '<table><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th class="num">Remove</th></tr></thead>' +
    '<tbody>' + rows.map(rowHtml).join('') + '</tbody></table>';
}

export function renderTransactions(app) {
  const catOptions = ['<option value="all">All categories</option>'].concat(
    CATEGORIES.map((c) => '<option value="' + c.id + '"' + (filterCategory === c.id ? ' selected' : '') + '>' + escapeHtml(c.label) + '</option>'),
  ).join('');
  const spendOptions = CATEGORIES.filter((c) => c.id !== 'income')
    .map((c) => '<option value="' + c.id + '">' + escapeHtml(c.label) + '</option>').join('');
  app.innerHTML =
    '<div class="pagehead"><h1>Transactions</h1>' +
    '<p>Every dollar in and out of the Marlowe household in November 2026. Search by name, ' +
    'filter by category, add a new entry, or delete a mistake.</p></div>' +
    '<div class="toolbar">' +
    '<div class="field"><label for="tx-search">Search</label>' +
    '<input id="tx-search" type="search" placeholder="e.g. GreenMart" value="' + escapeHtml(filterText) + '"></div>' +
    '<div class="field"><label for="tx-category">Category</label><select id="tx-category">' + catOptions + '</select></div>' +
    '</div>' +
    '<section class="card" id="tx-list">' + listHtml() + '</section>' +
    '<div style="height:16px"></div>' +
    '<section class="card"><h2>Add a transaction</h2>' +
    '<p class="lede">Income or spending — it updates the dashboard, the budget meter and the reports at once.</p>' +
    '<form id="tx-add"><div class="form-row">' +
    '<div class="field"><label for="tx-name">What was it?</label>' +
    '<input id="tx-name" name="name" required maxlength="80" placeholder="e.g. GreenMart weekly shop"></div>' +
    '<div class="field"><label for="tx-amount">Amount ($)</label>' +
    '<input id="tx-amount" name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></div>' +
    '</div><div class="form-row">' +
    '<div class="field"><label for="tx-kind">Kind</label>' +
    '<select id="tx-kind" name="kind"><option value="spending">Spending</option><option value="income">Income</option></select></div>' +
    '<div class="field"><label for="tx-cat">Category</label><select id="tx-cat" name="category">' + spendOptions +
    '<option value="income">Income</option></select></div>' +
    '</div><div class="form-row">' +
    '<div class="field"><label for="tx-date">Date</label>' +
    '<input id="tx-date" name="date" type="date" value="2026-11-26" required></div>' +
    '<div class="field"><label>&nbsp;</label><button type="submit">Add transaction</button></div>' +
    '</div><span class="hint" id="tx-status" role="status"></span></form></section>';

  const search = document.getElementById('tx-search');
  search.addEventListener('input', () => {
    filterText = search.value;
    document.getElementById('tx-list').innerHTML = listHtml();
    bindDeletes();
  });
  document.getElementById('tx-category').addEventListener('change', (event) => {
    filterCategory = event.target.value;
    document.getElementById('tx-list').innerHTML = listHtml();
    bindDeletes();
  });

  function bindDeletes() {
    document.querySelectorAll('[data-delete]').forEach((btn) => {
      btn.addEventListener('click', () => {
        deleteTransaction(btn.getAttribute('data-delete'));
        document.getElementById('tx-list').innerHTML = listHtml();
        bindDeletes();
      });
    });
  }
  bindDeletes();

  const form = document.getElementById('tx-add');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    const name = String(data.get('name') || '').trim();
    const kind = String(data.get('kind'));
    let category = String(data.get('category'));
    if (kind === 'income') category = 'income';
    if (!name || !(amount > 0)) return;
    addTransaction({ date: String(data.get('date') || '2026-11-26'), name, category, amount, kind });
    document.getElementById('tx-status').textContent = 'Added — ' + money(amount) + ' for ' + name + '.';
    renderTransactions(app);
  });
  window.__shotReady = true;
}
