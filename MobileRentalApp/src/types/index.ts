export interface InventoryItem {
  id: number;
  name: string;
  category: string;
  stock: number;
  pricePerDay: number;
  picName: string;
  picPhone: string;
}

export interface LocationInfo {
  latitude: number;
  longitude: number;
  address: string;
  timestamp: string;
}

export interface LifecycleEvent {
  id: string;
  from: string;
  to: string;
  timestamp: string;
}
