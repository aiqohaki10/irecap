// utils/format.js
export function formatRp(n) {
  if (isNaN(n)) return 'Rp 0';
  return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

export function formatDate(str) {
  if (!str) return '-';
  const [y, m, d] = str.split('-');
  const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
  return `${d} ${months[parseInt(m)-1]} ${y}`;
}

export function today() {
  return new Date().toISOString().slice(0, 10);
}
