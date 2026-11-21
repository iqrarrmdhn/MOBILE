import { useState } from "react";
import { getCurrentUser } from "../services/auth";
import { inventory } from "../data/dummyData";
export default function Inventory() {
  const u = getCurrentUser()!;
  const edit = u.role === "Sekum" || u.role === "Master Admin";
  const [q, setQ] = useState("");
  const data = inventory.filter((x) => `${x.name} ${x.category}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <div className="page-header">
        <div>
          <span className="eyebrow">INVENTARIS</span>
          <h1>Data Barang</h1>
          <p>Kelola dan pantau inventaris Sekretariat FDI.</p>
        </div>
        {edit && <button className="btn btn-primary">+ Tambah Barang</button>}
      </div>
      <section className="panel">
        <div className="toolbar">
          <input
            className="search"
            type="search"
            aria-label="Cari barang"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari barang..."
          />
        </div>
        <div className="table-wrap">
          <table>
            <caption className="sr-only">Daftar barang inventaris</caption>
            <thead>
              <tr>
                <th scope="col">Barang</th>
                <th scope="col">Kategori</th>
                <th scope="col">Jumlah</th>
                <th scope="col">Status</th>
                <th scope="col">Harga Sewa</th>
                <th scope="col">Lokasi</th>
                {edit && <th scope="col">Aksi</th>}
              </tr>
            </thead>
            <tbody>
              {data.map((x) => (
                <tr key={x.id}>
                  <td data-label="Barang">
                    <strong>{x.name}</strong>
                  </td>
                  <td data-label="Kategori">{x.category}</td>
                  <td data-label="Jumlah">{x.quantity}</td>
                  <td data-label="Status">
                    <span className="status" data-s={x.status}>
                      {x.status}
                    </span>
                  </td>
                  <td data-label="Harga Sewa">Rp {x.rentalPrice.toLocaleString("id-ID")}</td>
                  <td data-label="Lokasi">{x.location}</td>
                  {edit && (
                    <td data-label="Aksi">
                      <button className="table-action" aria-label={`Edit ${x.name}`}>
                        Edit
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}