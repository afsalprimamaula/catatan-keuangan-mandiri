import { useState } from 'react'

const KATEGORI_OPTIONS = [
  'Uang Saku',
  'Freelance',
  'Makan & Minum',
  'Transportasi',
  'Kuliah',
  'Kebutuhan',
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
  const [keterangan, setKeterangan] = useState('')
  const [nominal, setNominal] = useState('')
  const [tipe, setTipe] = useState('Pengeluaran')
  const [kategori, setKategori] = useState('Makan & Minum')
  const [tanggal, setTanggal] = useState(getTodayDate)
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
    setFeedback('Transaksi tersimpan ke catatan.')
    setTimeout(() => {
      setFeedback('')
    }, 2500)
  }

  return (
    <section className="card" aria-labelledby="form-transaksi-heading">
      <div className="card-header">
        <div>
          <h2 id="form-transaksi-heading" className="card-title">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
            Catat Transaksi Baru
          </h2>
          <p className="card-caption">
            Isi detail pemasukan atau pengeluaran untuk disimpan otomatis.
          </p>
        </div>
        <span
          className={`badge ${
            tipe === 'Pemasukan' ? 'badge-pemasukan' : 'badge-pengeluaran'
          }`}
        >
          {tipe}
        </span>
      </div>

      <form className="form-transaksi" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group form-group-full">
            <div className="label-row">
              <label htmlFor="keterangan" className="form-label">
                Keterangan Transaksi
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
              placeholder="Contoh: Uang saku bulanan atau Beli kopi"
              maxLength={MAX_KETERANGAN}
              value={keterangan}
              onChange={(e) => setKeterangan(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="nominal" className="form-label">
              Nominal (Rupiah)
            </label>
            <div className="input-prefix-wrap">
              <span className="input-prefix">Rp</span>
              <input
                id="nominal"
                type="number"
                min="1"
                step="1"
                className="form-control has-prefix"
                placeholder="50000"
                value={nominal}
                onChange={(e) => setNominal(e.target.value)}
                required
              />
            </div>
            {nominal !== '' && !isNominalValid && (
              <span className="field-error">
                Nominal harus berupa angka lebih dari 0.
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="tanggal" className="form-label">
              Tanggal Transaksi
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

          <div className="form-group">
            <span className="form-label">Tipe Transaksi</span>
            <div className="tipe-selector" role="group" aria-label="Tipe Transaksi">
              <button
                type="button"
                className={`tipe-option ${
                  tipe === 'Pemasukan' ? 'active-pemasukan' : ''
                }`}
                onClick={() => handleTipeChange('Pemasukan')}
                aria-pressed={tipe === 'Pemasukan'}
              >
                <span aria-hidden="true">↑</span> Pemasukan
              </button>
              <button
                type="button"
                className={`tipe-option ${
                  tipe === 'Pengeluaran' ? 'active-pengeluaran' : ''
                }`}
                onClick={() => handleTipeChange('Pengeluaran')}
                aria-pressed={tipe === 'Pengeluaran'}
              >
                <span aria-hidden="true">↓</span> Pengeluaran
              </button>
            </div>
          </div>

          <div className="form-group">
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
          {feedback ? (
            <span className="form-feedback" role="status">
              ✓ {feedback}
            </span>
          ) : (
            <span className="field-hint">
              Lengkapi keterangan (&le; {MAX_KETERANGAN} karakter), nominal &gt; 0,
              dan tanggal untuk menyimpan.
            </span>
          )}

          <button
            type="submit"
            className="btn-primary"
            disabled={!isFormValid}
          >
            Simpan Transaksi
          </button>
        </div>
      </form>
    </section>
  )
}

export default FormTransaksi
