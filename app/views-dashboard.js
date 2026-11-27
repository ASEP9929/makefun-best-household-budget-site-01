// Dashboard: the month at a glance — totals, the spending donut, the budget meter,
// recent transactions and a quick-add form.
import {
  getBook, totalIncome, totalSpending, spentByCategory, totalBudgeted,
  addTransaction, CATEGORIES, categoryLabel, categoryColor, HOUSEHOLD,
} from './data.js';
import { money, pct, shortDate, escapeHtml } from './format.js';
import { donutChart } from './charts.js';

function statCards(income, spending, remaining, savedShare) {
  return '<section class="stat-row" aria-label="November totals">' +
    '<div class="stat good"><div class="label">Money in</div><div class="value">' + money(income) + '</div>' +
    '<div class="note">5 paydays and sales</div></div>' +
    '<div class="stat warn"><div class="label">Money out</div><div class="value">' + money(spending) + '</div>' +
    '<div class="note">' + pct(spending, income) + '% of what came in</div></div>' +
    '<div class="stat"><div class="label">Left over</div><div class="value">' + money(remaining) + '</div>' +
    '<div class="note">Before savings moves</div></div>' +
    '<div class="stat"><div class="label">Savings pace</div><div class="value">' + savedShare + '%</div>' +
    '<div class="note">of the $900 monthly goal</div></div>' +
    '</section>';
}

function donutCard() {
  const book = getBook();
  const segments = CATEGORIES.filter((c) => c.id !== 'income').map((c) => ({
    label: c.label,
    value: spentByCategory(c.id),
    color: c.color,
  }));
  const spent = totalSpending();
  const legend = segments
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value)
    .map((s) => '<li><span><span class="cat-dot" style="background:' + s.color + '"></span>' +
      escapeHtml(s.label) + '</span><span class="amt">' + money(s.value) + ' &middot; ' + pct(s.value, spent) + '%</span></li>')
    .join('');
  return '<section class="card"><h2>Where November’s money went</h2>' +
    '<p class="lede">Housing is the biggest slice, as it should be. Groceries ran over budget — see the Budget page.</p>' +
    '<div class="donut-wrap">' + donutChart(segments, 180) +
    '<ul class="legend">' + legend + '</ul></div></section>';
}

function budgetMeterCard() {
  const book = getBook();
  const spent = totalSpending();
  const planned = totalBudgeted();
  const share = Math.min(100, Math.round((spent / planned) * 100));
  const over = spent > planned;
  const rows = CATEGORIES.filter((c) => c.id !== 'income').slice(0, 5).map((c) => {
    const s = spentByCategory(c.id);
    const b = book.budgets[c.id] || 0;
    const p = b ? Math.min(100, Math.round((s / b) * 100)) : 0;
    const cls = s > b ? 'bar-fill over' : (p > 85 ? 'bar-fill amber' : 'bar-fill');
    return '<div class="kv"><span class="k">' + escapeHtml(c.label) + '</span><span class="v">' +
      money(s) + ' of ' + money(b) + '</span></div>' +
      '<div class="bar-track"><div class="' + cls + '" style="width:' + p + '%"></div></div>';
  }).join('');
  return '<section class="card"><h2>Budget meter</h2>' +
    '<p class="lede">' + money(spent) + ' spent of ' + money(planned) + ' planned — ' + share + '% of the month’s plan.</p>' +
    '<div class="bar-track"><div class="' + (over ? 'bar-fill over' : 'bar-fill') + '" style="width:' + share + '%"></div></div>' +
    rows +
    '<p style="margin:12px 0 0"><a href="#/budget">Open the full budget &rarr;</a></p></section>';
}

function recentCard() {
  const book = getBook();
  const recent = [...book.transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  const rows = recent.map((t) => '<tr><td>' + shortDate(t.date) + '</td><td>' + escapeHtml(t.name) + '</td>' +
    '<td><span class="cat-dot" style="background:' + categoryColor(t.category) + '"></span>' +
    escapeHtml(categoryLabel(t.category)) + '</td>' +
    '<td class="num ' + (t.kind === 'income' ? 'money-in' : 'money-out') + '">' +
    (t.kind === 'income' ? '+' : '−') + money(t.amount) + '</td></tr>').join('');
  return '<section class="card"><h2>Latest activity</h2>' +
    '<p class="lede">The six most recent entries in the book.</p>' +
    '<table><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>' +
    '<tbody>' + rows + '</tbody></table>' +
    '<p style="margin:12px 0 0"><a href="#/transactions">See all ' + book.transactions.length + ' transactions &rarr;</a></p></section>';
}

function billsCard() {
  const book = getBook();
  const unpaid = book.bills.filter((b) => !b.paid).sort((a, b) => a.dueDay - b.dueDay);
  const totalDue = unpaid.reduce((s, b) => s + b.amount, 0);
  const rows = unpaid.map((b) => '<div class="kv"><span class="k">' + escapeHtml(b.name) +
    ' <span class="badge due">due ' + b.dueDay + ' Nov</span></span><span class="v">' + money(b.amount) + '</span></div>').join('');
  return '<section class="card"><h2>Bills still to pay</h2>' +
    '<p class="lede">' + unpaid.length + ' bills left in November, ' + money(totalDue) + ' in total.</p>' +
    rows +
    '<p style="margin:12px 0 0"><a href="#/bills">Manage all bills &rarr;</a></p></section>';
}

function goalsCard() {
  const book = getBook();
  const rows = book.goals.map((g) => {
    const p = pct(g.saved, g.target);
    return '<div class="kv"><span class="k">' + escapeHtml(g.name) + '</span><span class="v">' +
      money(g.saved) + ' of ' + money(g.target) + ' (' + p + '%)</span></div>' +
      '<div class="bar-track"><div class="bar-fill terra" style="width:' + p + '%"></div></div>';
  }).join('');
  return '<section class="card"><h2>Savings goals</h2>' +
    '<p class="lede">Four pots, filled a little every month.</p>' + rows +
    '<p style="margin:12px 0 0"><a href="#/goals">Add money to a goal &rarr;</a></p></section>';
}

function quickAddCard() {
  const options = CATEGORIES.filter((c) => c.id !== 'income')
    .map((c) => '<option value="' + c.id + '">' + escapeHtml(c.label) + '</option>').join('');
  return '<section class="card"><h2>Quick add</h2>' +
    '<p class="lede">Log a purchase the moment it happens. It lands in the book at once and every total updates.</p>' +
    '<form id="quick-add"><div class="form-row">' +
    '<div class="field"><label for="qa-name">What was it?</label>' +
    '<input id="qa-name" name="name" required maxlength="80" placeholder="e.g. GreenMart weekly shop"></div>' +
    '<div class="field"><label for="qa-amount">Amount ($)</label>' +
    '<input id="qa-amount" name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></div>' +
    '</div><div class="form-row">' +
    '<div class="field"><label for="qa-category">Category</label><select id="qa-category" name="category">' + options + '</select></div>' +
    '<div class="field"><label for="qa-date">Date</label>' +
    '<input id="qa-date" name="date" type="date" value="2026-11-26" required></div>' +
    '</div><button type="submit">Add to the book</button> ' +
    '<span class="hint" id="qa-status" role="status"></span></form></section>';
}

export function renderDashboard(app) {
  const income = totalIncome();
  const spending = totalSpending();
  const remaining = income - spending;
  const book = getBook();
  const savedShare = pct(Math.min(remaining, book.savingsTarget), book.savingsTarget);
  app.innerHTML =
    '<div class="pagehead"><h1>November 2026 — ' + escapeHtml(HOUSEHOLD.name) + '</h1>' +
    '<p>' + escapeHtml(HOUSEHOLD.members) + '. One book for the whole household: what came in, ' +
    'what went out, what is still owed, and what is being saved for.</p></div>' +
    (spending > totalBudgeted()
      ? '<div class="callout terra"><p><strong>Heads up:</strong> spending is over the monthly plan by ' +
        money(spending - totalBudgeted()) + '. Groceries are the overspend — ' +
        money(spentByCategory('groceries') - book.budgets.groceries) + ' over their $720 budget.</p></div>'
      : '<div class="callout"><p><strong>On track:</strong> spending is inside the monthly plan, with ' +
        money(totalBudgeted() - spending) + ' of the plan still unspent.</p></div>') +
    statCards(income, spending, remaining, savedShare) +
    '<div class="grid main-side"><div class="grid">' + donutCard() + recentCard() + '</div>' +
    '<div class="grid">' + budgetMeterCard() + billsCard() + goalsCard() + '</div></div>' +
    '<div style="height:16px"></div>' + quickAddCard();

  const form = document.getElementById('quick-add');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    const name = String(data.get('name') || '').trim();
    const date = String(data.get('date') || '2026-11-26');
    if (!name || !(amount > 0)) return;
    addTransaction({ date, name, category: String(data.get('category')), amount, kind: 'spending' });
    document.getElementById('qa-status').textContent = 'Added — ' + money(amount) + ' for ' + name + '.';
    form.reset();
    document.getElementById('qa-date').value = '2026-11-26';
    renderDashboard(app);
    document.getElementById('qa-status').textContent = 'Added — ' + money(amount) + ' for ' + name + '.';
  });
  window.__shotReady = true;
}
