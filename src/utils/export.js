import * as XLSX from 'xlsx';

const HEADERS = ['No','Tanggal','Model iPhone','Tipe','Distributor','Negara Inter','Harga Beli','Harga Jual','Keuntungan','Keterangan'];

function toRows(transactions) {
  return transactions.map((tx, i) => [
    i + 1,
    tx.tanggal,
    tx.model,
    tx.tipe,
    tx.distributor || '',
    tx.interNegara || '',
    tx.hargaBeli,
    tx.hargaJual,
    tx.hargaJual - tx.hargaBeli,
    tx.keterangan || '',
  ]);
}

export function exportCSV(transactions, filename = 'rekap_iphone') {
  const rows = [HEADERS, ...toRows(transactions)];
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportExcel(transactions, filename = 'rekap_iphone') {
  const rows = [HEADERS, ...toRows(transactions)];
  const ws = XLSX.utils.aoa_to_sheet(rows);

  for (let C = 0; C <= HEADERS.length - 1; C++) {
    const addr = XLSX.utils.encode_cell({ r: 0, c: C });
    if (ws[addr]) ws[addr].s = { font: { bold: true } };
  }

  for (let R = 1; R <= transactions.length; R++) {
    for (let C = 6; C <= 8; C++) {
      const addr = XLSX.utils.encode_cell({ r: R, c: C });
      if (ws[addr]) ws[addr].z = '#,##0';
    }
  }

  ws['!cols'] = [
    {wch:4},{wch:12},{wch:28},{wch:8},{wch:10},{wch:12},{wch:16},{wch:16},{wch:16},{wch:30}
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Rekap Penjualan');
  XLSX.writeFile(wb, `${filename}.xlsx`);
}
