import { useEffect, useState } from 'react'
import FormTransaksi from './components/FormTransaksi.jsx'
import './App.css'

const STORAGE_KEY = 'catatan-keuangan-mandiri'

const DEFAULT_TRANSACTIONS = [
  {
    id: 1766040000000,
    keterangan: 'Uang saku bulanan',
    nominal: 1500000,
    tipe: 'Pemasukan',
    kategori: 'Uang Saku',
    tanggal: '2026-12-18',
  },
  {
    id: 1766043600000,
    keterangan: 'Makan siang dan kopi kampus',
    nominal: 35000,
    tipe: 'Pengeluaran',
    kategori: 'Makan & Minum',
    tanggal: '2026-12-18',
  },
]

function loadInitialTransactions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === null) {
      return DEFAULT_TRANSACTIONS
    }
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : DEFAULT_TRANSACTIONS
  } catch {
    return DEFAULT_TRANSACTIONS
  }
}

function App() {
  const [transactions, setTransactions] = useState(loadInitialTransactions)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
    } catch {
      // Abaikan jika penyimpanan browser penuh atau dibatasi
    }
  }, [transactions])

  const handleAddTransaksi = (newItem) => {
    setTransactions((prev) => [...prev, newItem])
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <div className="brand-group">
            <div className="brand-icon" aria-hidden="true">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
              </svg>
            </div>
            <div>
              <h1 className="app-title">Catatan Keuangan Mandiri</h1>
              <p className="app-subtitle">
                Kelola pemasukan, pengeluaran, dan arus kas pribadi secara rapi
              </p>
            </div>
          </div>

          <span className="header-badge">
            <span className="status-dot" aria-hidden="true" />
            Iterasi 1 · Tersimpan Otomatis
          </span>
        </div>
      </header>

      <main className="app-main">
        <FormTransaksi onAddTransaksi={handleAddTransaksi} />

        <section
          className="card storage-summary-card"
          aria-label="Status penyimpanan transaksi"
        >
          <div className="storage-summary-info">
            <div className="storage-icon" aria-hidden="true">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <ellipse cx="12" cy="5" rx="9" ry="3" />
                <path d="M3 5v14a9 3 0 0 0 18 0V5" />
                <path d="M3 12a9 3 0 0 0 18 0" />
              </svg>
            </div>
            <div>
              <h2 className="storage-title">
                Ringkasan Penyimpanan Lokal Sementara
              </h2>
              <p className="storage-desc">
                Data disinkronkan otomatis ke <code>localStorage</code> dengan
                kunci <code>"{STORAGE_KEY}"</code>.
              </p>
            </div>
          </div>

          <div className="storage-count-pill">
            <span>Transaksi tersimpan:</span>
            <span className="storage-count-number">{transactions.length}</span>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        Catatan Keuangan Mandiri · Fondasi Iterasi 1 (Tugas 3 Modul 6)
      </footer>
    </div>
  )
}

export default App
