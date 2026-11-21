# FDI NIDHI — Inventory System

`npm install` → `npm run dev` · build: `npm run build`

Akun demo (password `123456`): `sekum@fdi.com`, `bendum@fdi.com`, `admin@fdi.com`

## Autentikasi & penyimpanan aman
- Password tidak disimpan plaintext: hanya hash PBKDF2-SHA256 (100k iterasi) + salt unik (`src/data/credentials.ts`), dibandingkan secara constant-time.
- Sesi di `sessionStorage` (hilang saat tab ditutup): hanya id pengguna + token acak + kedaluwarsa. Timeout 30 menit tanpa aktivitas.
- Rate limit login: 5 gagal → terkunci 5 menit.
- Route guard berbasis role (`ProtectedRoute`): `/rental-price` hanya Bendum/Admin, `/users` hanya Master Admin — termasuk jika URL diketik langsung.
- **Catatan:** ini tetap autentikasi sisi-klien (data masih dummy). Untuk produksi, verifikasi password/role wajib di backend dengan cookie `HttpOnly; Secure; SameSite`, dan hapus kotak "Akun demo".

## Dokumen
- `docs/wireframe-mobile.html` — wireframe mobile
- `docs/ACCESSIBILITY-CHECKLIST.md` — checklist aksesibilitas
- SRS — menyusul (dibuat terakhir)
