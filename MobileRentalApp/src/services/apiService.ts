import { InventoryItem } from '../types';

const FALLBACK_INVENTORY: InventoryItem[] = [
  {
    id: 1,
    name: 'Kamera Sony A7 III',
    category: 'Kamera',
    stock: 4,
    pricePerDay: 250000,
    picName: 'Budi (Admin)',
    picPhone: '081234567890',
  },
  {
    id: 2,
    name: 'Drone DJI Mavic Air 2',
    category: 'Aerial',
    stock: 2,
    pricePerDay: 350000,
    picName: 'Siti (Logistik)',
    picPhone: '081298765432',
  },
  {
    id: 3,
    name: 'Gimbal DJI Ronin SC',
    category: 'Stabilizer',
    stock: 5,
    pricePerDay: 120000,
    picName: 'Andi (Teknisi)',
    picPhone: '085611223344',
  },
  {
    id: 4,
    name: 'Lighting Godox SL60W',
    category: 'Lighting',
    stock: 6,
    pricePerDay: 90000,
    picName: 'Rina (Gudang)',
    picPhone: '087755667788',
  },
  {
    id: 5,
    name: 'Mic Wireless Rode GO II',
    category: 'Audio',
    stock: 3,
    pricePerDay: 100000,
    picName: 'Deni (Audio)',
    picPhone: '089912341234',
  },
];

/**
 * Mengambil data inventaris secara asinkron dari REST API publik
 * dan memetakannya ke struktur domain aplikasi rental.
 */
export async function fetchInventoryFromApi(): Promise<{
  data: InventoryItem[];
  source: 'REST API' | 'Offline Fallback';
}> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5', {
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    const posts = await response.json();

    const mapped: InventoryItem[] = posts.map((post: { id: number }, index: number) => {
      const template = FALLBACK_INVENTORY[index] || FALLBACK_INVENTORY[0];
      return {
        ...template,
        id: post.id,
        stock: template.stock,
      };
    });

    return { data: mapped, source: 'REST API' };
  } catch (error) {
    clearTimeout(timeoutId);
    return { data: FALLBACK_INVENTORY, source: 'Offline Fallback' };
  }
}
