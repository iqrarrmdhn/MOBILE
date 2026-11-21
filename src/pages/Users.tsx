import { users } from "../data/dummyData";
export default function Users() {
  return (
    <div>
      <div className="page-header">
        <div>
          <span className="eyebrow">ADMINISTRASI</span>
          <h1>Manajemen Pengguna</h1>
          <p>Kelola akun dan role pengguna sistem.</p>
        </div>
        <button className="btn btn-primary">+ Tambah Pengguna</button>
      </div>
      <section className="panel">
        <div className="table-wrap">
          <table>
            <caption className="sr-only">Daftar pengguna sistem</caption>
            <thead>
              <tr>
                <th scope="col">Nama</th>
                <th scope="col">Email</th>
                <th scope="col">Role</th>
                <th scope="col">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td data-label="Nama">
                    <strong>{u.name}</strong>
                  </td>
                  <td data-label="Email">{u.email}</td>
                  <td data-label="Role">{u.role}</td>
                  <td data-label="Aksi">
                    <button className="table-action" aria-label={`Edit ${u.name}`}>
                      Edit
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