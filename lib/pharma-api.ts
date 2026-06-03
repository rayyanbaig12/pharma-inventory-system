export type ApiList<T> = {
  data: T[];
};

export type ApiProduct = {
  id: number;
  sku: string;
  name: string;
  reorderLevel: number;
  category?: {
    name: string;
  } | null;
};

export type ApiBatch = {
  id: number;
  batchNumber: string;
  productId: number;
  expiryDate: string;
  sellingPrice: string;
  quantityOnHand: number;
  product?: ApiProduct | null;
  supplier?: {
    name: string;
  } | null;
};

export type ApiMovement = {
  id: number;
  movementType: 'RECEIVE' | 'DISPENSE' | 'ADJUSTMENT';
  quantity: number;
  reference?: string | null;
  createdAt: string;
  batch?: {
    batchNumber: string;
    product?: {
      name: string;
    } | null;
  } | null;
};

export type ApiSummary = {
  online: boolean;
  databaseOnline: boolean;
  categories: number;
  suppliers: number;
  products: number;
  batches: number;
  movements: number;
  activeModules: number;
  lowStock: number;
  expiringSoon: number;
  totalStock: number;
  recentMovements: ApiMovement[];
};

const apiBaseUrl = process.env.PHARMA_API_BASE_URL ?? 'http://localhost:4000';

async function getJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${apiBaseUrl}${path}`, {
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      return fallback;
    }

    return (await response.json()) as T;
  } catch {
    return fallback;
  }
}

export async function getApiSummary(): Promise<ApiSummary> {
  const [health, database, categories, suppliers, products, batches, movements] =
    await Promise.all([
      getJson<{ status?: string }>('/health', {}),
      getJson<{ status?: string }>('/health/database', {}),
      getJson<ApiList<unknown>>('/api/categories', { data: [] }),
      getJson<ApiList<unknown>>('/api/suppliers', { data: [] }),
      getJson<ApiList<ApiProduct>>('/api/products', { data: [] }),
      getJson<ApiList<ApiBatch>>('/api/batches', { data: [] }),
      getJson<ApiList<ApiMovement>>('/api/stock-movements', { data: [] }),
    ]);

  const stockByProduct = new Map<number, number>();
  for (const batch of batches.data) {
    stockByProduct.set(
      batch.productId,
      (stockByProduct.get(batch.productId) ?? 0) + Number(batch.quantityOnHand),
    );
  }

  const now = Date.now();
  const ninetyDays = 1000 * 60 * 60 * 24 * 90;
  const lowStock = products.data.filter((product) => {
    const quantity = stockByProduct.get(product.id) ?? 0;
    return product.reorderLevel > 0 ? quantity <= product.reorderLevel : quantity === 0;
  }).length;

  const expiringSoon = batches.data.filter((batch) => {
    const expiry = new Date(batch.expiryDate).getTime();
    return Number.isFinite(expiry) && expiry >= now && expiry <= now + ninetyDays;
  }).length;

  const totalStock = batches.data.reduce(
    (sum, batch) => sum + Number(batch.quantityOnHand || 0),
    0,
  );

  return {
    online: health.status === 'ok',
    databaseOnline: database.status === 'ok',
    categories: categories.data.length,
    suppliers: suppliers.data.length,
    products: products.data.length,
    batches: batches.data.length,
    movements: movements.data.length,
    activeModules: 7,
    lowStock,
    expiringSoon,
    totalStock,
    recentMovements: movements.data.slice(0, 5),
  };
}

export function backendUrl(path: string) {
  return `/backend-api${path}`;
}
