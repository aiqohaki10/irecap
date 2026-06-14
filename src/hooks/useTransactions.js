import { useState, useCallback } from 'react';
import { getAll, addTransaction, deleteTransaction, updateTransaction, filterTransactions, getSummary } from '../utils/storage';

export function useTransactions() {
  const [transactions, setTransactions] = useState(() => getAll());
  const [filters, setFilters] = useState({ tipe: '', bulan: '', search: '', distributor: '' });

  const refresh = useCallback(() => setTransactions(getAll()), []);
  const add = useCallback((tx) => { addTransaction(tx); refresh(); }, [refresh]);
  const remove = useCallback((id) => { deleteTransaction(id); refresh(); }, [refresh]);
  const update = useCallback((id, data) => { updateTransaction(id, data); refresh(); }, [refresh]);

  const filtered = filterTransactions(transactions, filters);
  const summary = getSummary(transactions);

  return { transactions, filtered, summary, filters, setFilters, add, remove, update };
}
