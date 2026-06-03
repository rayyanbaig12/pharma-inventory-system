import type { ComponentType } from 'react';
import {
  FileScan,
  ListOrdered,
  PackageSearch,
  RotateCcw,
  ScanSearch,
  Truck,
} from 'lucide-react';

export type PurchasePaymentMethod = 'Cash' | 'Credit' | 'Bank Transfer' | 'Card' | 'Mobile Wallet';

export type PurchaseOrderStatus = 'Pending' | 'Partial' | 'Received' | 'Cancelled';

export type PurchaseReturnReason = 'Damaged' | 'Expired' | 'Wrong Item' | 'Short Supply' | 'Overstock' | 'Price Issue';

export type PurchaseTone = 'purple' | 'green' | 'blue' | 'orange' | 'red' | 'sky';

export type PurchaseSupplierStatus = 'Active' | 'Inactive';

export type PurchaseSupplier = {
  id: number;
  name: string;
  phone: string;
  email: string;
  city: string;
  contactPerson: string;
  status: PurchaseSupplierStatus;
  balance: number;
  lastOrderDate: string;
  notes: string;
};

export type PurchaseLineItem = {
  id: string;
  itemCode: string;
  medicine: string;
  pack: string;
  qty: number;
  bonusQty: number;
  purchasePrice: number;
  discount: number;
  discountPercent: number;
  gstPercent: number;
  fTaxPercent: number;
  nonAtlPercent: number;
  advTaxPercent: number;
  atlStatus: 'ATL' | 'Non-ATL';
  remarks: string;
  tpValue: number;
  mrpValue: number;
  prodDiscountAmount: number;
  salesTaxAmount: number;
  aiTaxAmount: number;
  receiveQty?: number;
  batchNo?: string;
  mfgDate?: string;
  expiryDate?: string;
};

export type PurchaseLineSummary = {
  baseAmount: number;
  discountAmount: number;
  taxAmount: number;
  netAmount: number;
  totalQty: number;
  effectiveCostPerUnit: number;
};

export type PurchaseOrder = {
  id: string;
  orderNo: string;
  supplierId: number;
  supplierName: string;
  invoiceReference: string;
  shipmentDate: string;
  orderDate: string;
  expectedDate: string;
  paymentMethod: PurchasePaymentMethod;
  status: PurchaseOrderStatus;
  notes: string;
  source: 'Manual' | 'OCR';
  items: PurchaseLineItem[];
  subtotal: number;
  discountTotal: number;
  total: number;
  createdAt: string;
  updatedAt: string;
  receivedAt?: string;
  cancelledAt?: string;
};

export type PurchaseReturnLine = {
  id: string;
  medicine: string;
  receivedQty: number;
  returnQty: number;
  reason: PurchaseReturnReason;
};

export type PurchaseReturn = {
  id: string;
  orderId: string;
  orderNo: string;
  returnDate: string;
  status: 'Submitted' | 'Approved' | 'Rejected';
  notes: string;
  items: PurchaseReturnLine[];
  totalReturned: number;
};

export type PurchaseExpense = {
  id: string;
  type: string;
  amount: number;
  date: string;
  notes: string;
};

export type PurchaseDraft = {
  editingOrderId: string | null;
  supplierId: number | null;
  supplierName: string;
  invoiceReference: string;
  shipmentDate: string;
  orderDate: string;
  expectedDate: string;
  paymentMethod: PurchasePaymentMethod;
  notes: string;
  items: PurchaseLineItem[];
  source: 'Manual' | 'OCR';
  ocrText: string;
  ocrFileName: string;
  ocrConfidence: number;
};

export type PurchaseQuickAction = {
  title: string;
  description: string;
  href: string;
  tone: PurchaseTone;
  icon: ComponentType<{ className?: string }>;
};

export const purchasePaymentMethods: PurchasePaymentMethod[] = [
  'Cash',
  'Credit',
  'Bank Transfer',
  'Card',
  'Mobile Wallet',
];

export const purchaseExpenseTypes = [
  'Freight',
  'Transport',
  'Packaging',
  'Clearing',
  'Loading / Unloading',
  'Repair',
  'Miscellaneous',
];

export const purchaseReturnReasons: PurchaseReturnReason[] = [
  'Damaged',
  'Expired',
  'Wrong Item',
  'Short Supply',
  'Overstock',
  'Price Issue',
];

export const purchaseQuickActions: PurchaseQuickAction[] = [
  {
    title: 'New Purchase Order',
    description: 'Create a new manual purchase order.',
    href: '/modules/purchases/new',
    tone: 'purple',
    icon: ScanSearch,
  },
  {
    title: 'Purchase Order List',
    description: 'Search, filter and manage purchase orders.',
    href: '/modules/purchases/list',
    tone: 'blue',
    icon: ListOrdered,
  },
  {
    title: 'OCR Auto Fill',
    description: 'Upload a bill image and fill the form automatically.',
    href: '/modules/purchases/ocr',
    tone: 'orange',
    icon: FileScan,
  },
  {
    title: 'Receive Purchase',
    description: 'Receive stock against an order.',
    href: '/modules/purchases/receive',
    tone: 'green',
    icon: Truck,
  },
  {
    title: 'Suppliers',
    description: 'Manage supplier records and balances.',
    href: '/modules/purchases/suppliers',
    tone: 'sky',
    icon: PackageSearch,
  },
  {
    title: 'Purchase Returns',
    description: 'Send damaged or expired items back.',
    href: '/modules/purchases/returns',
    tone: 'red',
    icon: RotateCcw,
  },
];

const basePurchaseSuppliers: PurchaseSupplier[] = [
  {
    id: 1,
    name: 'Global Mart Suppliers',
    phone: '0300-1111111',
    email: 'globalmart@suppliers.local',
    city: 'Karachi',
    contactPerson: 'Global Mart Desk',
    status: 'Active',
    balance: 0,
    lastOrderDate: todayIso(),
    notes: 'Restored default supplier.',
  },
  {
    id: 2,
    name: 'MediPlus',
    phone: '0300-2222222',
    email: 'mediplus@suppliers.local',
    city: 'Karachi',
    contactPerson: 'MediPlus Sales',
    status: 'Active',
    balance: 0,
    lastOrderDate: todayIso(),
    notes: 'Restored default supplier.',
  },
  {
    id: 3,
    name: 'HealthCare',
    phone: '0300-3333333',
    email: 'healthcare@suppliers.local',
    city: 'Karachi',
    contactPerson: 'HealthCare Desk',
    status: 'Active',
    balance: 0,
    lastOrderDate: todayIso(),
    notes: 'Restored default supplier.',
  },
  {
    id: 4,
    name: 'City Pharma',
    phone: '0300-4444444',
    email: 'citypharma@suppliers.local',
    city: 'Karachi',
    contactPerson: 'City Pharma Sales',
    status: 'Active',
    balance: 0,
    lastOrderDate: todayIso(),
    notes: 'Restored default supplier.',
  },
  {
    id: 5,
    name: 'Pak Distribution Co.',
    phone: '0301-5550201',
    email: 'pakdistribution@suppliers.local',
    city: 'Lahore',
    contactPerson: 'Rizwan Malik',
    status: 'Active',
    balance: 0,
    lastOrderDate: todayIso(),
    notes: 'Regional medicine distributor.',
  },
  {
    id: 6,
    name: 'Noor Enterprises',
    phone: '0302-5550202',
    email: 'noorenterprises@suppliers.local',
    city: 'Karachi',
    contactPerson: 'Noor Ahmed',
    status: 'Active',
    balance: 0,
    lastOrderDate: todayIso(),
    notes: 'General pharmacy supplies.',
  },
  {
    id: 7,
    name: 'Star Supplies',
    phone: '0303-5550203',
    email: 'starsupplies@suppliers.local',
    city: 'Rawalpindi',
    contactPerson: 'Bilal Raza',
    status: 'Active',
    balance: 0,
    lastOrderDate: todayIso(),
    notes: 'OTC and wellness items.',
  },
  {
    id: 8,
    name: 'Al-Hamd Traders',
    phone: '0304-5550204',
    email: 'alhamdtraders@suppliers.local',
    city: 'Faisalabad',
    contactPerson: 'Hassan Iqbal',
    status: 'Active',
    balance: 0,
    lastOrderDate: todayIso(),
    notes: 'Bulk purchase supplier.',
  },
  {
    id: 9,
    name: 'Prime Medix',
    phone: '0305-5550205',
    email: 'primemedix@suppliers.local',
    city: 'Islamabad',
    contactPerson: 'Ayesha Farooq',
    status: 'Active',
    balance: 0,
    lastOrderDate: todayIso(),
    notes: 'Prescription medicine distributor.',
  },
  {
    id: 10,
    name: 'CareLine Pharma',
    phone: '0306-5550206',
    email: 'carelinepharma@suppliers.local',
    city: 'Multan',
    contactPerson: 'Tahir Abbas',
    status: 'Active',
    balance: 0,
    lastOrderDate: todayIso(),
    notes: 'Monthly restock supplier.',
  },
  {
    id: 11,
    name: 'Shifa Medical Traders',
    phone: '0307-5550207',
    email: 'shifamedical@suppliers.local',
    city: 'Peshawar',
    contactPerson: 'Mariam Khan',
    status: 'Active',
    balance: 0,
    lastOrderDate: todayIso(),
    notes: 'Medical and surgical items.',
  },
  {
    id: 12,
    name: 'Green Cross Wholesale',
    phone: '0308-5550208',
    email: 'greencross@suppliers.local',
    city: 'Hyderabad',
    contactPerson: 'Usman Tariq',
    status: 'Active',
    balance: 0,
    lastOrderDate: todayIso(),
    notes: 'Wholesale pharmacy products.',
  },
  {
    id: 13,
    name: 'Nexus Health Supplies',
    phone: '0309-5550209',
    email: 'nexushealth@suppliers.local',
    city: 'Quetta',
    contactPerson: 'Sana Qureshi',
    status: 'Inactive',
    balance: 0,
    lastOrderDate: todayIso(),
    notes: 'Backup supplier for urgent orders.',
  },
  {
    id: 14,
    name: 'MedStar Agencies',
    phone: '0310-5550210',
    email: 'medstaragencies@suppliers.local',
    city: 'Sialkot',
    contactPerson: 'Kamran Javed',
    status: 'Active',
    balance: 0,
    lastOrderDate: todayIso(),
    notes: 'Agency stock and special orders.',
  },
];

function ensureSupplierCount(suppliers: PurchaseSupplier[], targetCount: number): PurchaseSupplier[] {
  if (suppliers.length >= targetCount) {
    return suppliers.slice(0, targetCount);
  }

  const names = [
    'Unity Pharma Wholesale',
    'Apex Medical Distribution',
    'Crescent Drug House',
    'Sehat Care Traders',
    'Blue Ribbon Pharma',
    'Metro Health Supplies',
    'Capital Medicine Co.',
    'LifeLine Distributors',
  ];
  const cities = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Hyderabad'];
  const generated = [...suppliers];

  for (let index = 1; generated.length < targetCount; index += 1) {
    const id = generated.reduce((max, supplier) => Math.max(max, supplier.id), 0) + 1;
    const name = names[(index - 1) % names.length];
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '');

    generated.push({
      id,
      name,
      phone: `031${index % 10}-555${String(210 + index).padStart(4, '0')}`,
      email: `${slug}@suppliers.local`,
      city: cities[(index - 1) % cities.length],
      contactPerson: `${name.split(' ')[0]} Desk`,
      status: index % 7 === 0 ? 'Inactive' : 'Active',
      balance: 0,
      lastOrderDate: todayIso(),
      notes: 'Generated demo supplier.',
    });
  }

  return generated;
}

export const seedPurchaseSuppliers: PurchaseSupplier[] = ensureSupplierCount(basePurchaseSuppliers, 20);

export const seedPurchaseOrders: PurchaseOrder[] = [];

export const seedPurchaseReturns: PurchaseReturn[] = [];

export const seedPurchaseExpenses: PurchaseExpense[] = [];

export function purchaseOrderIdFor(orderNo: string) {
  return `purchase-${orderNo.replace(/[^0-9]+/g, '') || orderNo.toLowerCase()}`;
}

export function purchaseOrderNumber(sequence: number) {
  return `PO-${String(sequence).padStart(5, '0')}`;
}

export function formatPurchaseCurrency(value: number) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatPurchaseCurrencyLabel(value: number) {
  return `PKR ${formatPurchaseCurrency(value)}`;
}

export function formatPurchaseDate(value: string) {
  return formatDate(value, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatPurchaseDateTime(value: string) {
  return formatDate(value, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function calculateLineTotal(item: PurchaseLineItem) {
  return summarizePurchaseLineItem(item).netAmount;
}

export function calculateOrderTotals(items: PurchaseLineItem[]) {
  const summaries = items.map((item) => summarizePurchaseLineItem(item));
  const subtotal = roundMoney(summaries.reduce((sum, summary) => sum + summary.baseAmount, 0));
  const discountTotal = roundMoney(summaries.reduce((sum, summary) => sum + summary.discountAmount, 0));
  const total = roundMoney(summaries.reduce((sum, summary) => sum + summary.netAmount, 0));
  return { subtotal, discountTotal, total };
}

export function summarizePurchaseLineItem(item: PurchaseLineItem): PurchaseLineSummary {
  const qty = Math.max(0, Math.floor(Number(item.qty) || 0));
  const bonusQty = Math.max(0, Math.floor(Number(item.bonusQty) || 0));
  const purchasePrice = roundMoney(Number(item.purchasePrice) || 0);
  const baseAmount = roundMoney(Math.max(0, qty * purchasePrice));
  const discountAmount = roundMoney(Math.max(0, Number(item.discount) || 0) + Math.max(0, Number(item.prodDiscountAmount) || 0));
  const taxAmount = roundMoney(Math.max(0, Number(item.salesTaxAmount) || 0) + Math.max(0, Number(item.aiTaxAmount) || 0));
  const netAmount = roundMoney(Math.max(0, baseAmount - discountAmount + taxAmount));
  const totalQty = qty + bonusQty;
  const effectiveCostPerUnit = totalQty > 0 ? roundMoney(netAmount / totalQty) : 0;

  return {
    baseAmount,
    discountAmount,
    taxAmount,
    netAmount,
    totalQty,
    effectiveCostPerUnit,
  };
}

export function createDraftLineItem(id: string, patch: Partial<PurchaseLineItem> = {}): PurchaseLineItem {
  const qty = Math.max(0, Math.floor(Number(patch.qty) || 0));
  const bonusQty = Math.max(0, Math.floor(Number(patch.bonusQty) || 0));
  const purchasePrice = roundMoney(Number(patch.purchasePrice) || 0);
  const discount = roundMoney(Math.max(0, Number(patch.discount) || 0));
  const prodDiscountAmount = roundMoney(Math.max(0, Number(patch.prodDiscountAmount) || 0));
  const salesTaxAmount = roundMoney(Math.max(0, Number(patch.salesTaxAmount) || 0));
  const aiTaxAmount = roundMoney(Math.max(0, Number(patch.aiTaxAmount) || 0));
  return {
    id,
    itemCode: patch.itemCode ?? '',
    medicine: patch.medicine ?? '',
    pack: patch.pack ?? '',
    qty,
    bonusQty,
    purchasePrice,
    discount,
    discountPercent: Math.max(0, Number(patch.discountPercent) || 0),
    gstPercent: Math.max(0, Number(patch.gstPercent) || 0),
    fTaxPercent: Math.max(0, Number(patch.fTaxPercent) || 0),
    nonAtlPercent: Math.max(0, Number(patch.nonAtlPercent) || 0),
    advTaxPercent: Math.max(0, Number(patch.advTaxPercent) || 0),
    atlStatus: patch.atlStatus === 'Non-ATL' ? 'Non-ATL' : 'ATL',
    remarks: patch.remarks ?? '',
    tpValue: roundMoney(Number(patch.tpValue) || 0),
    mrpValue: roundMoney(Number(patch.mrpValue) || 0),
    prodDiscountAmount,
    salesTaxAmount,
    aiTaxAmount,
    receiveQty: patch.receiveQty === undefined ? undefined : Math.max(0, Math.floor(Number(patch.receiveQty) || 0)),
    batchNo: patch.batchNo ? patch.batchNo : undefined,
    mfgDate: patch.mfgDate ? patch.mfgDate : undefined,
    expiryDate: patch.expiryDate ? patch.expiryDate : undefined,
  };
}

export function createBlankPurchaseDraft(): PurchaseDraft {
  const orderDate = todayIso();
  return {
    editingOrderId: null,
    supplierId: null,
    supplierName: '',
    invoiceReference: '',
    shipmentDate: orderDate,
    orderDate,
    expectedDate: addDaysIso(orderDate, 7),
    paymentMethod: 'Credit',
    notes: '',
    items: [createDraftLineItem('draft-1')],
    source: 'Manual',
    ocrText: '',
    ocrFileName: '',
    ocrConfidence: 0,
  };
}

export function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export function addDaysIso(value: string, days: number) {
  const date = parsePurchaseDate(value) ?? new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

export function shiftDaysIso(value: string, days: number) {
  return addDaysIso(value, days);
}

export function roundMoney(value: number) {
  return Math.round((Number(value) || 0) * 100) / 100;
}

export function formatDate(
  value: string,
  options: Intl.DateTimeFormatOptions,
) {
  const date = parsePurchaseDate(value);
  if (!date) {
    return value || '-';
  }
  return new Intl.DateTimeFormat('en-GB', options).format(date);
}

function parsePurchaseDate(value: string) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) {
    return null;
  }

  const direct = new Date(trimmed);
  if (!Number.isNaN(direct.getTime())) {
    return direct;
  }

  const dateOnly = new Date(`${trimmed}T00:00:00`);
  if (!Number.isNaN(dateOnly.getTime())) {
    return dateOnly;
  }

  const slashMatch = trimmed.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})$/);
  if (slashMatch) {
    const day = Number(slashMatch[1]);
    const month = Number(slashMatch[2]) - 1;
    const year = normalizeYear(Number(slashMatch[3]));
    const parsed = new Date(year, month, day);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }

  const textMatch = trimmed.match(/^(\d{1,2})\s+([A-Za-z]{3,9})\s+(\d{2,4})$/);
  if (textMatch) {
    const day = Number(textMatch[1]);
    const month = monthIndexFor(textMatch[2]);
    const year = normalizeYear(Number(textMatch[3]));
    if (month >= 0) {
      const parsed = new Date(year, month, day);
      return Number.isNaN(parsed.getTime()) ? null : parsed;
    }
  }

  return null;
}

function normalizeYear(year: number) {
  if (year < 100) {
    return 2000 + year;
  }

  return year;
}

function monthIndexFor(value: string) {
  const month = value.toLowerCase().slice(0, 3);
  const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  return months.indexOf(month);
}

function lineItem(
  id: string,
  medicine: string,
  pack: string,
  qty: number,
  purchasePrice: number,
  discount: number,
  receiveQty?: number,
  batchNo?: string,
  expiryDate?: string,
): PurchaseLineItem {
  return createDraftLineItem(id, {
    medicine,
    pack,
    qty,
    purchasePrice,
    discount,
    receiveQty,
    batchNo,
    expiryDate,
  });
}

function makeOrder(
  order: Omit<PurchaseOrder, 'subtotal' | 'discountTotal' | 'total' | 'createdAt' | 'updatedAt' | 'invoiceReference' | 'shipmentDate'> & {
    invoiceReference?: string;
    shipmentDate?: string;
    createdAt?: string;
    updatedAt?: string;
  },
): PurchaseOrder {
  const totals = calculateOrderTotals(order.items);
  const createdAt = order.createdAt ?? `${order.orderDate}T10:30:00`;
  const updatedAt = order.updatedAt ?? createdAt;
  const invoiceReference = order.invoiceReference ?? `INV-${order.orderDate.slice(0, 4)}-${order.orderNo.replace(/[^0-9]/g, '') || order.orderNo}`;
  const shipmentDate = order.shipmentDate ?? order.orderDate;

  return {
    ...order,
    invoiceReference,
    shipmentDate,
    subtotal: totals.subtotal,
    discountTotal: totals.discountTotal,
    total: totals.total,
    createdAt,
    updatedAt,
  };
}
