export default function StatCard({ label, value, sub, color, icon }) {
  const colorMap = {
    green:  { c: 'var(--green)',  bg: 'var(--green-bg)',  b: 'var(--green-b)' },
    red:    { c: 'var(--red)',    bg: 'var(--red-bg)',    b: 'var(--red-b)' },
    blue:   { c: 'var(--blue)',   bg: 'var(--blue-bg)',   b: 'var(--blue-b)' },
    purple: { c: 'var(--purple)', bg: 'var(--purple-bg)', b: 'var(--purple-b)' },
    amber:  { c: 'var(--amber)',  bg: 'var(--amber-bg)',  b: 'var(--amber-b)' },
    cyan:   { c: 'var(--cyan)',   bg: 'var(--cyan-bg)',   b: 'var(--cyan-b)' },
    pink:   { c: 'var(--pink)',   bg: 'var(--pink-bg)',   b: 'var(--pink-b)' },
    default:{ c: 'var(--text)',   bg: 'var(--bg2)',       b: 'var(--border)' },
  };
  const { c, bg, b } = colorMap[color] || colorMap.default;
  return (
    <div style={{
      background: bg,
      border: `1px solid ${b}`,
      borderRadius: 'var(--r-lg)',
      padding: '14px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: 5,
      boxShadow: 'var(--shadow-sm)',
      minWidth: 0, /* allow shrinking in grid */
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
        {icon && <span style={{ fontSize: 13 }}>{icon}</span>}
        <span style={{
          fontSize: 9,
          color: 'var(--text2)',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          fontWeight: 600,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}>{label}</span>
      </div>
      <div style={{
        fontSize: 'clamp(15px, 3.5vw, 22px)',
        fontWeight: 800,
        fontFamily: 'var(--font-sans)',
        color: c,
        letterSpacing: '-0.03em',
        lineHeight: 1.2,
        fontVariantNumeric: 'tabular-nums',
        wordBreak: 'break-all',
      }}>
        {value}
      </div>
      {sub && (
        <div style={{
          fontSize: 10,
          color: 'var(--text3)',
          letterSpacing: '-0.01em',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}>{sub}</div>
      )}
    </div>
  );
}
