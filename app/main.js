// HearthLedger router: hash routes for each section, nav highlighting, and the
// not-found page. Every view sets window.__shotReady when it has rendered.
import { renderDashboard } from './views-dashboard.js';
import { renderTransactions } from './views-transactions.js';
import { renderBudget, renderBills, renderGoals } from './views-planning.js';
import { renderReports } from './views-reports.js';

const app = document.getElementById('app');

const ROUTES = {
  dashboard: renderDashboard,
  transactions: renderTransactions,
  budget: renderBudget,
  bills: renderBills,
  goals: renderGoals,
  reports: renderReports,
};

function notFound(appEl) {
  appEl.innerHTML =
    '<div class="pagehead"><h1>That page isn’t in the book</h1>' +
    '<p>There is no section by that name. The household keeps six sections — pick one below.</p></div>' +
    '<section class="card"><p><a href="#/">Dashboard</a> &middot; <a href="#/transactions">Transactions</a> &middot; ' +
    '<a href="#/budget">Budget</a> &middot; <a href="#/bills">Bills</a> &middot; <a href="#/goals">Goals</a> &middot; ' +
    '<a href="#/reports">Reports</a></p></section>';
  window.__shotReady = true;
}

function currentRoute() {
  const hash = window.location.hash || '#/';
  const name = hash.replace(/^#\/?/, '').split('/')[0].split('?')[0];
  return name === '' ? 'dashboard' : name;
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  document.querySelectorAll('.mainnav a').forEach((link) => {
    link.classList.toggle('active', link.getAttribute('data-route') === route);
  });
  const view = ROUTES[route];
  if (view) {
    view(app);
  } else {
    notFound(app);
  }
  document.title = route === 'dashboard'
    ? 'HearthLedger — Household Budget'
    : 'HearthLedger — ' + route.charAt(0).toUpperCase() + route.slice(1);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
