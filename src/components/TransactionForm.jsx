import { useState, useEffect } from 'react';
import { today, formatRp } from '../utils/format';

const IPHONE_MODELS = [
  'iPhone 16 Pro Max','iPhone 16 Pro','iPhone 16 Plus','iPhone 16',
  'iPhone 15 Pro Max','iPhone 15 Pro','iPhone 15 Plus','iPhone 15',
  'iPhone 14 Pro Max','iPhone 14 Pro','iPhone 14 Plus','iPhone 14',
  'iPhone 13 Pro Max','iPhone 13 Pro','iPhone 13 mini','iPhone 13',
  'iPhone 12 Pro Max','iPhone 12 Pro','iPhone 12 mini','iPhone 12',
  'iPhone 11 Pro Max','iPhone 11 Pro','iPhone 11',
  'iPhone SE (3rd gen)','iPhone SE (2nd gen)',
  'iPhone XS Max','iPhone XS','iPhone XR','iPhone X',
];

const INTER_NEGARA = ['KH','A','ZA','LL','MY','SG','AU','GB','JP','US','IN','AE','HK','TH','ID'];
const EMPTY = { tanggal: today(), model: '', tipe: 'New', distributor: 'iBox', interNegara: '', hargaBeli: '', hargaJual: '', keterangan: '' };

function Lbl({ children }) {
  return (
    <label style={{ fontSize: 10, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: 6, display: 'block' }}>
      {children}
    </label>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', padding: '14px 16px', marginBottom: 10 }}>
      {title && <div style={{ fontSize: 10, color: 'var(--text3)', marginBottom: 10, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{title}</div>}
      {children}
    </div>
  );
}

export default function TransactionForm({ onSubmit, editData, onCancelEdit }) {
  const [form, setForm] = useState(editData || EMPTY);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editData) setForm(editData);
  }, [editData]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const profit = (parseFloat(form.hargaJual) || 0) - (parseFloat(form.hargaBeli) || 0);
  const hasPrice = form.hargaBeli && form.hargaJual;
  const profitColor = profit >= 0 ? 'var(--green)' : 'var(--red)';
  const profitBorder = profit >= 0 ? 'var(--green-b)' : 'var(--red-b)';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.tanggal || !form.model) { setError('Tanggal dan model wajib diisi.'); return; }
    if (!form.hargaBeli || !form.hargaJual) { setError('Harga beli dan jual wajib diisi.'); return; }
    if (form.distributor === 'Inter' && !form.interNegara) { setError('Pilih negara asal Inter.'); return; }
    setError('');
    onSubmit({ ...form, hargaBeli: parseFloat(form.hargaBeli), hargaJual: parseFloat(form.hargaJual) });
    if (!editData) setForm(EMPTY);
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && (
        <div style={{ background: 'var(--red-bg)', border: '1px solid var(--red-b)', borderRadius: 'var(--r)', padding: '9px 14px', color: 'var(--red)', fontSize: 12, marginBottom: 12, fontWeight: 500 }}>
          ⚠ {error}
        </div>
      )}

      <Section title="Info Unit">
        {/* Model - always full width first */}
        <div style={{ marginBottom: 10 }}>
          <Lbl>Model iPhone</Lbl>
          <input list="model-list" type="text" value={form.model} onChange={e => set('model', e.target.value)} placeholder="cth: iPhone 14 Pro 256GB" />
          <datalist id="model-list">{IPHONE_MODELS.map(m => <option key={m} value={m} />)}</datalist>
        </div>
        {/* Tanggal + Tipe row */}
        <div className="form-grid-info">
          <div>
            <Lbl>Tanggal</Lbl>
            <input type="date" value={form.tanggal} onChange={e => set('tanggal', e.target.value)} />
          </div>
          <div>
            <Lbl>Tipe</Lbl>
            <select value={form.tipe} onChange={e => set('tipe', e.target.value)}>
              <option value="New">New</option>
              <option value="Second">Second</option>
            </select>
          </div>
        </div>
      </Section>

      <Section title="Distributor">
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div>
            <Lbl>Pilih Distributor</Lbl>
            <div style={{ display: 'flex', gap: 8 }}>
              {['iBox', 'Inter'].map(d => {
                const active = form.distributor === d;
                const isIbox = d === 'iBox';
                return (
                  <button type="button" key={d} onClick={() => set('distributor', d)} style={{
                    padding: '8px 22px',
                    borderRadius: 'var(--r)',
                    border: `1px solid ${active ? (isIbox ? 'var(--cyan-b)' : 'var(--purple-b)') : 'var(--border)'}`,
                    background: active ? (isIbox ? 'var(--cyan-bg)' : 'var(--purple-bg)') : 'transparent',
                    color: active ? (isIbox ? 'var(--cyan)' : 'var(--purple)') : 'var(--text3)',
                    fontWeight: active ? 600 : 500,
                    fontSize: 13,
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                    fontFamily: 'var(--font-sans)',
                  }}>
                    {isIbox ? '🏪 iBox' : '🌍 Inter'}
                  </button>
                );
              })}
            </div>
          </div>

          {form.distributor === 'Inter' && (
            <div style={{ minWidth: 150, flex: '1 1 150px' }}>
              <Lbl>Negara Asal</Lbl>
              <select value={form.interNegara} onChange={e => set('interNegara', e.target.value)}>
                <option value="">Pilih negara...</option>
                {INTER_NEGARA.map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          )}
        </div>
      </Section>

      <Section title="Harga">
        <div className="form-grid-harga">
          <div>
            <Lbl>Harga Beli (Rp)</Lbl>
            <input type="number" value={form.hargaBeli} onChange={e => set('hargaBeli', e.target.value)} placeholder="0" min="0" inputMode="numeric" />
          </div>
          <div>
            <Lbl>Harga Jual (Rp)</Lbl>
            <input type="number" value={form.hargaJual} onChange={e => set('hargaJual', e.target.value)} placeholder="0" min="0" inputMode="numeric" />
          </div>
          <div className="field-profit">
            <Lbl>Keuntungan</Lbl>
            <div style={{
              padding: '9px 12px',
              background: 'var(--bg)',
              border: `1px solid ${hasPrice ? profitBorder : 'var(--border)'}`,
              borderRadius: 'var(--r)',
              fontFamily: 'var(--font-sans)',
              fontSize: 13,
              fontWeight: 700,
              color: hasPrice ? profitColor : 'var(--text3)',
              letterSpacing: '-0.02em',
              fontVariantNumeric: 'tabular-nums'
            }}>
              {hasPrice ? `${profit >= 0 ? '+' : ''}${formatRp(profit)}` : '—'}
            </div>
          </div>
        </div>
      </Section>

      <Section title="Keterangan">
        <textarea
          value={form.keterangan}
          onChange={e => set('keterangan', e.target.value)}
          placeholder="Catatan tambahan, kondisi unit, accessories, dll..."
          rows={2}
          style={{ resize: 'vertical' }}
        />
      </Section>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        {editData && (
          <button type="button" onClick={onCancelEdit} style={{
            padding: '9px 18px', borderRadius: 'var(--r)',
            border: '1px solid var(--border)', background: 'transparent',
            color: 'var(--text2)', fontWeight: 500, fontFamily: 'var(--font-sans)',
          }}>Batal</button>
        )}
        <button type="submit" style={{
          padding: '10px 24px', borderRadius: 'var(--r)',
          border: '1px solid var(--blue-b)',
          background: 'var(--blue)', 
          color: '#ffffff',
          fontWeight: 700, fontSize: 13,
          fontFamily: 'var(--font-sans)',
          flex: 1,
          maxWidth: 240,
        }}>
          {editData ? '✓ Simpan Perubahan' : '+ Tambah Transaksi'}
        </button>
      </div>
    </form>
  );
}
