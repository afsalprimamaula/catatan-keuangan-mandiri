import { useState } from 'react'

const FILTER_TIPE_OPTIONS = ['Semua', 'Pemasukan', 'Pengeluaran']

const formatRupiah = (amount) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)

function DaftarTransaksi({ transactions, onDeleteTransaksi }) {
  const [filterTipe, setFilterTipe] = useState('Semua')

  const filteredTransactions =
    filterTipe === 'Semua'
      ? transactions
      : transactions.filter((item) => item.tipe === filterTipe)

  return (
    <section className="card" aria-labelledby="daftar-transaksi-heading">
      <div className="card-header">
        <h2 id="daftar-transaksi-heading" className="card-title">
          Daftar Transaksi
        </h2>

        <div className="filter-pills" role="group" aria-label="Filter Tipe Transaksi">
          {FILTER_TIPE_OPTIONS.map((tipe) => (
            <button
              key={tipe}
              type="button"
              className={`filter-pill ${filterTipe === tipe ? 'active' : ''}`}
              onClick={() => setFilterTipe(tipe)}
              aria-pressed={filterTipe === tipe}
            >
              {tipe}
            </button>
          ))}
        </div>
      </div>

      {filteredTransactions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon" aria-hidden="true">
            <svg
              width="44"
              height="44"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
              <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
            </svg>
          </div>
          <p className="empty-state-title">
            {transactions.length === 0
              ? 'Belum ada transaksi'
              : `Belum ada transaksi ${filterTipe.toLowerCase()}`}
          </p>
          <p className="empty-state-desc">
            {transactions.length === 0
              ? 'Tambahkan transaksi pertama Anda di atas'
              : 'Coba pilih filter lain atau tambahkan transaksi baru di atas'}
          </p>
        </div>
      ) : (
        <ul className="transaksi-list">
          {filteredTransactions.map((item) => {
            const isPemasukan = item.tipe === 'Pemasukan'
            return (
              <li key={item.id} className="transaksi-item">
                <div className="transaksi-info">
                  <p className="transaksi-keterangan">{item.keterangan}</p>
                  <div className="transaksi-meta">
                    <span
                      className={`badge ${
                        isPemasukan ? 'badge-pemasukan' : 'badge-pengeluaran'
                      }`}
                    >
                      {item.tipe}
                    </span>
                    <span className="badge badge-kategori">
                      {item.kategori}
                    </span>
                    <span className="transaksi-tanggal">{item.tanggal}</span>
                  </div>
                </div>

                <div className="transaksi-right">
                  <span
                    className={`transaksi-nominal ${
                      isPemasukan
                        ? 'transaksi-nominal--pemasukan'
                        : 'transaksi-nominal--pengeluaran'
                    }`}
                  >
                    {isPemasukan ? '+' : '-'} {formatRupiah(item.nominal)}
                  </span>

                  <button
                    type="button"
                    className="btn-delete"
                    onClick={() => onDeleteTransaksi(item.id)}
                    aria-label={`Hapus transaksi ${item.keterangan}`}
                  >
                    Hapus
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default DaftarTransaksi
