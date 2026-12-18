const formatRupiah = (amount) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)

function getRatioStatus(ratio) {
  if (ratio < 60) {
    return { label: 'Sehat', modifier: 'sehat' }
  }
  if (ratio <= 85) {
    return { label: 'Waspada', modifier: 'waspada' }
  }
  return { label: 'Overbudget', modifier: 'overbudget' }
}

function RingkasanSaldo({ transactions }) {
  const totalPemasukan = transactions
    .filter((item) => item.tipe === 'Pemasukan')
    .reduce((sum, item) => sum + item.nominal, 0)

  const totalPengeluaran = transactions
    .filter((item) => item.tipe === 'Pengeluaran')
    .reduce((sum, item) => sum + item.nominal, 0)

  const saldoAkhir = totalPemasukan - totalPengeluaran

  const rawRatio =
    totalPemasukan > 0
      ? (totalPengeluaran / totalPemasukan) * 100
      : totalPengeluaran > 0
        ? 100
        : 0

  const clampedRatio = Math.min(100, Math.max(0, Math.round(rawRatio)))
  const status = getRatioStatus(clampedRatio)

  return (
    <section className="ringkasan-saldo" aria-label="Ringkasan Saldo">
      <div className="kpi-grid">
        <article className="kpi-card kpi-card--income">
          <div className="kpi-content">
            <p className="kpi-label">Total Pemasukan</p>
            <p className="kpi-value">{formatRupiah(totalPemasukan)}</p>
          </div>
          <div className="kpi-icon" aria-hidden="true">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
              <polyline points="16 7 22 7 22 13" />
            </svg>
          </div>
        </article>

        <article className="kpi-card kpi-card--expense">
          <div className="kpi-content">
            <p className="kpi-label">Total Pengeluaran</p>
            <p className="kpi-value">{formatRupiah(totalPengeluaran)}</p>
          </div>
          <div className="kpi-icon" aria-hidden="true">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
              <polyline points="16 17 22 17 22 11" />
            </svg>
          </div>
        </article>

        <article className="kpi-card kpi-card--balance">
          <div className="kpi-content">
            <p className="kpi-label">Saldo Akhir</p>
            <p className="kpi-value">{formatRupiah(saldoAkhir)}</p>
          </div>
          <div className="kpi-icon" aria-hidden="true">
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
        </article>
      </div>

      <div className="ratio-panel">
        <div className="ratio-header">
          <span className="ratio-title">Rasio Pengeluaran</span>
          <div className="ratio-meta">
            <span className="ratio-percent">{clampedRatio}%</span>
            <span className={`ratio-status ratio-status--${status.modifier}`}>
              {status.label}
            </span>
          </div>
        </div>
        <div
          className="ratio-track"
          role="progressbar"
          aria-valuenow={clampedRatio}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Rasio pengeluaran ${clampedRatio}% (${status.label})`}
        >
          <div
            className={`ratio-fill ratio-fill--${status.modifier}`}
            style={{ width: `${clampedRatio}%` }}
          />
        </div>
      </div>
    </section>
  )
}

export default RingkasanSaldo
