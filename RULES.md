# RULES — Pagar Pembatas Teknis

Seluruh pengembangan pada proyek **Catatan Keuangan Mandiri** wajib mematuhi aturan teknis berikut:

1. **Bahasa & Ekstensi React**
   - Gunakan **React Functional Components** dengan hooks (`useState`, `useEffect`, dll.).
   - Seluruh file komponen dan modul React wajib berekstensi **`.jsx`** (atau `.js` untuk helper murni jika diperlukan).
   - **Dilarang menggunakan TypeScript** (`.ts` / `.tsx`).

2. **Styling & Aset**
   - **Dilarang menginstal library CSS, UI framework, atau library ikon eksternal** (seperti Tailwind CSS, Bootstrap, Material UI, Lucide, FontAwesome, dll.).
   - Gunakan **CSS murni** di `src/App.css`.
   - Biarkan `src/index.css` kosong (tidak digunakan untuk styling global tambahan).
   - Untuk ikon, gunakan **karakter Unicode** atau **SVG inline** langsung di dalam JSX.

3. **Struktur Direktori**
   - Simpan seluruh komponen anak di dalam direktori **`src/components/`**.
   - Komponen utama aplikasi berada di `src/App.jsx`.

4. **Kepatuhan Kontrak Data & Props**
   - Patuhi nama props persis seperti di `PRD.md`:
     - `onAddTransaksi`
     - `transactions`
     - `onDeleteTransaksi`
   - Patuhi kunci objek JSON persis seperti di `PRD.md`:
     - `id`, `keterangan`, `nominal`, `tipe`, `kategori`, `tanggal`
   - Patuhi kunci `localStorage`: `"catatan-keuangan-mandiri"`.

5. **Imutabilitas & Kualitas Build**
   - Update state array wajib immutable (`[...transactions, newItem]`, `.filter()`).
   - Pastikan tidak ada error maupun warning pada `npm run build`.
