import { useState } from 'react'

const KATEGORI_OPTIONS = [
  'Makan & Minum',
  'Transportasi',
  'Kuliah',
  'Kebutuhan',
  'Uang Saku',
  'Freelance',
  'Lainnya',
]

const MAX_KETERANGAN = 60

function getTodayDate() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function FormTransaksi({ onAddTransaksi }) {
  const [tipe, setTipe] = useState('Pengeluaran')
  const [nominal, setNominal] = useState('')
  const [keterangan, setKeterangan] = useState('')
  const [tanggal, setTanggal] = useState(getTodayDate)
  const [kategori, setKategori] = useState('Makan & Minum')
  const [feedback, setFeedback] = useState('')

  const trimmedKeterangan = keterangan.trim()
  const parsedNominal = Number(nominal)

  const isKeteranganValid =
    trimmedKeterangan.length > 0 && trimmedKeterangan.length <= MAX_KETERANGAN
  const isNominalValid =
    nominal !== '' && !Number.isNaN(parsedNominal) && parsedNominal > 0
  const isTanggalValid = tanggal.trim().length > 0

  const isFormValid = isKeteranganValid && isNominalValid && isTanggalValid

  const handleTipeChange = (nextTipe) => {
    setTipe(nextTipe)
    if (nextTipe === 'Pemasukan' && kategori === 'Makan & Minum') {
      setKategori('Uang Saku')
    } else if (nextTipe === 'Pengeluaran' && kategori === 'Uang Saku') {
      setKategori('Makan & Minum')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!isFormValid) return

    const newItem = {
      id: Date.now(),
      keterangan: trimmedKeterangan,
      nominal: parsedNominal,
      tipe,
      kategori,
      tanggal,
    }

    onAddTransaksi(newItem)

    setKeterangan('')
    setNominal('')
    setTanggal(getTodayDate())
    setFeedback('Transaksi ditambahkan')
    setTimeout(() => {
      setFeedback('')
    }, 2200)
  }

  return (
    <section className="card" aria-labelledby="form-transaksi-heading">
      <div className="card-header">
        <h2 id="form-transaksi-heading" className="card-title">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 5v14" />
            <path d="M5 12h14" />
          </svg>
          Tambah Transaksi Baru
        </h2>
      </div>

      <form className="form-transaksi" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="tipe" className="form-label">
              Jenis Transaksi
            </label>
            <select
              id="tipe"
              className="form-control"
              value={tipe}
              onChange={(e) => handleTipeChange(e.target.value)}
            >
              <option value="Pengeluaran">Pengeluaran</option>
              <option value="Pemasukan">Pemasukan</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="nominal" className="form-label">
              Nominal (Rp)
            </label>
            <input
              id="nominal"
              type="number"
              min="1"
              step="1"
              className="form-control"
              placeholder="Masukkan nominal"
              value={nominal}
              onChange={(e) => setNominal(e.target.value)}
              required
            />
            {nominal !== '' && !isNominalValid && (
              <span className="field-error">
                Nominal harus angka lebih dari 0.
              </span>
            )}
          </div>

          <div className="form-group">
            <div className="label-row">
              <label htmlFor="keterangan" className="form-label">
                Keterangan / Catatan
              </label>
              <span
                className={`char-counter ${
                  keterangan.length >= MAX_KETERANGAN ? 'limit' : ''
                }`}
              >
                {keterangan.length}/{MAX_KETERANGAN}
              </span>
            </div>
            <input
              id="keterangan"
              type="text"
              className="form-control"
              placeholder="Contoh: Belanja makanan, Uang saku, dll"
              maxLength={MAX_KETERANGAN}
              value={keterangan}
              onChange={(e) => setKeterangan(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="tanggal" className="form-label">
              Tanggal
            </label>
            <input
              id="tanggal"
              type="date"
              className="form-control"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              required
            />
          </div>

          <div className="form-group form-group-full">
            <label htmlFor="kategori" className="form-label">
              Kategori
            </label>
            <select
              id="kategori"
              className="form-control"
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
            >
              {KATEGORI_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn-purple"
            disabled={!isFormValid}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
            Tambah Transaksi
          </button>

          {feedback && (
            <span className="form-feedback" role="status">
              ✓ {feedback}
            </span>
          )}
        </div>
      </form>
    </section>
  )
}

export default FormTransaksi
