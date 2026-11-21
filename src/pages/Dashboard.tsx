import { Link } from "react-router-dom";
import { getCurrentUser } from "../services/auth";
import { inventory } from "../data/dummyData";
export default function Dashboard() {
  const u = getCurrentUser()!;
  const total = inventory.reduce((s, x) => s + x.quantity, 0);
  return (
    <div>
      <div className="page-header">
        <div>
          <span className="eyebrow">DASHBOARD</span>
          <h1>
            Halo, {u.name} <span aria-hidden="true">👋</span>
          </h1>
          <p>Ringkasan inventaris FDI hari ini.</p>
        </div>
        <Link className="btn btn-primary" to="/inventory">
          Lihat Inventaris
        </Link>
      </div>
      <div className="stats-grid">
        <div className="stat-card">
          <span>Total Unit</span>
          <strong>{total}</strong>
          <small>Unit terdata</small>
        </div>
        <div className="stat-card">
          <span>Jenis Barang</span>
          <strong>{inventory.length}</strong>
          <small>Item inventaris</small>
        </div>
        <div className="stat-card">
          <span>Tersedia</span>
          <strong>{inventory.filter((x) => x.status === "Tersedia").length}</strong>
          <small>Jenis barang</small>
        </div>
        <div className="stat-card">
          <span>Dipinjam</span>
          <strong>{inventory.filter((x) => x.status === "Dipinjam").length}</strong>
          <small>Jenis barang</small>
        </div>
      </div>
      <div className="content-grid">
        <section className="panel">
          <h2>Status Inventaris</h2>
          <div className="status-list">
            {["Tersedia", "Dipinjam", "Rusak"].map((s) => (
              <div key={s}>
                <span className="status" data-s={s}>
                  {s}
                </span>
                <strong>{inventory.filter((x) => x.status === s).length}</strong>
              </div>
            ))}
          </div>
        </section>
        <section className="panel">
          <h2>Akses Anda</h2>
          <p className="role-text">
            <strong>{u.role}</strong> memiliki akses sesuai tugasnya.
          </p>
          <ul className="access-list">
            <li>
              <span aria-hidden="true">✓</span> Melihat data inventaris
            </li>
            {u.role !== "Bendum" && (
              <li>
                <span aria-hidden="true">✓</span> Mengelola data barang
              </li>
            )}
            {(u.role === "Bendum" || u.role === "Master Admin") && (
              <li>
                <span aria-hidden="true">✓</span> Mengelola harga sewa
              </li>
            )}
            {u.role === "Master Admin" && (
              <li>
                <span aria-hidden="true">✓</span> Mengelola pengguna
              </li>
            )}
          </ul>
        </section>
      </div>
    </div>
  );
}