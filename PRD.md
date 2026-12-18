# PRD — Catatan Keuangan Mandiri

## 1. Tujuan Produk
**Catatan Keuangan Mandiri** adalah aplikasi web Catatan Keuangan Pribadi berbasis React untuk mencatat transaksi pemasukan dan pengeluaran harian, memantau ringkasan arus kas serta sisa saldo secara real-time, memfilter dan mencari riwayat transaksi, serta menyimpan seluruh data secara otomatis di browser melalui `localStorage`.

---

## 2. Pembagian 4 Iterasi Fitur

### Iterasi 1 (`main`) — Fondasi & Form Input Transaksi ✅ Terimplementasi
- **Komponen:** `src/components/FormTransaksi.jsx`
- **Fungsi & Spesifikasi:**
  - Form untuk menambahkan transaksi baru dengan prop `onAddTransaksi`.
  - **Input Keterangan:** teks wajib diisi, maksimal **60 karakter** (tampilkan indikator sisa/panjang karakter, trim spasi berlebih).
  - **Input Nominal:** angka wajib diisi dan bernilai **`> 0`** (dalam Rupiah).
  - **Pilihan Tipe:** `"Pemasukan"` atau `"Pengeluaran"`.
  - **Dropdown Kategori:** pilihan kategori terstruktur (`"Uang Saku"`, `"Freelance"`, `"Makan & Minum"`, `"Transportasi"`, `"Kuliah"`, `"Kebutuhan"`, `"Lainnya"`).
  - **Input Tanggal:** input bertipe `date` dengan nilai default tanggal hari ini (`YYYY-MM-DD`).
  - **Validasi Submit:** tombol submit berada dalam status `disabled` selama form belum valid.
  - Setelah berhasil submit, form di-reset ke kondisi awal dan state `transactions` diperbarui secara immutable.
- **State & Penyimpanan (`src/App.jsx`):**
  - Menyimpan daftar `transactions` ke `localStorage` dengan kunci `"catatan-keuangan-mandiri"`.
  - Jika `localStorage` masih kosong/belum tersedia, inisialisasi dengan **2 data contoh awal** agar tampilan tidak kosong melompong.
  - Menampilkan ringkasan sementara jumlah transaksi tersimpan di bawah form pada Iterasi 1.

### Iterasi 2 (PR 1 — `fitur/daftar-filter-transaksi`) — Daftar & Filter Tipe Transaksi ✅ Terimplementasi
- **Komponen:** `src/components/DaftarTransaksi.jsx`
- **Props:** `transactions` dan `onDeleteTransaksi`
- **Fungsi & Spesifikasi:**
  - Menampilkan daftar riwayat transaksi dengan format mata uang Rupiah menggunakan `Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 })`.
  - Badge status berwarna **hijau** untuk tipe `"Pemasukan"` dan **merah** untuk tipe `"Pengeluaran"`.
  - Menyediakan **3 tombol filter tipe**: `"Semua"`, `"Pemasukan"`, dan `"Pengeluaran"`.
  - Menyediakan tombol **Hapus** pada setiap item transaksi yang memanggil `onDeleteTransaksi(id)`.
  - Menampilkan pesan kosong yang informatif apabila belum ada transaksi atau tidak ada transaksi yang cocok dengan filter aktif.

### Iterasi 3 (PR 2 — `fitur/ringkasan-saldo`) — Kartu KPI & Rasio Arus Kas ✅ Terimplementasi
- **Komponen:** `src/components/RingkasanSaldo.jsx`
- **Props:** `transactions`
- **Fungsi & Spesifikasi:**
  - Menampilkan **3 kartu KPI real-time** dalam format Rupiah:
    1. **Total Pemasukan**
    2. **Total Pengeluaran**
    3. **Sisa Saldo Akhir** (`Total Pemasukan - Total Pengeluaran`)
  - Menampilkan **progress bar rasio pengeluaran terhadap pemasukan** secara visual beserta persentase rasio yang informatif (aman menangani kasus total pemasukan bernilai `0`).

### Iterasi 4 (PR 3 — `fitur/pencarian-kategori-transaksi`) — Pencarian & Filter Kategori ✅ Terimplementasi
- **Komponen:** Pembaruan pada `src/components/DaftarTransaksi.jsx`
- **Fungsi & Spesifikasi:**
  - Menambahkan **kotak pencarian kata kunci real-time** berdasarkan field `keterangan` (case-insensitive).
  - Menambahkan **dropdown filter kategori** dengan opsi: `"Semua"`, `"Uang Saku"`, `"Freelance"`, `"Makan & Minum"`, `"Transportasi"`, `"Kuliah"`, `"Kebutuhan"`, `"Lainnya"`.
  - Menggabungkan filter tipe, filter kategori, dan pencarian kata kunci secara sinkron dengan tampilan empty state yang jelas.

---

## 3. Kontrak Struktur Data JSON

State `transactions` di `src/App.jsx` menyimpan array of objects dengan struktur baku sebagai berikut:

```json
{
  "id": 1766040000000,
  "keterangan": "Uang saku bulanan",
  "nominal": 1500000,
  "tipe": "Pemasukan",
  "kategori": "Uang Saku",
  "tanggal": "2026-12-18"
}
```

| Kunci | Tipe | Deskripsi |
| --- | --- | --- |
| `id` | `number` | Identifier unik transaksi (misal `Date.now()`) |
| `keterangan` | `string` | Deskripsi singkat transaksi (maks. 60 karakter) |
| `nominal` | `number` | Jumlah nominal transaksi (`> 0`) |
| `tipe` | `string` | `"Pemasukan"` atau `"Pengeluaran"` |
| `kategori` | `string` | Salah satu dari 7 kategori standar |
| `tanggal` | `string` | Tanggal transaksi format ISO `YYYY-MM-DD` |

---

## 4. Kontrak Props Komponen

| Komponen | Props | Tipe / Signature |
| --- | --- | --- |
| `FormTransaksi` | `onAddTransaksi` | `(newItem: Transaksi) => void` |
| `DaftarTransaksi` | `transactions`, `onDeleteTransaksi` | `transactions: Transaksi[]`, `onDeleteTransaksi: (id: number) => void` |
| `RingkasanSaldo` | `transactions` | `transactions: Transaksi[]` |

---

## 5. Kriteria Penerimaan (Acceptance Criteria)
1. Seluruh pembaruan state array `transactions` wajib **immutable** (menggunakan spread `[...transactions, newItem]` atau `[newItem, ...transactions]`, serta `.filter()` untuk penghapusan — dilarang mutasi langsung seperti `.push()` atau `.splice()`).
2. Data `transactions` tersimpan otomatis di `localStorage` dengan kunci persis `"catatan-keuangan-mandiri"` dan dibaca kembali saat aplikasi dimuat.
3. Seluruh komponen mematuhi kontrak props dan struktur objek JSON tanpa menyimpang dari penamaan di atas.
4. Aplikasi lolos `npm run build` tanpa error maupun warning.
