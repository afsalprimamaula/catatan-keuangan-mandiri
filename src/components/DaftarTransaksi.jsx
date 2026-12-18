import { useState } from 'react'

const FILTER_TIPE_OPTIONS = ['Semua', 'Pemasukan', 'Pengeluaran']

const FILTER_KATEGORI_OPTIONS = [
  'Semua Kategori',
  'Uang Saku',
  'Freelance',
  'Makan & Minum',
  'Transportasi',
  'Kuliah',
  'Kebutuhan',
  'Lainnya',
]

const formatRupiah = (amount) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)

function DaftarTransaksi({ transactions, onDeleteTransaksi }) {
  const [filterTipe, setFilterTipe] = useState('Semua')
  const [filterKategori, setFilterKategori] = useState('Semua Kategori')
  const [searchQuery, setSearchQuery] = useState('')

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredTransactions = transactions.filter((item) => {
    const matchTipe = filterTipe === 'Semua' || item.tipe === filterTipe
    const matchKategori =
      filterKategori === 'Semua Kategori' || item.kategori === filterKategori
    const matchQuery =
      normalizedQuery === '' ||
      item.keterangan.toLowerCase().includes(normalizedQuery)

    return matchTipe && matchKategori && matchQuery
  })

  return (
    <section className="card" aria-labelledby="daftar-transaksi-heading">
      <div className="card-header">
        <div>
          <h2 id="daftar-transaksi-heading" className="card-title">
            Daftar Transaksi
          </h2>
          <p className="transaksi-count">
            Menampilkan {filteredTransactions.length} dari {transactions.length}{' '}
            transaksi
          </p>
        </div>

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

      <div className="filter-toolbar">
        <div className="search-input-wrap">
          <svg
            className="search-icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            className="form-control search-input"
            placeholder="Cari keterangan transaksi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Cari keterangan transaksi"
          />
        </div>

        <select
          className="form-control category-filter-select"
          value={filterKategori}
          onChange={(e) => setFilterKategori(e.target.value)}
          aria-label="Filter Kategori Transaksi"
        >
          {FILTER_KATEGORI_OPTIONS.map((kategori) => (
            <option key={kategori} value={kategori}>
              {kategori}
            </option>
          ))}
        </select>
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
              : 'Tidak ada transaksi yang cocok'}
          </p>
          <p className="empty-state-desc">
            {transactions.length === 0
              ? 'Tambahkan transaksi pertama Anda di atas'
              : 'Coba ubah kata kunci pencarian, kategori, atau filter tipe'}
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
