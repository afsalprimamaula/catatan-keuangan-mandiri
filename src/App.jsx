import { useEffect, useState } from 'react'
import RingkasanSaldo from './components/RingkasanSaldo.jsx'
import FormTransaksi from './components/FormTransaksi.jsx'
import DaftarTransaksi from './components/DaftarTransaksi.jsx'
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
    keterangan: 'Makan siang kampus',
    nominal: 25000,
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
    setTransactions((prev) => [newItem, ...prev])
  }

  const handleDeleteTransaksi = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-brand">
          <span className="header-wallet-icon" aria-hidden="true">
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
              <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
            </svg>
          </span>
          <h1 className="app-title">Catatan Keuangan Mandiri</h1>
        </div>
        <p className="app-subtitle">
          Catat dan kelola transaksi keuangan Anda
        </p>
      </header>

      <main className="app-main">
        <RingkasanSaldo transactions={transactions} />
        <FormTransaksi onAddTransaksi={handleAddTransaksi} />
        <DaftarTransaksi
          transactions={transactions}
          onDeleteTransaksi={handleDeleteTransaksi}
        />
      </main>
    </div>
  )
}

export default App
