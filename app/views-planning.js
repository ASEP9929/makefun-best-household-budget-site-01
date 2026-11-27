// Planning: the monthly budget editor, the bills board and the savings goals.
// Three sections, one file, each with its own working controls.
import {
  getBook, setBudget, toggleBillPaid, addBill, addToGoal, addGoal,
  CATEGORIES, spentByCategory, totalBudgeted, totalSpending,
} from './data.js';
import { money, pct, escapeHtml } from './format.js';

function budgetRows() {
  const book = getBook();
  return CATEGORIES.filter((c) => c.id !== 'income').map((c) => {
    const spent = spentByCategory(c.id);
    const budget = book.budgets[c.id] || 0;
    const left = budget - spent;
    const p = budget ? Math.min(100, Math.round((spent / budget) * 100)) : 0;
    const cls = spent > budget ? 'bar-fill over' : (p > 85 ? 'bar-fill amber' : 'bar-fill');
    const badge = spent > budget
      ? '<span class="badge over">over by ' + money(spent - budget) + '</span>'
      : '<span class="badge">' + money(left) + ' left</span>';
    return '<tr><td><span class="cat-dot" style="background:' + c.color + '"></span>' + escapeHtml(c.label) + '</td>' +
      '<td class="num">' + money(spent) + '</td>' +
      '<td class="num"><input type="number" min="0" step="5" value="' + budget + '" data-budget="' + c.id + '" aria-label="Budget for ' + escapeHtml(c.label) + '" style="width:110px;text-align:right"></td>' +
      '<td class="num"><div class="bar-track" style="min-width:90px"><div class="' + cls + '" style="width:' + p + '%"></div></div>' +
      '<span class="hint">' + p + '% used</span></td>' +
      '<td>' + badge + '</td></tr>';
  }).join('');
}

export function renderBudget(app) {
  const planned = totalBudgeted();
  const spent = totalSpending();
  app.innerHTML =
    '<div class="pagehead"><h1>Budget — November 2026</h1>' +
    '<p>Set a monthly limit for each category, then watch the bars. Change any number and press ' +
    '“Save budget” — the dashboard meter updates with it.</p></div>' +
    '<div class="callout"><p><strong>' + money(planned) + ' planned</strong> across ten categories, plus ' +
    money(getBook().savingsTarget) + ' set aside for savings. ' + money(spent) + ' spent so far — ' +
    (spent > planned ? money(spent - planned) + ' over the plan.' : money(planned - spent) + ' of the plan still unspent.') + '</p></div>' +
    '<section class="card"><h2>Category budgets</h2>' +
    '<form id="budget-form"><table><thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Budget</th><th>Used</th><th>Status</th></tr></thead>' +
    '<tbody>' + budgetRows() + '</tbody></table>' +
    '<p style="margin-top:14px"><button type="submit">Save budget</button> ' +
    '<span class="hint" id="budget-status" role="status"></span></p></form>' +
    '<p class="hint">Tip: groceries ran ' + money(spentByCategory('groceries') - getBook().budgets.groceries) +
    ' over. Moving $100 from dining out would cover most of it.</p></section>';
  document.getElementById('budget-form').addEventListener('submit', (event) => {
    event.preventDefault();
    document.querySelectorAll('[data-budget]').forEach((input) => {
      const value = Math.max(0, Number(input.value) || 0);
      setBudget(input.getAttribute('data-budget'), value);
    });
    document.getElementById('budget-status').textContent = 'Saved — new plan totals ' + money(totalBudgeted()) + '.';
    renderBudget(app);
    document.getElementById('budget-status').textContent = 'Saved — new plan totals ' + money(totalBudgeted()) + '.';
  });
  window.__shotReady = true;
}

export function renderBills(app) {
  const book = getBook();
  const bills = [...book.bills].sort((a, b) => a.dueDay - b.dueDay);
  const unpaid = bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const paidTotal = bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  const rows = bills.map((b) => '<tr><td>' + escapeHtml(b.name) + '</td>' +
    '<td class="num">' + money(b.amount) + '</td><td>Nov ' + b.dueDay + '</td>' +
    '<td>' + (b.paid ? '<span class="badge paid">Paid</span>' : '<span class="badge due">Due Nov ' + b.dueDay + '</span>') + '</td>' +
    '<td class="num"><button class="small ' + (b.paid ? 'secondary' : '') + '" data-bill="' + b.id + '">' +
    (b.paid ? 'Mark unpaid' : 'Mark paid') + '</button></td></tr>').join('');
  app.innerHTML =
    '<div class="pagehead"><h1>Bills</h1>' +
    '<p>Every recurring bill for November, in due-date order. Mark one paid when the money leaves ' +
    'the account — the totals below move with it.</p></div>' +
    '<section class="stat-row"><div class="stat warn"><div class="label">Still to pay</div><div class="value">' + money(unpaidTotal) + '</div>' +
    '<div class="note">' + unpaid.length + ' bills left</div></div>' +
    '<div class="stat good"><div class="label">Already paid</div><div class="value">' + money(paidTotal) + '</div>' +
    '<div class="note">' + (bills.length - unpaid.length) + ' of ' + bills.length + ' bills</div></div>' +
    '<div class="stat"><div class="label">Next due</div><div class="value">' +
    (unpaid.length ? 'Nov ' + unpaid[0].dueDay : 'None') + '</div>' +
    '<div class="note">' + (unpaid.length ? escapeHtml(unpaid[0].name) + ' — ' + money(unpaid[0].amount) : 'Everything is paid') + '</div></div>' +
    '<div class="stat"><div class="label">Monthly total</div><div class="value">' + money(unpaidTotal + paidTotal) + '</div>' +
    '<div class="note">All recurring bills</div></div></section>' +
    '<section class="card"><h2>November bills</h2>' +
    '<table><thead><tr><th>Bill</th><th class="num">Amount</th><th>Due</th><th>Status</th><th class="num">Change</th></tr></thead>' +
    '<tbody>' + rows + '</tbody></table></section>' +
    '<div style="height:16px"></div>' +
    '<section class="card"><h2>Add a recurring bill</h2>' +
    '<form id="bill-add"><div class="form-row">' +
    '<div class="field"><label for="bill-name">Bill name</label>' +
    '<input id="bill-name" name="name" required maxlength="80" placeholder="e.g. Water — City Water"></div>' +
    '<div class="field"><label for="bill-amount">Amount ($)</label>' +
    '<input id="bill-amount" name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></div>' +
    '</div><div class="form-row">' +
    '<div class="field"><label for="bill-day">Due day of month</label>' +
    '<input id="bill-day" name="dueDay" type="number" min="1" max="31" required value="15"></div>' +
    '<div class="field"><label>&nbsp;</label><button type="submit">Add bill</button></div>' +
    '</div><span class="hint" id="bill-status" role="status"></span></form></section>';
  document.querySelectorAll('[data-bill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleBillPaid(btn.getAttribute('data-bill'));
      renderBills(app);
    });
  });
  document.getElementById('bill-add').addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(event.target);
    const name = String(data.get('name') || '').trim();
    const amount = Number(data.get('amount'));
    const dueDay = Math.min(31, Math.max(1, Number(data.get('dueDay')) || 15));
    if (!name || !(amount > 0)) return;
    addBill({ name, amount, dueDay });
    renderBills(app);
  });
  window.__shotReady = true;
}

export function renderGoals(app) {
  const book = getBook();
  const totalSaved = book.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = book.goals.reduce((s, g) => s + g.target, 0);
  const cards = book.goals.map((g) => {
    const p = pct(g.saved, g.target);
    const left = Math.max(0, g.target - g.saved);
    return '<section class="card"><h2>' + escapeHtml(g.name) + '</h2>' +
      '<p class="lede">' + escapeHtml(g.note) + '</p>' +
      '<div class="big-money">' + money(g.saved) + ' <span class="hint">of ' + money(g.target) + '</span></div>' +
      '<div class="bar-track"><div class="bar-fill terra" style="width:' + p + '%"></div></div>' +
      '<p>' + p + '% there — ' + money(left) + ' to go.' +
      (left === 0 ? ' <strong>Goal reached!</strong>' : '') + '</p>' +
      '<form data-goal-form="' + g.id + '"><div class="form-row">' +
      '<div class="field"><label for="add-' + g.id + '">Add money ($)</label>' +
      '<input id="add-' + g.id + '" name="amount" type="number" min="1" step="1" required placeholder="50"></div>' +
      '<div class="field"><label>&nbsp;</label><button type="submit">Add to goal</button></div>' +
      '</div></form></section>';
  }).join('');
  app.innerHTML =
    '<div class="pagehead"><h1>Savings goals</h1>' +
    '<p>Money with a job. ' + money(totalSaved) + ' saved toward ' + money(totalTarget) +
    ' of goals — ' + pct(totalSaved, totalTarget) + '% of the way there, all together.</p></div>' +
    '<div class="grid two">' + cards + '</div>' +
    '<div style="height:16px"></div>' +
    '<section class="card"><h2>Start a new goal</h2>' +
    '<p class="lede">A holiday, a repair, a deposit — name it, set the target, and start filling it.</p>' +
    '<form id="goal-add"><div class="form-row">' +
    '<div class="field"><label for="goal-name">Goal name</label>' +
    '<input id="goal-name" name="name" required maxlength="80" placeholder="e.g. New sofa"></div>' +
    '<div class="field"><label for="goal-target">Target ($)</label>' +
    '<input id="goal-target" name="target" type="number" min="1" step="1" required placeholder="1000"></div>' +
    '</div><div class="field"><label for="goal-note">Why this goal? (optional)</label>' +
    '<input id="goal-note" name="note" maxlength="140" placeholder="e.g. The old sofa sags in the middle"></div>' +
    '<button type="submit">Create goal</button> <span class="hint" id="goal-status" role="status"></span></form></section>';
  document.querySelectorAll('[data-goal-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const amount = Number(new FormData(form).get('amount'));
      if (!(amount > 0)) return;
      addToGoal(form.getAttribute('data-goal-form'), amount);
      renderGoals(app);
    });
  });
  document.getElementById('goal-add').addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(event.target);
    const name = String(data.get('name') || '').trim();
    const target = Number(data.get('target'));
    if (!name || !(target > 0)) return;
    addGoal({ name, target, note: String(data.get('note') || '').trim() || 'A new goal for the household.' });
    renderGoals(app);
  });
  window.__shotReady = true;
}
