import { inventory } from "../data/dummyData";
export default function RentalPrice() {
  return (
    <div>
      <div className="page-header">
        <div>
          <span className="eyebrow">KEUANGAN</span>
          <h1>Harga Sewa</h1>
          <p>Atur harga sewa barang inventaris FDI.</p>
        </div>
      </div>
      <section className="panel">
        <div className="table-wrap">
          <table>
            <caption className="sr-only">Harga sewa barang</caption>
            <thead>
              <tr>
                <th scope="col">Barang</th>
                <th scope="col">Kategori</th>
                <th scope="col">Harga Sewa</th>
                <th scope="col">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((x) => (
                <tr key={x.id}>
                  <td data-label="Barang">
                    <strong>{x.name}</strong>
                  </td>
                  <td data-label="Kategori">{x.category}</td>
                  <td data-label="Harga Sewa">Rp {x.rentalPrice.toLocaleString("id-ID")}</td>
                  <td data-label="Aksi">
                    <button className="table-action" aria-label={`Edit harga ${x.name}`}>
                      Edit Harga
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}