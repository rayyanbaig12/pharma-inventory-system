import { buildDemoPosCatalog } from './demo-seed.mjs';
import { initialMedicines } from './module-data';

export type PosMedicine = {
  id: number;
  name: string;
  barcode: string;
  category: string;
  unit: string;
  price: number;
  stock: number;
};

export const posMedicineCatalog: PosMedicine[] = buildDemoPosCatalog(initialMedicines);
