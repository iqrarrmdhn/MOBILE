# Accessibility Checklist — FDI NIDHI (target WCAG 2.2 AA)

Legenda: ✅ sudah diterapkan di kode · 🔍 perlu diuji manual sebelum rilis

| # | Kriteria | Status | Keterangan |
|---|----------|--------|------------|
| 1 | Bahasa halaman (`lang="id"`) | ✅ | `index.html` |
| 2 | Judul halaman unik per layar | ✅ | `document.title` di tiap halaman/route |
| 3 | Skip link "Lewati ke konten utama" | ✅ | Landing, Login, Dashboard layout |
| 4 | Landmark (`header`, `nav`, `main`, `aside`, `footer`) | ✅ | `nav` diberi `aria-label` |
| 5 | Struktur heading (1× H1 per halaman, berurutan) | ✅ | Login: H1 dipindah ke form |
| 6 | Fokus terlihat (`:focus-visible`, 3 px) | ✅ | `index.css` |
| 7 | Fokus dipindah ke konten saat ganti route | ✅ | `DashboardLayout` |
| 8 | Operasi penuh via keyboard | ✅ | Drawer: tombol `aria-expanded`/`aria-controls`, tutup dengan Esc |
| 9 | Label form & autocomplete | ✅ | Email/password, pencarian (`aria-label`) |
| 10 | Pesan error dibacakan (`role="alert"`, `aria-invalid`, `aria-describedby`) | ✅ | Login |
| 11 | Tombol tampilkan/sembunyikan password (`aria-pressed`) | ✅ | Login |
| 12 | Tabel: `caption`, `th scope="col"` | ✅ | Inventaris, Harga Sewa, Pengguna |
| 13 | Tombol aksi punya nama unik (`Edit {nama barang}`) | ✅ | Tabel |
| 14 | Kontras teks ≥ 4.5:1 | ✅ | Warna abu diperkuat; 🔍 verifikasi ulang dengan tool |
| 15 | Status tidak hanya bergantung warna | ✅ | Selalu ada teks status |
| 16 | Dekorasi disembunyikan dari screen reader (`aria-hidden`) | ✅ | Emoji, ikon, logo mark |
| 17 | Target sentuh ≥ 44×44 px (WCAG 2.5.8) | ✅ | Tombol, link menu, toggle |
| 18 | Reflow 320 px tanpa scroll horizontal | ✅ | Tabel jadi kartu di ≤700 px |
| 19 | Zoom teks 200% tidak memotong konten | 🔍 | Uji manual |
| 20 | `prefers-reduced-motion` dihormati | ✅ | `index.css` |
| 21 | Forced colors / High Contrast | ✅ | Border pada tombol & status |
| 22 | Uji dengan screen reader (NVDA / TalkBack / VoiceOver) | 🔍 | Alur: Login → Dashboard → Inventaris |
| 23 | Audit otomatis (Lighthouse, axe DevTools) skor ≥ 90 | 🔍 | Jalankan pada `npm run build && npm run preview` |
