# MobileRentalApp (Expo Go)

Aplikasi mobile React Native (Expo) untuk manajemen inventaris & penyewaan alat yang mengimplementasikan:
1. **REST API & Pemrosesan Asinkron**: `src/services/apiService.ts` (`fetch` + `async/await` + timeout & offline fallback).
2. **LBS (Location-Based Services)**: `expo-location` untuk koordinat GPS & Reverse Geocoding alamat.
3. **Sensor**: `expo-sensors` (Accelerometer) untuk deteksi sumbu X/Y/Z dan fitur *Shake-to-Refresh*.
4. **Telephony & Komunikasi**: `Linking` (`tel:` dan `sms:`) untuk menghubungi PIC unit.
5. **Notifikasi**: `expo-notifications` untuk notifikasi lokal saat pemesanan unit.
6. **App Lifecycle**: `AppState` untuk memantau transisi status `active`, `inactive`, dan `background`.

## Cara Menjalankan di Expo Go
1. Ekstrak folder `MobileRentalApp`
2. Buka terminal di dalam folder `MobileRentalApp`
3. Jalankan:
   ```bash
   npm install
   npx expo start
   ```
4. Scan QR Code menggunakan aplikasi **Expo Go** di HP.
5. Login menggunakan akun default: `admin` / `admin123`.
