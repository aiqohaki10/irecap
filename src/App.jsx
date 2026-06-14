import { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { useTransactions } from './hooks/useTransactions';
import { formatRp } from './utils/format';
import { exportCSV, exportExcel } from './utils/export';
import StatCard from './components/StatCard';
import TransactionForm from './components/TransactionForm';
import TransactionTable from './components/TransactionTable';
import FilterBar from './components/FilterBar';
import AuthPage from './components/AuthPage';
import ProfileSettings from './components/ProfileSettings';

function Btn({ children, onClick, color = 'default', small }) {
  const colors = {
    blue: { c: 'var(--blue)', bg: 'var(--blue-bg)', b: 'var(--blue-b)' },
    green: { c: 'var(--green)', bg: 'var(--green-bg)', b: 'var(--green-b)' },
    default: { c: 'var(--text2)', bg: 'transparent', b: 'var(--border)' },
  };
  const { c, bg, b } = colors[color];
  return (
    <button onClick={onClick} style={{
      padding: small ? '6px 13px' : '8px 16px',
      borderRadius: 'var(--r)',
      border: `1px solid ${b}`,
      background: bg, color: c,
      fontSize: small ? 11 : 12,
      fontWeight: 600,
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      transition: 'opacity 0.12s',
      whiteSpace: 'nowrap',
    }}>
      {children}
    </button>
  );
}

export default function App() {
  const { user, loading: authLoading, signOut } = useAuth();
  
  // Hanya panggil hook transactions jika user ada (hindari query tak berizin)
  const { filtered, summary, filters, setFilters, add, remove, update, transactions, loading: txLoading } = useTransactions(user?.id);
  
  const [editData, setEditData] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  if (authLoading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', color: 'var(--text2)' }}>
        Memuat...
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  const handleSubmit = (data) => {
    if (editData) { update(editData.id, data); setEditData(null); }
    else add(data);
    setShowForm(false);
  };

  const handleEdit = (tx) => {
    setEditData(tx);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const profitPos = summary.totalUntung >= 0;

  if (showSettings) {
    return (
      <div className="app-container">
        <div className="app-header">
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <div style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 26,
              fontWeight: 800,
              background: 'linear-gradient(90deg, var(--cyan), var(--blue))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.05em',
            }}>
              iRekap
            </div>
            <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text2)', letterSpacing: '-0.01em' }}>
              Pro
            </div>
          </div>
          <div className="app-header-date" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="user-email" style={{ fontSize: 11, fontWeight: 500, color: 'var(--text2)', fontFamily: 'var(--font-mono)', letterSpacing: '-0.02em' }}>
              {user.email}
            </div>
            <button onClick={signOut} style={{
               background: 'transparent', border: '1px solid var(--border)',
               color: 'var(--text2)', borderRadius: 6, padding: '4px 8px',
               fontSize: 11, fontWeight: 600, cursor: 'pointer'
            }}>
              Logout
            </button>
          </div>
        </div>
        <ProfileSettings onBack={() => setShowSettings(false)} />
      </div>
    );
  }

  return (
    <div className="app-container">
      <h2 className="sr-only">iRekap — Rekap Penjualan iPhone</h2>

      {/* Header */}
      <div className="app-header">
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <div style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 26,
            fontWeight: 800,
            background: 'linear-gradient(90deg, var(--cyan), var(--blue))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.05em',
          }}>
            iRekap
          </div>
          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text2)', letterSpacing: '-0.01em' }}>
            Pro
          </div>
        </div>
        <div className="app-header-date" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="user-email" style={{ fontSize: 11, fontWeight: 500, color: 'var(--text2)', fontFamily: 'var(--font-mono)', letterSpacing: '-0.02em' }}>
            {user.email}
          </div>
          <button onClick={() => setShowSettings(true)} style={{
             background: 'transparent', border: 'none',
             color: 'var(--blue)', padding: '4px 8px',
             fontSize: 12, fontWeight: 700, cursor: 'pointer',
             fontFamily: 'var(--font-sans)'
          }}>
            ⚙️ Pengaturan
          </button>
          <button onClick={signOut} style={{
             background: 'var(--red-bg)', border: '1px solid var(--red-b)',
             color: 'var(--red)', borderRadius: 6, padding: '4px 10px',
             fontSize: 11, fontWeight: 600, cursor: 'pointer'
          }}>
            Logout
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="stat-grid">
        <StatCard
          label="Transaksi"
          value={summary.totalTransaksi}
          sub={`New ${summary.newCount} · 2nd ${summary.secondCount}`}
          color="blue" icon="📦"
        />
        <StatCard
          label="Modal"
          value={formatRp(summary.totalModal)}
          sub={`iBox ${summary.iboxCount} · Inter ${summary.interCount}`}
          color="amber" icon="💰"
        />
        <StatCard
          label="Omzet"
          value={formatRp(summary.totalOmzet)}
          color="cyan" icon="📈"
        />
        <StatCard
          label="Keuntungan"
          value={formatRp(summary.totalUntung)}
          sub={`~${formatRp(summary.avgProfit)}/unit`}
          color={profitPos ? 'green' : 'red'} icon={profitPos ? '✅' : '⚠️'}
        />
      </div>

      {/* Form Section */}
      <div className="section-card">
        <div className="section-header" style={{ marginBottom: showForm ? 16 : 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 6, height: 20, borderRadius: 3,
              background: editData ? 'var(--amber)' : 'var(--blue)',
            }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text2)' }}>
              {editData ? '✎ Edit Transaksi' : '+ Input Transaksi'}
            </span>
          </div>
          {!editData && (
            <button onClick={() => setShowForm(s => !s)} style={{
              background: showForm ? 'var(--blue-bg)' : 'transparent',
              border: `1px solid ${showForm ? 'var(--blue-b)' : 'var(--border)'}`,
              color: showForm ? 'var(--blue)' : 'var(--text3)',
              borderRadius: 6,
              fontSize: 11, cursor: 'pointer', padding: '5px 10px',
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              transition: 'all 0.15s',
            }}>
              {showForm ? '▲ Sembunyikan' : '▼ Tampilkan'}
            </button>
          )}
        </div>
        {showForm && (
          <TransactionForm onSubmit={handleSubmit} editData={editData} onCancelEdit={() => { setEditData(null); setShowForm(false); }} />
        )}
      </div>

      {/* Table Section */}
      <div className="section-card" style={{ marginBottom: 0, position: 'relative' }}>
        <div className="section-header" style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 6, height: 20, borderRadius: 3, background: 'var(--green)' }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text2)' }}>Daftar Transaksi</span>
            {txLoading && <span style={{ fontSize: 11, color: 'var(--text3)' }}>Memuat...</span>}
          </div>
          <div className="export-row">
            <Btn small onClick={() => exportCSV(filtered)}>↓ <span className="btn-label-long">CSV</span></Btn>
            <Btn small color="green" onClick={() => exportExcel(filtered)}>↓ <span className="btn-label-long">Excel</span></Btn>
          </div>
        </div>
        <FilterBar filters={filters} onChange={setFilters} total={transactions.length} filtered={filtered.length} />
        <TransactionTable transactions={filtered} onDelete={remove} onEdit={handleEdit} />
      </div>

      <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--text3)', paddingTop: 20, fontFamily: 'var(--font-mono)', letterSpacing: '-0.01em' }}>
        Data aman tersimpan di cloud (Supabase) · Export CSV / Excel kapan saja
      </div>
    </div>
  );
}
