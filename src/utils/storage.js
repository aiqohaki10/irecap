// utils/storage.js
const KEY = 'irekap_transactions';

export function getAll() {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); }
  catch { return []; }
}

export function save(transactions) {
  localStorage.setItem(KEY, JSON.stringify(transactions));
}

export function addTransaction(tx) {
  const all = getAll();
  const newTx = { ...tx, id: Date.now().toString(), createdAt: new Date().toISOString() };
  all.push(newTx);
  save(all);
  return newTx;
}

export function deleteTransaction(id) {
  const all = getAll().filter(tx => tx.id !== id);
  save(all);
}

export function updateTransaction(id, data) {
  const all = getAll().map(tx => tx.id === id ? { ...tx, ...data } : tx);
  save(all);
}

export function getSummary(transactions) {
  const totalTransaksi = transactions.length;
  const totalModal = transactions.reduce((s, t) => s + t.hargaBeli, 0);
  const totalOmzet = transactions.reduce((s, t) => s + t.hargaJual, 0);
  const totalUntung = totalOmzet - totalModal;
  const newCount = transactions.filter(t => t.tipe === 'New').length;
  const secondCount = transactions.filter(t => t.tipe === 'Second').length;
  const iboxCount = transactions.filter(t => t.distributor === 'iBox').length;
  const interCount = transactions.filter(t => t.distributor === 'Inter').length;
  const avgProfit = totalTransaksi > 0 ? totalUntung / totalTransaksi : 0;
  return { totalTransaksi, totalModal, totalOmzet, totalUntung, newCount, secondCount, iboxCount, interCount, avgProfit };
}

export function filterTransactions(transactions, { tipe, bulan, search, distributor }) {
  return transactions.filter(tx => {
    if (tipe && tx.tipe !== tipe) return false;
    if (bulan && tx.tanggal.slice(0, 7) !== bulan) return false;
    if (distributor && tx.distributor !== distributor) return false;
    if (search && !tx.model.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
}
