export type ItemStatus = "Tersedia" | "Dipinjam" | "Rusak";

export interface InventoryItem {
  id: number;
  name: string;
  category: string;
  quantity: number;
  status: ItemStatus;
  rentalPrice: number;
  location: string;
}