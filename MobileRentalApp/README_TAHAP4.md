# Tahap 4 — Testing dan Profiling (Mobile Rental System)

Dokumen ini berisi rencana uji, catatan perbaikan, pengujian API/UI/asinkron, profiling, serta pemeriksaan keamanan dan aksesibilitas untuk aplikasi Mobile Rental System.

> **Catatan kejujuran pengujian:** pengujian interaksi pada perangkat Android/iOS belum dijalankan oleh penyusun paket ini. Status uji manual ditandai *Belum diuji*; angka profiling perangkat (CPU, RAM, baterai, ANR) tidak dibuat-buat. Bagian ini menyediakan prosedur pengujian dan catatan profil awal yang dapat diisi setelah pengujian perangkat.

## 1. Test case dan prosedur

| ID | Area | Langkah | Hasil yang diharapkan | Status |
|---|---|---|---|---|
| TC-01 | UI/Login | Username `admin`, password `admin123`, lalu Masuk | Dashboard tampil | Belum diuji |
| TC-02 | UI/Login | Password salah lalu Masuk | Alert Login Gagal | Belum diuji |
| TC-03 | REST API | Buka dashboard saat online | Katalog dimuat dari REST API dan sumber tercatat | Belum diuji |
| TC-04 | REST API | Tekan Muat Ulang | Katalog memuat ulang | Belum diuji |
| TC-05 | Fallback | Putuskan koneksi, lalu muat katalog | Data fallback tampil | Belum diuji |
| TC-06 | Async/Timeout | API lambat/tidak terjangkau | Loading berhenti dan fallback digunakan | Belum diuji |
| TC-07 | LBS/GPS | Berikan izin, tekan Ambil Lokasi | Koordinat tampil; alamat bisa tampil atau fallback alamat | Belum diuji |
| TC-08 | LBS/GPS | Tolak izin lokasi | Pesan izin ditolak tampil dan loading selesai | Belum diuji |
| TC-09 | Sensor | Goyangkan perangkat | Hitungan shake bertambah dan katalog di-refresh | Belum diuji |
| TC-10 | Lifecycle | Pindah aplikasi ke background lalu kembali | Log status tercatat dan sync saat kembali | Belum diuji |
| TC-11 | Telephony | Tekan Telepon | Dialer dibuka (tidak melakukan panggilan otomatis) | Belum diuji |
| TC-12 | SMS | Tekan Kirim SMS | Aplikasi SMS dibuka dengan template | Belum diuji |
| TC-13 | Notifikasi | Beri izin, tekan Sewa + Notif | Notifikasi booking lokal dijadwalkan | Belum diuji |
| TC-14 | Notifikasi | Tolak izin notifikasi lalu tekan booking | App tetap memberi respons; cek perilaku OS | Belum diuji |

## 2. Bug/perbaikan tercatat

| ID | Temuan / risiko | Perbaikan pada paket | Status |
|---|---|---|---|
| B-01 | Login menampilkan kredensial demo pada field sejak awal | Field login dikosongkan; kredensial demo hanya disampaikan sebagai petunjuk | Diperbaiki |
| B-02 | Pengguna dengan teknologi bantu belum mendapat label input/tombol eksplisit | Ditambahkan accessibility label/hint untuk kontrol utama | Diperbaiki |
| B-03 | Pengambilan API dan GPS berpotensi meninggalkan indikator loading jika terjadi exception | Ditambahkan penanganan error dan finally untuk state loading | Diperbaiki |
| B-04 | Sensor berjalan saat app tidak aktif dan konsumsi daya berpotensi meningkat | Sensor listener dikelola berdasarkan status foreground dan cleanup | Diperbaiki |
| B-05 | Kredensial login demo hardcoded dan bukan autentikasi server | Dicatat sebagai risiko untuk demo; jangan gunakan credential ini untuk produksi | Risiko diketahui, belum diubah karena scope tugas |

## 3. API/UI/async testing

- API sumber: `https://jsonplaceholder.typicode.com/posts?_limit=5`.
- Pemetaan hasil posts ke item katalog menggunakan template inventaris lokal.
- Timeout fetch: 8 detik, diikuti fallback lokal.
- Refresh: tombol manual dan shake-to-refresh, serta saat app kembali aktif.
- UI: login valid/invalid, loading katalog, state lokasi, pesan fallback, lifecycle log, tombol Telepon/SMS/booking.
- Pengujian manual yang perlu dilakukan: TC-01 sampai TC-14 di atas pada perangkat/Expo Go.

## 4. Profiling report (profil awal, bukan pengukuran perangkat)

| Aspek | Pemeriksaan / cara mengukur | Hasil aktual |
|---|---|---|
| Respons UI | Amati loading katalog, GPS, dan respons tombol | Belum diukur pada perangkat |
| CPU | Android Studio Profiler > CPU, rekam saat idle dan refresh | Belum diukur |
| Memory | Android Studio Profiler > Memory, amati heap saat refresh berulang | Belum diukur |
| Battery | Profiler/Android Battery usage, sensor aktif dan idle dibandingkan | Belum diukur |
| ANR | Jalankan skenario refresh/GPS/notifikasi berulang; periksa logcat dan respons UI | Belum diperiksa |
| Async | Timeout fetch 8 detik dan fallback; state loading ditutup via finally | Implementasi ditinjau; perangkat belum diuji |
| Cleanup | Sensor/AppState listener dilepas pada cleanup | Implementasi ditinjau; perangkat belum diuji |

### Prosedur pengukuran perangkat
1. Jalankan app pada perangkat Android, sebaiknya build development/release (bukan hanya emulator).
2. Android Studio > View > Tool Windows > Profiler; pilih proses app.
3. Rekam CPU dan Memory saat idle, refresh katalog berulang, GPS, dan sensor.
4. Uji background/foreground, cek sensor berhenti ketika app background, serta cek logcat untuk crash/ANR.
5. Isi hasil dan angka pengukuran nyata di tabel; jangan menganggap angka yang belum direkam sebagai hasil.

## 5. Validasi keamanan dan aksesibilitas

### Pemeriksaan keamanan
- Login demo bersifat lokal, hardcoded dan tidak aman untuk penggunaan produksi.
- API demo publik tidak membawa data pengguna sensitif.
- GPS hanya meminta izin foreground saat pengguna menekan tombol; jika izin ditolak, error ditampilkan.
- Telepon dan SMS menggunakan `Linking` untuk membuka aplikasi tujuan, bukan menjalankan panggilan/pesan secara diam-diam.
- Notifikasi lokal memerlukan izin OS; status izin harus diuji di perangkat.
- Tidak ada data password atau token autentikasi yang disimpan oleh aplikasi.

### Pemeriksaan aksesibilitas
- Label/hint aksesibilitas ditambahkan ke field login dan kontrol utama.
- Input password menggunakan `secureTextEntry`.
- Tombol dan input menggunakan kontrol native React Native.
- Pemeriksaan manual yang masih diperlukan: TalkBack, ukuran font besar, kontras, urutan fokus, dan ukuran target sentuh pada perangkat.

## Ringkasan
Perbaikan kode dan dokumen uji/profil awal disertakan. Uji langsung dan angka profiling perangkat belum dilakukan sehingga checklist tersebut perlu dilengkapi dengan bukti dari perangkat sebelum dinyatakan lulus.
