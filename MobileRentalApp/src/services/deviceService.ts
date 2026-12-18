import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import { Linking, Platform, Alert } from 'react-native';
import { LocationInfo } from '../types';

// Konfigurasi tampilan notifikasi saat aplikasi sedang terbuka (Foreground)
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

/**
 * LBS: Mengambil koordinat GPS terkini & melakukan Reverse Geocoding alamat
 */
export async function getCurrentLbsLocation(): Promise<LocationInfo> {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') {
    throw new Error('Izin akses lokasi GPS ditolak oleh pengguna.');
  }

  const position = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });

  const { latitude, longitude } = position.coords;
  let formattedAddress = 'Alamat jalan tidak ditemukan';

  try {
    const placemarks = await Location.reverseGeocodeAsync({ latitude, longitude });
    if (placemarks && placemarks.length > 0) {
      const p = placemarks[0];
      const parts = [p.street, p.district, p.subregion || p.city, p.region].filter(Boolean);
      if (parts.length > 0) {
        formattedAddress = parts.join(', ');
      }
    }
  } catch {
    // Abaikan error reverse geocoding jika offline
  }

  return {
    latitude,
    longitude,
    address: formattedAddress,
    timestamp: new Date().toLocaleTimeString(),
  };
}

/**
 * TELEPHONY: Membuka dialer panggilan telepon
 */
export function makePhoneCall(phoneNumber: string): void {
  const url = `tel:${phoneNumber}`;
  Linking.openURL(url).catch(() => {
    Alert.alert('Gagal Menelepon', 'Perangkat tidak mendukung fitur panggilan telepon.');
  });
}

/**
 * KOMUNIKASI: Membuka aplikasi SMS dengan template pesan otomatis
 */
export function sendSmsMessage(phoneNumber: string, itemName: string): void {
  const text = encodeURIComponent(
    `Halo, saya ingin konfirmasi ketersediaan & jadwal pengambilan unit sewa: ${itemName}.`
  );
  const separator = Platform.OS === 'ios' ? '&' : '?';
  const url = `sms:${phoneNumber}${separator}body=${text}`;

  Linking.openURL(url).catch(() => {
    Alert.alert('Gagal Membuka SMS', 'Aplikasi pesan tidak tersedia di perangkat ini.');
  });
}

/**
 * NOTIFIKASI: Meminta izin notifikasi
 */
export async function requestNotificationPermission(): Promise<boolean> {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  if (existingStatus === 'granted') return true;

  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

/**
 * NOTIFIKASI: Mengirim notifikasi lokal transaksi rental
 */
export async function sendBookingNotification(
  itemName: string,
  locationSummary: string
): Promise<void> {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Konfirmasi Booking Rental',
      body: `Unit "${itemName}" berhasil dipesan. Titik serah terima: ${locationSummary}`,
      sound: true,
    },
    trigger: null,
  });
}
