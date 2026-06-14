import { useState, useCallback, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { filterTransactions, getSummary } from '../utils/storage';

export function useTransactions(userId) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ tipe: '', bulan: '', search: '', distributor: '' });

  const loadTransactions = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      // Map dari snake_case (DB) ke camelCase (Frontend)
      const formattedData = data.map(tx => ({
        id: tx.id,
        tanggal: tx.tanggal,
        model: tx.model,
        tipe: tx.tipe,
        distributor: tx.distributor,
        interNegara: tx.inter_negara,
        hargaBeli: Number(tx.harga_beli),
        hargaJual: Number(tx.harga_jual),
        keterangan: tx.keterangan,
        createdAt: tx.created_at
      }));
      
      setTransactions(formattedData);
    } catch (err) {
      console.error('Error loading transactions:', err.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const add = async (tx) => {
    try {
      const { error } = await supabase.from('transactions').insert({
        user_id: userId,
        tanggal: tx.tanggal,
        model: tx.model,
        tipe: tx.tipe,
        distributor: tx.distributor,
        inter_negara: tx.interNegara || null,
        harga_beli: tx.hargaBeli,
        harga_jual: tx.hargaJual,
        keterangan: tx.keterangan || null
      });
      if (error) throw error;
      loadTransactions(); // refresh data
    } catch (err) {
      console.error('Error adding transaction:', err.message);
      alert('Gagal menyimpan transaksi: ' + err.message);
    }
  };

  const remove = async (id) => {
    try {
      const { error } = await supabase.from('transactions').delete().eq('id', id);
      if (error) throw error;
      loadTransactions(); // refresh data
    } catch (err) {
      console.error('Error deleting transaction:', err.message);
      alert('Gagal menghapus transaksi: ' + err.message);
    }
  };

  const update = async (id, tx) => {
    try {
      const { error } = await supabase.from('transactions').update({
        tanggal: tx.tanggal,
        model: tx.model,
        tipe: tx.tipe,
        distributor: tx.distributor,
        inter_negara: tx.interNegara || null,
        harga_beli: tx.hargaBeli,
        harga_jual: tx.hargaJual,
        keterangan: tx.keterangan || null
      }).eq('id', id);
      if (error) throw error;
      loadTransactions(); // refresh data
    } catch (err) {
      console.error('Error updating transaction:', err.message);
      alert('Gagal mengubah transaksi: ' + err.message);
    }
  };

  const filtered = filterTransactions(transactions, filters);
  const summary = getSummary(transactions);

  return { transactions, filtered, summary, filters, setFilters, add, remove, update, loading };
}
