export default function FilterBar({ filters, onChange, total, filtered }) {
  const set = (k, v) => onChange({ ...filters, [k]: v });
  const hasFilter = filters.tipe || filters.bulan || filters.search || filters.distributor;

  const chip = (label, key, val, color) => {
    const active = filters[key] === val;
    const colors = {
      blue:   { c: 'var(--blue)',   bg: 'var(--blue-bg)',   b: 'var(--blue-b)' },
      amber:  { c: 'var(--amber)',  bg: 'var(--amber-bg)',  b: 'var(--amber-b)' },
      cyan:   { c: 'var(--cyan)',   bg: 'var(--cyan-bg)',   b: 'var(--cyan-b)' },
      purple: { c: 'var(--purple)', bg: 'var(--purple-bg)', b: 'var(--purple-b)' },
      default:{ c: 'var(--text2)',  bg: 'var(--bg3)',       b: 'var(--border2)' },
    };
    const { c, bg, b } = active ? (colors[color] || colors.default) : { c: 'var(--text3)', bg: 'transparent', b: 'var(--border)' };
    return (
      <button key={val} onClick={() => set(key, active ? '' : val)} style={{
        padding: '5px 12px', borderRadius: 6,
        border: `1px solid ${b}`, background: bg, color: c,
        fontSize: 12, cursor: 'pointer', fontWeight: active ? 600 : 500,
        fontFamily: 'var(--font-sans)', transition: 'all 0.12s',
        letterSpacing: '-0.01em', whiteSpace: 'nowrap',
      }}>{label}</button>
    );
  };

  return (
    <div style={{ marginBottom: 14 }}>
      {/* Search full width */}
      <div style={{ position: 'relative', marginBottom: 8 }}>
        <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text3)', fontSize: 14 }}>⌕</span>
        <input
          type="search"
          placeholder="Cari model..."
          value={filters.search}
          onChange={e => set('search', e.target.value)}
          style={{ paddingLeft: 30 }}
        />
      </div>

      {/* Filter chips row - scrollable on mobile */}
      <div style={{
        display: 'flex',
        gap: 6,
        alignItems: 'center',
        overflowX: 'auto',
        paddingBottom: 2,
        WebkitOverflowScrolling: 'touch',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
      }}>
        <div style={{ display: 'flex', gap: 5, flexShrink: 0 }}>
          {chip('Semua', 'tipe', '', 'default')}
          {chip('New', 'tipe', 'New', 'blue')}
          {chip('Second', 'tipe', 'Second', 'amber')}
        </div>

        <div style={{ width: 1, height: 18, background: 'var(--border2)', flexShrink: 0 }} />

        <div style={{ display: 'flex', gap: 5, flexShrink: 0 }}>
          {chip('🏪 iBox', 'distributor', 'iBox', 'cyan')}
          {chip('🌍 Inter', 'distributor', 'Inter', 'purple')}
        </div>

        <div style={{ width: 1, height: 18, background: 'var(--border2)', flexShrink: 0 }} />

        <input
          type="month"
          value={filters.bulan}
          onChange={e => set('bulan', e.target.value)}
          style={{ width: 148, flexShrink: 0 }}
        />

        {hasFilter && (
          <button onClick={() => onChange({ tipe: '', bulan: '', search: '', distributor: '' })} style={{
            background: 'transparent', border: '1px solid var(--border)',
            borderRadius: 6, color: 'var(--text3)', fontSize: 11,
            padding: '5px 10px', cursor: 'pointer', fontFamily: 'var(--font-sans)',
            flexShrink: 0, whiteSpace: 'nowrap',
          }}>✕ Reset</button>
        )}

        <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--text3)', whiteSpace: 'nowrap', fontFamily: 'var(--font-mono)', flexShrink: 0, paddingLeft: 4 }}>
          {hasFilter ? `${filtered}/${total}` : `${total} transaksi`}
        </span>
      </div>
    </div>
  );
}
