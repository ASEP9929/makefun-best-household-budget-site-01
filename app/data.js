// The Marlowe household's own records for November 2026, plus the store that keeps
// them. Edits are saved to localStorage on this device; with no saved copy the seed
// below is the book. Nothing here is fetched from a network.
export const HOUSEHOLD = {
  name: 'The Marlowe Household',
  members: 'Maya & Daniel Marlowe, Lily (9) and Noah (6)',
  month: '2026-11',
  currency: 'USD',
};

export const CATEGORIES = [
  { id: 'groceries', label: 'Groceries', color: '#1f4d3a' },
  { id: 'dining', label: 'Dining out', color: '#c96f4a' },
  { id: 'housing', label: 'Housing', color: '#2f5d7c' },
  { id: 'utilities', label: 'Utilities', color: '#d9a441' },
  { id: 'transport', label: 'Transport', color: '#6a4a8a' },
  { id: 'kids', label: 'Kids & school', color: '#3e7d5b' },
  { id: 'health', label: 'Health', color: '#b3402e' },
  { id: 'fun', label: 'Fun & streaming', color: '#c98a2e' },
  { id: 'clothing', label: 'Clothing', color: '#7c6a4a' },
  { id: 'home', label: 'Home & garden', color: '#4a7c6a' },
  { id: 'income', label: 'Income', color: '#1f4d3a' },
];

export function categoryLabel(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.label : id;
}

export function categoryColor(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.color : '#6b6a5e';
}

const SEED = {
  budgets: {
    groceries: 720, dining: 240, housing: 1650, utilities: 310, transport: 380,
    kids: 420, health: 260, fun: 180, clothing: 150, home: 200,
  },
  savingsTarget: 900,
  transactions: [
    { id: 't01', date: '2026-11-01', name: 'Maya Marlowe — salary', category: 'income', amount: 3850.00, kind: 'income' },
    { id: 't02', date: '2026-11-01', name: 'Maple Court rent', category: 'housing', amount: 1650.00, kind: 'spending' },
    { id: 't03', date: '2026-11-02', name: 'GreenMart weekly shop', category: 'groceries', amount: 148.20, kind: 'spending' },
    { id: 't04', date: '2026-11-03', name: 'Pizza night — Tony’s', category: 'dining', amount: 38.50, kind: 'spending' },
    { id: 't05', date: '2026-11-04', name: 'Fuel — Route 9 station', category: 'transport', amount: 52.00, kind: 'spending' },
    { id: 't06', date: '2026-11-05', name: 'School lunches — November', category: 'kids', amount: 86.00, kind: 'spending' },
    { id: 't07', date: '2026-11-05', name: 'Streaming bundle', category: 'fun', amount: 32.00, kind: 'spending' },
    { id: 't08', date: '2026-11-06', name: 'GreenMart top-up shop', category: 'groceries', amount: 96.45, kind: 'spending' },
    { id: 't09', date: '2026-11-07', name: 'Daniel Marlowe — freelance design', category: 'income', amount: 1450.00, kind: 'income' },
    { id: 't10', date: '2026-11-07', name: 'Pharmacy — cold medicine', category: 'health', amount: 38.90, kind: 'spending' },
    { id: 't11', date: '2026-11-08', name: 'Sushi takeout', category: 'dining', amount: 62.00, kind: 'spending' },
    { id: 't12', date: '2026-11-08', name: 'Light bulbs & tools', category: 'home', amount: 46.75, kind: 'spending' },
    { id: 't13', date: '2026-11-09', name: 'Farmers market', category: 'groceries', amount: 54.00, kind: 'spending' },
    { id: 't14', date: '2026-11-09', name: 'Family movie night', category: 'fun', amount: 46.00, kind: 'spending' },
    { id: 't15', date: '2026-11-10', name: 'Lily piano lessons', category: 'kids', amount: 120.00, kind: 'spending' },
    { id: 't16', date: '2026-11-11', name: 'Fuel — Route 9 station', category: 'transport', amount: 48.60, kind: 'spending' },
    { id: 't17', date: '2026-11-12', name: 'City Power — electricity', category: 'utilities', amount: 132.40, kind: 'spending' },
    { id: 't18', date: '2026-11-12', name: 'Dentist copay — Noah', category: 'health', amount: 85.00, kind: 'spending' },
    { id: 't19', date: '2026-11-13', name: 'GreenMart weekly shop', category: 'groceries', amount: 172.80, kind: 'spending' },
    { id: 't20', date: '2026-11-14', name: 'Winter coats — Lily & Noah', category: 'clothing', amount: 118.00, kind: 'spending' },
    { id: 't21', date: '2026-11-14', name: 'Café brunch — Saturday', category: 'dining', amount: 44.25, kind: 'spending' },
    { id: 't22', date: '2026-11-15', name: 'Daniel Marlowe — freelance logo', category: 'income', amount: 480.00, kind: 'income' },
    { id: 't23', date: '2026-11-15', name: 'City Water — water bill', category: 'utilities', amount: 68.20, kind: 'spending' },
    { id: 't24', date: '2026-11-16', name: 'Noah swim class', category: 'kids', amount: 65.00, kind: 'spending' },
    { id: 't25', date: '2026-11-17', name: 'Bulk Barn — pantry staples', category: 'groceries', amount: 88.30, kind: 'spending' },
    { id: 't26', date: '2026-11-18', name: 'NorthNet internet', category: 'utilities', amount: 79.00, kind: 'spending' },
    { id: 't27', date: '2026-11-19', name: 'Bus passes — Maya & Daniel', category: 'transport', amount: 96.00, kind: 'spending' },
    { id: 't28', date: '2026-11-19', name: 'Garden soil & seed', category: 'home', amount: 32.40, kind: 'spending' },
    { id: 't29', date: '2026-11-20', name: 'Marketplace sale — kids’ bikes', category: 'income', amount: 180.00, kind: 'income' },
    { id: 't30', date: '2026-11-20', name: 'Board game — family night', category: 'fun', amount: 28.95, kind: 'spending' },
    { id: 't31', date: '2026-11-21', name: 'GreenMart weekly shop', category: 'groceries', amount: 121.60, kind: 'spending' },
    { id: 't32', date: '2026-11-21', name: 'Vitamins & first aid', category: 'health', amount: 24.50, kind: 'spending' },
    { id: 't33', date: '2026-11-22', name: 'Taco truck — Sunday lunch', category: 'dining', amount: 29.80, kind: 'spending' },
    { id: 't34', date: '2026-11-23', name: 'School supplies — art class', category: 'kids', amount: 42.30, kind: 'spending' },
    { id: 't35', date: '2026-11-24', name: 'Fuel — Route 9 station', category: 'transport', amount: 55.40, kind: 'spending' },
    { id: 't36', date: '2026-11-25', name: 'GreenMart weekly shop', category: 'groceries', amount: 139.75, kind: 'spending' },
    { id: 't37', date: '2026-11-26', name: 'Cashback — grocery card', category: 'income', amount: 64.00, kind: 'income' },
  ],
  bills: [
    { id: 'b1', name: 'Maple Court rent', amount: 1650.00, dueDay: 1, paid: true },
    { id: 'b2', name: 'Streaming bundle', amount: 32.00, dueDay: 5, paid: true },
    { id: 'b3', name: 'City Power — electricity', amount: 132.40, dueDay: 12, paid: true },
    { id: 'b4', name: 'City Water — water', amount: 68.20, dueDay: 15, paid: true },
    { id: 'b5', name: 'NorthNet internet', amount: 79.00, dueDay: 18, paid: true },
    { id: 'b6', name: 'Mobile phones — family plan', amount: 112.00, dueDay: 20, paid: false },
    { id: 'b7', name: 'Car insurance', amount: 148.00, dueDay: 25, paid: false },
    { id: 'b8', name: 'Riverside gym — family', amount: 45.00, dueDay: 28, paid: false },
  ],
  goals: [
    { id: 'g1', name: 'Emergency fund', target: 6000, saved: 4150, note: 'Three months of essentials, for the unexpected.' },
    { id: 'g2', name: 'Family holiday — coast trip', target: 2400, saved: 1275, note: 'A week by the sea next summer, train tickets included.' },
    { id: 'g3', name: 'New washing machine', target: 850, saved: 620, note: 'The old one leaks. Replace before it floods the laundry.' },
    { id: 'g4', name: 'Kids’ college fund', target: 10000, saved: 2340, note: 'A little each month, started when Lily was born.' },
  ],
  history: [
    { month: '2026-06', income: 5780, spending: 4120 },
    { month: '2026-07', income: 5910, spending: 4380 },
    { month: '2026-08', income: 5640, spending: 4710 },
    { month: '2026-09', income: 6020, spending: 3980 },
    { month: '2026-10', income: 5890, spending: 4265 },
    { month: '2026-11', income: 6024, spending: 3943.05 },
  ],
};

const STORAGE_KEY = 'hearthledger-book-v1';

function cloneSeed() {
  return JSON.parse(JSON.stringify(SEED));
}

function loadSaved() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return null;
    return parsed;
  } catch {
    return null;
  }
}

let book = loadSaved() || cloneSeed();

export function getBook() {
  return book;
}

export function saveBook() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(book));
  } catch {
    // Storage full or unavailable: the book still works in memory.
  }
}

export function resetBook() {
  book = cloneSeed();
  saveBook();
  return book;
}

export function totalIncome() {
  return book.transactions
    .filter((t) => t.kind === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
}

export function totalSpending() {
  return book.transactions
    .filter((t) => t.kind === 'spending')
    .reduce((sum, t) => sum + t.amount, 0);
}

export function spentByCategory(categoryId) {
  return book.transactions
    .filter((t) => t.kind === 'spending' && t.category === categoryId)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function totalBudgeted() {
  return Object.values(book.budgets).reduce((sum, v) => sum + v, 0);
}

export function addTransaction(entry) {
  const id = 'u' + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
  const record = { id, ...entry };
  book.transactions.push(record);
  saveBook();
  return record;
}

export function deleteTransaction(id) {
  book.transactions = book.transactions.filter((t) => t.id !== id);
  saveBook();
}

export function setBudget(categoryId, amount) {
  book.budgets[categoryId] = amount;
  saveBook();
}

export function toggleBillPaid(id) {
  const bill = book.bills.find((b) => b.id === id);
  if (bill) {
    bill.paid = !bill.paid;
    saveBook();
  }
  return bill;
}

export function addBill(entry) {
  const id = 'ub' + Date.now().toString(36);
  const record = { id, paid: false, ...entry };
  book.bills.push(record);
  saveBook();
  return record;
}

export function addToGoal(id, amount) {
  const goal = book.goals.find((g) => g.id === id);
  if (goal) {
    goal.saved = Math.round((goal.saved + amount) * 100) / 100;
    saveBook();
  }
  return goal;
}

export function addGoal(entry) {
  const id = 'ug' + Date.now().toString(36);
  const record = { id, saved: 0, ...entry };
  book.goals.push(record);
  saveBook();
  return record;
}

export function nextId(prefix) {
  return prefix + Date.now().toString(36);
}
