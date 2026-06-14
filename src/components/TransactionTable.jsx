import { useState, Fragment } from 'react';
import { formatRp, formatDate } from '../utils/format';

/* ── Badge helper ── */
function Badge({ children, color }) {
  const colors = {
    blue:   { c: 'var(--blue)',   bg: 'var(--blue-bg)',   b: 'var(--blue-b)' },
    amber:  { c: 'var(--amber)',  bg: 'var(--amber-bg)',  b: 'var(--amber-b)' },
    cyan:   { c: 'var(--cyan)',   bg: 'var(--cyan-bg)',   b: 'var(--cyan-b)' },
    purple: { c: 'var(--purple)', bg: 'var(--purple-bg)', b: 'var(--purple-b)' },
    pink:   { c: 'var(--pink)',   bg: 'var(--pink-bg)',   b: 'var(--pink-b)' },
  };
  const { c, bg, b } = colors[color] || colors.blue;
  return (
    <span style={{
      display: 'inline-block', padding: '2px 8px',
      borderRadius: 5, fontSize: 11, fontWeight: 600,
      background: bg, color: c, border: `1px solid ${b}`,
    }}>{children}</span>
  );
}

/* ── Mobile card for one transaction ── */
function TxCard({ tx, i, onEdit, onDelete, confirm, setConfirm }) {
  const [noteOpen, setNoteOpen] = useState(false);
  const profit = tx.hargaJual - tx.hargaBeli;
  const isIbox = tx.distributor === 'iBox';

  return (
    <div className="tx-card">
      {/* Top row: model + profit */}
      <div className="tx-card-top">
        <div>
          <div style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'var(--font-mono)', marginBottom: 2 }}>
            {String(i + 1).padStart(2, '0')} · {formatDate(tx.tanggal)}
          </div>
          <div className="tx-card-model">
            {tx.model}
            {tx.keterangan && (
              <button
                onClick={() => setNoteOpen(o => !o)}
                style={{ marginLeft: 6, fontSize: 10, background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                title="Lihat keterangan"
              >📝</button>
            )}
          </div>
        </div>
        <div className="tx-card-profit" style={{ color: profit >= 0 ? 'var(--green)' : 'var(--red)' }}>
          {profit >= 0 ? '+' : ''}{formatRp(profit)}
        </div>
      </div>

      {/* Badges */}
      <div className="tx-card-meta">
        <Badge color={tx.tipe === 'New' ? 'blue' : 'amber'}>{tx.tipe}</Badge>
        <Badge color={isIbox ? 'cyan' : 'purple'}>{tx.distributor}</Badge>
        {tx.distributor === 'Inter' && tx.interNegara && (
          <Badge color="pink">{tx.interNegara}</Badge>
        )}
      </div>

      {/* Note expansion */}
      {noteOpen && tx.keterangan && (
        <div style={{
          fontSize: 12, color: 'var(--text2)', fontStyle: 'italic',
          background: 'var(--bg)', borderRadius: 6, padding: '6px 10px',
          border: '1px solid var(--border)',
        }}>
          <span style={{ color: 'var(--text3)', fontSize: 11, marginRight: 6 }}>📝</span>
          {tx.keterangan}
        </div>
      )}

      {/* Prices + actions */}
      <div className="tx-card-prices">
        <div>
          <span style={{ color: 'var(--text3)', marginRight: 4 }}>Beli</span>
          {formatRp(tx.hargaBeli)}
        </div>
        <div>
          <span style={{ color: 'var(--text3)', marginRight: 4 }}>Jual</span>
          {formatRp(tx.hargaJual)}
        </div>
        <div className="tx-card-actions">
          <button
            onClick={() => onEdit(tx)}
            style={{
              background: 'var(--bg1)', border: '1px solid var(--border)',
              borderRadius: 6, color: 'var(--blue)', padding: '4px 12px',
              fontSize: 12, fontFamily: 'var(--font-sans)', fontWeight: 600,
            }}
          >✎ Edit</button>
          <button
            onClick={() => {
              if (confirm === tx.id) { onDelete(tx.id); setConfirm(null); }
              else setConfirm(tx.id);
            }}
            title={confirm === tx.id ? 'Klik lagi untuk hapus' : 'Hapus'}
            style={{
              background: confirm === tx.id ? 'var(--red-bg)' : 'var(--bg1)',
              border: `1px solid ${confirm === tx.id ? 'var(--red-b)' : 'var(--border)'}`,
              borderRadius: 6,
              color: confirm === tx.id ? 'var(--red)' : 'var(--text3)',
              padding: '4px 10px', fontSize: 12, fontFamily: 'var(--font-sans)',
            }}
          >{confirm === tx.id ? '? Hapus' : '✕'}</button>
        </div>
      </div>
    </div>
  );
}

export default function TransactionTable({ transactions, onDelete, onEdit }) {
  const [confirm, setConfirm] = useState(null);
  const [expanded, setExpanded] = useState(null);

  const handleDelete = (id) => {
    if (confirm === id) { onDelete(id); setConfirm(null); }
    else setConfirm(id);
  };

  const th = {
    padding: '10px 12px',
    textAlign: 'left',
    fontSize: 9,
    color: 'var(--text3)',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    borderBottom: '1px solid var(--border)',
    whiteSpace: 'nowrap',
    fontWeight: 700,
    fontFamily: 'var(--font-sans)',
  };

  const td = {
    padding: '11px 12px',
    borderBottom: '1px solid var(--border)',
    fontSize: 13,
    whiteSpace: 'nowrap',
    verticalAlign: 'middle',
    letterSpacing: '-0.01em',
  };

  if (!transactions.length) return (
    <div style={{ textAlign: 'center', padding: '3.5rem 1rem', color: 'var(--text3)' }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>📋</div>
      <div style={{ fontWeight: 600, color: 'var(--text2)', fontSize: 14, letterSpacing: '-0.01em' }}>Belum ada transaksi</div>
      <div style={{ fontSize: 12, marginTop: 4, color: 'var(--text3)' }}>Tambah transaksi pertamamu di atas</div>
    </div>
  );

  return (
    <>
      {/* ── DESKTOP TABLE ── */}
      <div className="tx-table-view">
        <div className="table-wrapper">
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 760 }}>
            <thead>
              <tr>
                <th style={{ ...th, width: 36 }}>#</th>
                <th style={th}>Tanggal</th>
                <th style={th}>Model</th>
                <th style={th}>Tipe</th>
                <th style={th}>Distributor</th>
                <th style={{ ...th, textAlign: 'right' }}>Harga Beli</th>
                <th style={{ ...th, textAlign: 'right' }}>Harga Jual</th>
                <th style={{ ...th, textAlign: 'right' }}>Untung</th>
                <th style={{ ...th, width: 24 }}></th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, i) => {
                const profit = tx.hargaJual - tx.hargaBeli;
                const isExpanded = expanded === tx.id;
                const isIbox = tx.distributor === 'iBox';
                return (
                  <Fragment key={tx.id}>
                    <tr
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--bg2)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      style={{ transition: 'background 0.1s', cursor: tx.keterangan ? 'pointer' : 'default' }}
                      onClick={() => tx.keterangan && setExpanded(isExpanded ? null : tx.id)}
                    >
                      <td style={{ ...td, color: 'var(--text3)', fontFamily: 'var(--font-mono)', fontSize: 11 }}>
                        {String(i + 1).padStart(2, '0')}
                      </td>
                      <td style={{ ...td, color: 'var(--text2)', fontFamily: 'var(--font-mono)', fontSize: 11 }}>
                        {formatDate(tx.tanggal)}
                      </td>
                      <td style={{ ...td, fontWeight: 600 }}>
                        {tx.model}
                        {tx.keterangan && <span style={{ marginLeft: 6, fontSize: 10, color: 'var(--text3)' }}>📝</span>}
                      </td>
                      <td style={td}>
                        <span style={{
                          display: 'inline-block', padding: '2px 9px',
                          borderRadius: 5, fontSize: 11, fontWeight: 600,
                          background: tx.tipe === 'New' ? 'var(--blue-bg)' : 'var(--amber-bg)',
                          color: tx.tipe === 'New' ? 'var(--blue)' : 'var(--amber)',
                          border: `1px solid ${tx.tipe === 'New' ? 'var(--blue-b)' : 'var(--amber-b)'}`,
                        }}>{tx.tipe}</span>
                      </td>
                      <td style={td}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{
                            display: 'inline-block', padding: '2px 9px',
                            borderRadius: 5, fontSize: 11, fontWeight: 600,
                            background: isIbox ? 'var(--cyan-bg)' : 'var(--purple-bg)',
                            color: isIbox ? 'var(--cyan)' : 'var(--purple)',
                            border: `1px solid ${isIbox ? 'var(--cyan-b)' : 'var(--purple-b)'}`,
                          }}>{tx.distributor}</span>
                          {tx.distributor === 'Inter' && tx.interNegara && (
                            <span style={{
                              display: 'inline-block', padding: '2px 7px',
                              borderRadius: 4, fontSize: 10, fontWeight: 700,
                              background: 'var(--pink-bg)', color: 'var(--pink)',
                              border: '1px solid var(--pink-b)',
                              fontFamily: 'var(--font-mono)',
                            }}>{tx.interNegara}</span>
                          )}
                        </div>
                      </td>
                      <td style={{ ...td, textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text2)' }}>
                        {formatRp(tx.hargaBeli)}
                      </td>
                      <td style={{ ...td, textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                        {formatRp(tx.hargaJual)}
                      </td>
                      <td style={{
                        ...td, textAlign: 'right',
                        fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700,
                        color: profit >= 0 ? 'var(--green)' : 'var(--red)',
                      }}>
                        {profit >= 0 ? '+' : ''}{formatRp(profit)}
                      </td>
                      <td style={td} onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', gap: 4, justifyContent: 'flex-end' }}>
                          <button onClick={() => onEdit(tx)} title="Edit" style={{
                            background: 'transparent', border: '1px solid var(--border)',
                            borderRadius: 5, color: 'var(--text2)', padding: '3px 8px',
                            fontSize: 12, fontFamily: 'var(--font-sans)',
                          }}>✎</button>
                          <button onClick={() => handleDelete(tx.id)} title={confirm === tx.id ? 'Klik lagi untuk hapus' : 'Hapus'} style={{
                            background: confirm === tx.id ? 'var(--red-bg)' : 'transparent',
                            border: `1px solid ${confirm === tx.id ? 'var(--red-b)' : 'var(--border)'}`,
                            borderRadius: 5,
                            color: confirm === tx.id ? 'var(--red)' : 'var(--text3)',
                            padding: '3px 8px', fontSize: 12, fontFamily: 'var(--font-sans)',
                          }}>
                            {confirm === tx.id ? '?' : '✕'}
                          </button>
                        </div>
                      </td>
                    </tr>
                    {isExpanded && tx.keterangan && (
                      <tr key={tx.id + '-note'} style={{ background: 'var(--bg2)' }}>
                        <td colSpan={9} style={{ padding: '8px 12px 12px 48px', borderBottom: '1px solid var(--border)' }}>
                          <span style={{ fontSize: 11, color: 'var(--text3)', marginRight: 8 }}>📝 Keterangan:</span>
                          <span style={{ fontSize: 12, color: 'var(--text2)', fontStyle: 'italic' }}>{tx.keterangan}</span>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── MOBILE CARD LIST ── */}
      <div className="tx-card-list">
        {transactions.map((tx, i) => (
          <TxCard
            key={tx.id}
            tx={tx}
            i={i}
            onEdit={onEdit}
            onDelete={onDelete}
            confirm={confirm}
            setConfirm={setConfirm}
          />
        ))}
      </div>
    </>
  );
}
