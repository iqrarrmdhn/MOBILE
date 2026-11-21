import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  useEffect(() => {
    document.title = "FDI NIDHI • Sistem Inventaris UKM FDI";
  }, []);

  return (
    <div className="landing">
      <a className="skip-link" href="#main">
        Lewati ke konten utama
      </a>

      <header className="landing-nav">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            N
          </div>
          <div>
            <strong>FDI NIDHI</strong>
            <span>Inventory System</span>
          </div>
        </div>

        <Link className="btn btn-outline" to="/login">
          Masuk
        </Link>
      </header>

      <main id="main">
        <section className="hero">
          <div>
            <span className="eyebrow">UKM FDI • SEKRETARIAT</span>
            <h1>
              Kelola inventaris dengan <em>lebih teratur.</em>
            </h1>
            <p>
              FDI NIDHI membantu Sekum, Bendum, dan Master Admin mengelola barang, harga sewa, serta pengguna
              dalam satu sistem.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/login">
                Mulai Mengelola →
              </Link>
              <a className="text-link" href="#features">
                Lihat fitur
              </a>
            </div>
          </div>

          <div className="hero-card" aria-label="Contoh ringkasan inventaris" role="group">
            <div className="hero-card-top">
              <span>Ringkasan Inventaris</span>
              <span>● Aktif</span>
            </div>
            <div className="hero-stat">45</div>
            <div className="hero-metrics">
              <div>
                <span>Barang</span>
                <strong>32</strong>
              </div>
              <div>
                <span>Dipinjam</span>
                <strong>11</strong>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="features">
          <div className="section-heading">
            <span className="eyebrow">Fitur Utama</span>
            <h2>Semua yang dibutuhkan untuk mengelola inventaris.</h2>
          </div>

          <div className="feature-grid">
            <article className="feature-item">
              <div className="feature-icon" aria-hidden="true">
                📦
              </div>
              <h3>Manajemen Barang</h3>
              <p>Kelola daftar barang, status, dan ketersediaan dengan mudah.</p>
            </article>

            <article className="feature-item">
              <div className="feature-icon" aria-hidden="true">
                💸
              </div>
              <h3>Harga Sewa</h3>
              <p>Atur harga sewa per item agar pengelolaan keuangan lebih jelas.</p>
            </article>

            <article className="feature-item">
              <div className="feature-icon" aria-hidden="true">
                👥
              </div>
              <h3>Pengguna & Akses</h3>
              <p>Kelola peran Sekum, Bendum, dan Master Admin secara terstruktur.</p>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
