# iRekap — Rekap Penjualan iPhone

Aplikasi web untuk mencatat rekap penjualan iPhone new dan second.
Dibangun dengan React, tanpa backend server — data tersimpan di browser (localStorage), bisa export ke CSV dan Excel.

## Fitur

- ✅ Input transaksi: tanggal, model iPhone, tipe (New/Second), harga beli & jual
- ✅ Keuntungan dihitung otomatis
- ✅ Summary: total transaksi, modal, omzet, keuntungan
- ✅ Filter by tipe, bulan, dan pencarian model
- ✅ Edit & hapus transaksi
- ✅ Export ke CSV dan Excel (.xlsx)
- ✅ Data tersimpan permanen di browser

## Cara Jalankan Lokal

```bash
npm install
npm start
```

Buka http://localhost:3000

## Deploy ke Netlify

1. Push project ini ke GitHub
2. Login ke https://netlify.com
3. Klik **Add new site** → **Import from Git**
4. Pilih repo kamu
5. Build settings sudah otomatis terbaca dari `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `build`
6. Klik **Deploy site** — selesai!

## Deploy ke Vercel

1. Push project ini ke GitHub
2. Login ke https://vercel.com
3. Klik **Add New** → **Project**
4. Import repo kamu
5. Framework preset: **Create React App** (otomatis terdeteksi)
6. Klik **Deploy** — selesai!

## Struktur Project

```
src/
├── components/
│   ├── FilterBar.jsx       # Filter tipe, bulan, pencarian
│   ├── StatCard.jsx        # Kartu ringkasan angka
│   ├── TransactionForm.jsx # Form input / edit transaksi
│   └── TransactionTable.jsx # Tabel daftar transaksi
├── hooks/
│   └── useTransactions.js  # Custom hook state management
├── utils/
│   ├── export.js           # Logika export CSV & Excel
│   ├── format.js           # Format angka & tanggal
│   └── storage.js          # "Backend" — CRUD ke localStorage
├── App.jsx                 # Komponen utama
├── index.css               # Global styles
└── index.js                # Entry point
```

## Catatan

- Data tersimpan di localStorage browser. Kalau ganti browser/device, data tidak ikut.
- Kalau nanti mau pakai database sungguhan (Supabase, Firebase, dll), cukup ganti `src/utils/storage.js` — komponen lain tidak perlu diubah.
