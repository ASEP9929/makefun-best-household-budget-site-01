// Reports: six months of income against spending, the biggest categories, and
// three plain-language insights the household can act on.
import { getBook, totalIncome, totalSpending, spentByCategory, CATEGORIES } from './data.js';
import { money, moneyWhole, monthName, escapeHtml } from './format.js';
import { monthBars } from './charts.js';

function insights(income, spending) {
  const book = getBook();
  const remaining = income - spending;
  const groceryOver = spentByCategory('groceries') - book.budgets.groceries;
  const history = book.history;
  const avgSpending = history.reduce((s, h) => s + h.spending, 0) / history.length;
  const bestMonth = history.reduce((best, h) => (h.spending < best.spending ? h : best), history[0]);
  const tips = [
    '<li><strong>Groceries are the leak.</strong> November groceries ran ' + money(groceryOver) +
    ' over budget. A written list and one big weekly shop instead of top-ups would save roughly that much next month.</li>',
    '<li><strong>' + money(remaining) + ' stayed in the account</strong> this month. Move it to the emergency fund ' +
    'on payday and the fund reaches its $6,000 target two months sooner.</li>',
    '<li><strong>Average spending is ' + money(avgSpending) + ' a month</strong> over the last six months. ' +
    monthName(bestMonth.month) + ' was the cheapest month at ' + money(bestMonth.spending) +
    ' — the month the household cooked at home most nights.</li>',
  ];
  return '<ul class="tip-list">' + tips.join('') + '</ul>';
}

export function renderReports(app) {
  const book = getBook();
  const income = totalIncome();
  const spending = totalSpending();
  const months = book.history.map((h) => ({
    label: monthName(h.month).slice(0, 3),
    income: h.income,
    spending: h.spending,
    incomeText: moneyWhole(h.income) + ' in',
    spendingText: moneyWhole(h.spending) + ' out',
  }));
  const maxValue = Math.max(...book.history.map((h) => Math.max(h.income, h.spending)));
  const topCats = CATEGORIES.filter((c) => c.id !== 'income')
    .map((c) => ({ label: c.label, color: c.color, value: spentByCategory(c.id) }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);
  const topRows = topCats.map((c) => '<div class="kv"><span class="k"><span class="cat-dot" style="background:' +
    c.color + '"></span>' + escapeHtml(c.label) + '</span><span class="v">' + money(c.value) + '</span></div>').join('');
  const avgIncome = book.history.reduce((s, h) => s + h.income, 0) / book.history.length;
  const avgSpending = book.history.reduce((s, h) => s + h.spending, 0) / book.history.length;
  app.innerHTML =
    '<div class="pagehead"><h1>Reports</h1>' +
    '<p>Six months of the Marlowe household, June to November 2026. The trend matters more than any single week.</p></div>' +
    '<section class="stat-row"><div class="stat"><div class="label">Avg income / month</div><div class="value">' + money(avgIncome) + '</div>' +
    '<div class="note">6-month average</div></div>' +
    '<div class="stat"><div class="label">Avg spending / month</div><div class="value">' + money(avgSpending) + '</div>' +
    '<div class="note">6-month average</div></div>' +
    '<div class="stat good"><div class="label">Avg left over / month</div><div class="value">' + money(avgIncome - avgSpending) + '</div>' +
    '<div class="note">Saved or unspent</div></div>' +
    '<div class="stat"><div class="label">November vs average</div><div class="value">' + money(avgSpending - spending) + '</div>' +
    '<div class="note">Less than average spent</div></div></section>' +
    '<section class="card"><h2>Income vs spending — six months</h2>' +
    '<p class="lede">November is the cheapest month since June, even with the grocery overspend.</p>' +
    monthBars(months, maxValue) + '</section>' +
    '<div style="height:16px"></div>' +
    '<div class="grid two">' +
    '<section class="card"><h2>Biggest spending — November</h2><p class="lede">The five categories that took the most money.</p>' +
    topRows + '</section>' +
    '<section class="card"><h2>What to do next</h2><p class="lede">Three things worth acting on this week.</p>' +
    insights(income, spending) + '</section></div>' +
    '<div style="height:16px"></div>' +
    '<section class="card"><h2>How to read this</h2>' +
    '<p>Every figure here comes from the same book as the dashboard: the transactions on the Transactions page, ' +
    'the budgets on the Budget page, and the bills on the Bills page. Change any of them and these reports change too. ' +
    'A month counts as “cheaper” only when spending falls — income varies with Daniel’s freelance work, so the household ' +
    'judges itself on spending, not on lucky months.</p></section>';
  window.__shotReady = true;
}
