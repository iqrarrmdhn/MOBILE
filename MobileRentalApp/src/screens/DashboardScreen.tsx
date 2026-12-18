import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  AppState,
  AppStateStatus,
  SafeAreaView,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { InventoryItem, LifecycleEvent, LocationInfo } from '../types';
import { fetchInventoryFromApi } from '../services/apiService';
import {
  getCurrentLbsLocation,
  makePhoneCall,
  sendSmsMessage,
  requestNotificationPermission,
  sendBookingNotification,
} from '../services/deviceService';

interface DashboardScreenProps {
  username: string;
  onLogout: () => void;
}

export default function DashboardScreen({ username, onLogout }: DashboardScreenProps) {
  // 1. REST API & Async State
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loadingApi, setLoadingApi] = useState<boolean>(false);
  const [syncInfo, setSyncInfo] = useState<string>('Belum disinkronkan');

  // 2. LBS (GPS) State
  const [locationInfo, setLocationInfo] = useState<LocationInfo | null>(null);
  const [loadingLocation, setLoadingLocation] = useState<boolean>(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  // 3. Sensor (Accelerometer) State
  const [accel, setAccel] = useState({ x: 0, y: 0, z: 0 });
  const [shakeCount, setShakeCount] = useState<number>(0);
  const lastShakeTimestamp = useRef<number>(0);

  // 4. App Lifecycle (AppState) State
  const currentAppState = useRef<AppStateStatus>(AppState.currentState);
  const [lifecycleLogs, setLifecycleLogs] = useState<LifecycleEvent[]>([
    {
      id: 'init',
      from: 'launch',
      to: AppState.currentState,
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);

  // Fungsi pemuatan REST API secara asinkron
  const loadInventoryData = useCallback(async () => {
    setLoadingApi(true);
    setSyncInfo('Memuat data dari REST API...');
    try {
      const result = await fetchInventoryFromApi();
      setInventory(result.data);
      setSyncInfo(`${result.source} • ${new Date().toLocaleTimeString()}`);
    } catch {
      setSyncInfo('Gagal memuat katalog');
    } finally {
      setLoadingApi(false);
    }
  }, []);

  // Inisialisasi data awal & izin notifikasi
  useEffect(() => {
    loadInventoryData();
    requestNotificationPermission();
  }, [loadInventoryData]);

  // Pemantauan App Lifecycle (active / inactive / background)
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      const prevState = currentAppState.current;
      const now = new Date().toLocaleTimeString();

      setLifecycleLogs((prev) => [
        {
          id: `${Date.now()}-${Math.random()}`,
          from: prevState,
          to: nextState,
          timestamp: now,
        },
        ...prev.slice(0, 4),
      ]);

      // Auto-sync ketika pengguna kembali membuka aplikasi dari background
      if (prevState.match(/inactive|background/) && nextState === 'active') {
        loadInventoryData();
      }

      currentAppState.current = nextState;
    });

    return () => subscription.remove();
  }, [loadInventoryData]);

  // Pemantauan Sensor Accelerometer (Shake-to-Refresh)
  useEffect(() => {
    Accelerometer.setUpdateInterval(300);
    const subscription = Accelerometer.addListener((data) => {
      if (currentAppState.current !== 'active') return;
      setAccel(data);
      const magnitude = Math.sqrt(data.x * data.x + data.y * data.y + data.z * data.z);
      const now = Date.now();

      if (magnitude > 2.2 && now - lastShakeTimestamp.current > 2000) {
        lastShakeTimestamp.current = now;
        setShakeCount((prev) => prev + 1);
        loadInventoryData();
      }
    });

    return () => subscription.remove();
  }, [loadInventoryData]);

  // Handler pengambilan koordinat LBS
  const handleFetchLocation = async () => {
    setLoadingLocation(true);
    setLocationError(null);
    try {
      const loc = await getCurrentLbsLocation();
      setLocationInfo(loc);
    } catch (err: any) {
      setLocationError(err.message || 'Gagal mengambil koordinat GPS');
    } finally {
      setLoadingLocation(false);
    }
  };

  // Handler pemesanan unit + Notifikasi Lokal
  const handleBookUnit = async (item: InventoryItem) => {
    const locSummary = locationInfo
      ? `${locationInfo.address} (${locationInfo.latitude.toFixed(4)}, ${locationInfo.longitude.toFixed(4)})`
      : 'Lokasi GPS belum dikunci';

    await sendBookingNotification(item.name, locSummary);
    Alert.alert(
      'Booking Tercatat',
      `Notifikasi lokal dikirim untuk unit "${item.name}".
Titik LBS: ${locSummary}`
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Top Bar */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Halo, {username}</Text>
            <Text style={styles.headerSubtitle}>{syncInfo}</Text>
          </View>
          <TouchableOpacity style={styles.logoutBtn} onPress={onLogout} accessibilityRole="button" accessibilityLabel="Keluar">
            <Text style={styles.logoutBtnText}>Keluar</Text>
          </TouchableOpacity>
        </View>

        {/* 1. MODUL LBS (LOCATION-BASED SERVICES) */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>1. LBS (Location-Based Services / GPS)</Text>
          {locationInfo ? (
            <View style={styles.infoBox}>
              <Text style={styles.infoTextBold}>
                Koordinat: {locationInfo.latitude.toFixed(5)}, {locationInfo.longitude.toFixed(5)}
              </Text>
              <Text style={styles.infoText}>Alamat: {locationInfo.address}</Text>
              <Text style={styles.metaSmall}>Diperbarui pukul {locationInfo.timestamp}</Text>
            </View>
          ) : (
            <Text style={styles.placeholderText}>
              {locationError || 'Tekan tombol di bawah untuk mengunci lokasi serah terima unit.'}
            </Text>
          )}
          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={handleFetchLocation}
            disabled={loadingLocation}
            accessibilityRole="button"
            accessibilityLabel="Ambil Lokasi GPS Saat Ini"
          >
            <Text style={styles.secondaryBtnText}>
              {loadingLocation ? 'Membaca Satelit GPS...' : 'Ambil Lokasi GPS Saat Ini'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* 2. MODUL SENSOR (ACCELEROMETER) */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>2. Sensor Accelerometer (Shake-to-Refresh)</Text>
          <View style={styles.sensorRow}>
            <Text style={styles.sensorValue}>X: {accel.x.toFixed(2)}</Text>
            <Text style={styles.sensorValue}>Y: {accel.y.toFixed(2)}</Text>
            <Text style={styles.sensorValue}>Z: {accel.z.toFixed(2)}</Text>
          </View>
          <Text style={styles.hintText}>
            Goyangkan HP untuk memuat ulang katalog API otomatis (Shake terdeteksi: {shakeCount}x)
          </Text>
        </View>

        {/* 3. MODUL APP LIFECYCLE (APPSTATE) */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>3. App Lifecycle Monitor (AppState)</Text>
          {lifecycleLogs.map((log) => (
            <Text key={log.id} style={styles.logItem}>
              [{log.timestamp}] {log.from} ➔ {log.to}
            </Text>
          ))}
        </View>

        {/* 4. MODUL REST API, TELEPHONY & NOTIFIKASI */}
        <View style={styles.sectionHeader}>
          <Text style={styles.cardTitle}>4. Katalog REST API, Telephony & Notifikasi</Text>
          <TouchableOpacity onPress={loadInventoryData} accessibilityRole="button" accessibilityLabel="Muat ulang katalog">
            <Text style={styles.refreshText}>↻ Muat Ulang</Text>
          </TouchableOpacity>
        </View>

        {loadingApi ? (
          <ActivityIndicator size="large" color="#2563EB" style={{ marginVertical: 20 }} />
        ) : (
          <FlatList
            data={inventory}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <View style={styles.itemCard}>
                <View style={styles.itemTop}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.stockBadge}>Stok: {item.stock}</Text>
                </View>
                <Text style={styles.itemDetail}>
                  {item.category} • Rp {item.pricePerDay.toLocaleString('id-ID')}/hari
                </Text>
                <Text style={styles.picText}>
                  PIC: {item.picName} ({item.picPhone})
                </Text>

                <View style={styles.actionRow}>
                  <TouchableOpacity
                    style={[styles.actionBtn, styles.btnCall]}
                    onPress={() => makePhoneCall(item.picPhone)}
                    accessibilityRole="button"
                    accessibilityLabel={`Telepon ${item.picName}`}
                  >
                    <Text style={styles.actionBtnText}>Telepon</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.actionBtn, styles.btnSms]}
                    onPress={() => sendSmsMessage(item.picPhone, item.name)}
                    accessibilityRole="button"
                    accessibilityLabel={`Kirim SMS ke ${item.picName}`}
                  >
                    <Text style={styles.actionBtnText}>Kirim SMS</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.actionBtn, styles.btnBook]}
                    onPress={() => handleBookUnit(item)}
                    accessibilityRole="button"
                    accessibilityLabel={`Booking ${item.name} dan kirim notifikasi`}
                  >
                    <Text style={styles.actionBtnText}>Sewa + Notif</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  scrollContent: { padding: 16, paddingBottom: 36 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#0F172A' },
  headerSubtitle: { fontSize: 12, color: '#64748B', marginTop: 2 },
  logoutBtn: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 6,
  },
  logoutBtnText: { color: '#FFFFFF', fontWeight: '600', fontSize: 12 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardTitle: { fontSize: 14, fontWeight: 'bold', color: '#1E293B', marginBottom: 8 },
  infoBox: { backgroundColor: '#F8FAFC', padding: 10, borderRadius: 6, marginBottom: 10 },
  infoTextBold: { fontSize: 13, fontWeight: '700', color: '#0F172A' },
  infoText: { fontSize: 13, color: '#334155', marginTop: 2 },
  metaSmall: { fontSize: 11, color: '#64748B', marginTop: 4 },
  placeholderText: { fontSize: 13, color: '#64748B', marginBottom: 10 },
  secondaryBtn: {
    backgroundColor: '#E0F2FE',
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  secondaryBtnText: { color: '#0369A1', fontWeight: '600', fontSize: 13 },
  sensorRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  sensorValue: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
  },
  hintText: { fontSize: 12, color: '#0284C7', fontStyle: 'italic' },
  logItem: {
    fontSize: 12,
    color: '#475569',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    marginBottom: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 8,
  },
  refreshText: { color: '#2563EB', fontWeight: '600', fontSize: 13 },
  itemCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  itemTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemName: { fontSize: 15, fontWeight: 'bold', color: '#0F172A' },
  stockBadge: { fontSize: 12, fontWeight: '700', color: '#059669' },
  itemDetail: { fontSize: 13, color: '#475569', marginTop: 3 },
  picText: { fontSize: 12, color: '#64748B', marginTop: 2, marginBottom: 10 },
  actionRow: { flexDirection: 'row', gap: 8 },
  actionBtn: { flex: 1, paddingVertical: 9, borderRadius: 6, alignItems: 'center' },
  btnCall: { backgroundColor: '#10B981' },
  btnSms: { backgroundColor: '#3B82F6' },
  btnBook: { backgroundColor: '#F59E0B' },
  actionBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 12 },
});
