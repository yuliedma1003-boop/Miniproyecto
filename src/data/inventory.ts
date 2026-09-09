import type { InventoryItem } from '../types/inventory';

export let inventory: InventoryItem[] = [
  { id: 1, name: "Mouse Logitech MX Master", sku: "MOU-001", price: 420000, stock: 12, active: true },
  { id: 2, name: "Teclado Mecánico RGB", sku: "TEC-002", price: 250000, stock: 5, active: true },
  { id: 3, name: "Monitor 24 Pulgadas", sku: "MON-003", price: 800000, stock: 0, active: false }
];

let currentId = 3;

export const generateNextId = (): number => {
  currentId += 1;
  return currentId;
};