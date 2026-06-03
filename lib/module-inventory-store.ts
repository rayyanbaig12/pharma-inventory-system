import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { initialMedicines, type Medicine } from './module-data';

const inventoryPath = path.join(process.cwd(), 'data', 'module-inventory.json');

export async function readMedicines(): Promise<Medicine[]> {
  try {
    const raw = await readFile(inventoryPath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(normalizeMedicine) : initialMedicines;
  } catch {
    await writeMedicines(initialMedicines);
    return structuredClone(initialMedicines);
  }
}

export async function writeMedicines(medicines: Medicine[]) {
  await mkdir(path.dirname(inventoryPath), { recursive: true });
  await writeFile(inventoryPath, `${JSON.stringify(medicines.map(normalizeMedicine), null, 2)}\n`, 'utf8');
}

export async function addMedicine(payload: Record<string, unknown>) {
  const medicines = await readMedicines();
  const stock = numberValue(payload.stock, 0);
  const lowStock = numberValue(payload.lowStock, 0);
  const medicine: Medicine = {
    id: medicines.reduce((max, item) => Math.max(max, item.id), 0) + 1,
    medicineName: textValue(payload.medicineName, 'New Medicine'),
    genericName: textValue(payload.genericName, ''),
    category: textValue(payload.category, 'General'),
    unit: textValue(payload.unit, 'Tablet'),
    stock,
    lowStock,
    purchasePrice: numberValue(payload.purchasePrice, 0),
    price: numberValue(payload.price, 0),
    description: textValue(payload.description, ''),
    status: resolveStatus(stock, lowStock),
    active: payload.active !== false,
  };

  medicines.push(medicine);
  await writeMedicines(medicines);
  return medicine;
}


export async function readMedicineById(id: number) {
  const medicines = await readMedicines();
  return medicines.find((medicine) => medicine.id === id);
}

export async function updateMedicine(id: number, payload: Record<string, unknown>) {
  const medicines = await readMedicines();
  const index = medicines.findIndex((medicine) => medicine.id === id);

  if (index < 0) {
    return null;
  }

  const current = medicines[index];
  const lowStock = numberValue(payload.lowStock, current.lowStock);
  const stock = Math.max(0, Math.floor(numberValue(payload.stock, current.stock)));
  const updated: Medicine = {
    ...current,
    medicineName: textValue(payload.medicineName, current.medicineName),
    genericName: textValue(payload.genericName, current.genericName),
    category: textValue(payload.category, current.category),
    unit: textValue(payload.unit, current.unit),
    stock,
    purchasePrice: numberValue(payload.purchasePrice, current.purchasePrice ?? 0),
    price: numberValue(payload.price, current.price),
    lowStock,
    description: textValue(payload.description, current.description ?? ''),
    active: booleanValue(payload.active, current.active),
    status: resolveStatus(stock, lowStock),
  };

  medicines[index] = updated;
  await writeMedicines(medicines);
  return updated;
}

export async function deleteMedicine(id: number) {
  const medicines = await readMedicines();
  const filtered = medicines.filter((medicine) => medicine.id !== id);

  if (filtered.length === medicines.length) {
    return null;
  }

  await writeMedicines(filtered);
  return true;
}

function normalizeMedicine(value: Medicine): Medicine {
  const stock = Number(value.stock) || 0;
  const lowStock = Number(value.lowStock) || 0;
  return {
    id: Number(value.id) || 0,
    sku: typeof value.sku === 'string' && value.sku.trim() ? value.sku.trim() : undefined,
    medicineName: textValue(value.medicineName, 'New Medicine'),
    genericName: textValue(value.genericName, ''),
    category: textValue(value.category, 'General'),
    unit: textValue(value.unit, 'Tablet'),
    stock,
    lowStock,
    purchasePrice: Number(value.purchasePrice) || 0,
    price: Number(value.price) || 0,
    description: textValue(value.description, ''),
    status: value.status || (stock <= 0 ? 'Out of Stock' : stock <= lowStock ? 'Low Stock' : 'In Stock'),
    active: value.active !== false,
  };
}

function textValue(value: unknown, fallback: string) {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback;
}

function numberValue(value: unknown, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function booleanValue(value: unknown, fallback: boolean) {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    if (value === 'true' || value === 'on' || value === '1') return true;
    if (value === 'false' || value === 'off' || value === '0') return false;
  }
  return fallback;
}

function resolveStatus(stock: number, lowStock: number): Medicine['status'] {
  if (stock <= 0) return 'Out of Stock';
  if (stock <= lowStock) return 'Low Stock';
  return 'In Stock';
}
