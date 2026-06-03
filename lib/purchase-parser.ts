import { createDraftLineItem, roundMoney, summarizePurchaseLineItem, type PurchaseLineItem, type PurchasePaymentMethod, type PurchaseReturnReason } from './purchase-data';

export type ParsedPurchaseOcr = {
  rawText: string;
  supplierName: string;
  orderNo: string;
  invoiceReference: string;
  orderDate: string;
  shipmentDate: string;
  expectedDate: string;
  paymentMethod: PurchasePaymentMethod;
  notes: string;
  items: PurchaseLineItem[];
  confidence: number;
  warnings: string[];
};

const paymentMethods: PurchasePaymentMethod[] = [
  'Cash',
  'Credit',
  'Bank Transfer',
  'Card',
  'Mobile Wallet',
];

const returnReasons: PurchaseReturnReason[] = [
  'Damaged',
  'Expired',
  'Wrong Item',
  'Short Supply',
  'Overstock',
  'Price Issue',
];

export function parsePurchaseOcrText(rawText: string): ParsedPurchaseOcr {
  const text = normalizeText(rawText);
  const lines = text.split('\n').map((line) => line.trim()).filter(Boolean);
  const warnings: string[] = [];

  const supplierName =
    extractLabelValue(lines, /(supplier(?: name)?|vendor|from)\s*[:\-]\s*(.+)/i) ??
    inferSupplierName(lines) ??
    '';
  const orderNo =
    extractLabelValue(lines, /(order\s*(?:no\.?|number)|po\s*(?:no\.?|number)?|purchase\s*(?:order)?\s*(?:no\.?|number)?)\s*[:#\-]?\s*([a-z0-9-]+)/i) ??
    inferOrderNumber(text) ??
    '';
  const invoiceReference =
    extractLabelValue(lines, /(invoice\s*(?:ref(?:erence)?|no\.?|number)|bill\s*(?:no\.?|number)|invoice)\s*[:#\-]?\s*([a-z0-9-]+)/i) ??
    inferInvoiceNumber(text) ??
    orderNo;
  const orderDate =
    extractDateValue(lines, ['order date', 'invoice date', 'bill date']) ??
    inferDateFromText(text)[0] ??
    '';
  const shipmentDate =
    extractDateValue(lines, ['shipment date', 'ship date', 'dispatch date', 'delivery date', 'receive date', 'eta']) ??
    inferDateFromText(text)[1] ??
    orderDate ??
    '';
  const expectedDate =
    extractDateValue(lines, ['expected date', 'delivery date', 'receive date', 'eta']) ??
    inferDateFromText(text)[1] ??
    '';
  const paymentMethod = extractPaymentMethod(lines, text);
  const notes = extractNotes(lines);

  const items = extractItems(lines);
  if (!items.length) {
    warnings.push('No medicine lines were detected.');
  }
  if (!supplierName) {
    warnings.push('Supplier name was not detected.');
  }
  if (!orderNo) {
    warnings.push('Order number was not detected.');
  }
  if (!invoiceReference) {
    warnings.push('Invoice reference was not detected.');
  }
  if (!shipmentDate) {
    warnings.push('Shipment date was not detected.');
  }

  const confidence = buildConfidence({
    supplierName,
    orderNo,
    invoiceReference,
    orderDate,
    shipmentDate,
    expectedDate,
    paymentMethod,
    notes,
    items,
  });

  return {
    rawText: text,
    supplierName,
    orderNo,
    invoiceReference,
    orderDate,
    shipmentDate,
    expectedDate,
    paymentMethod,
    notes,
    items,
    confidence,
    warnings,
  };
}

export function normalizeText(value: string) {
  return value
    .replace(/\r/g, '\n')
    .replace(/[\u2018\u2019\u0060]/g, "'")
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .join('\n');
}

export function formatConfidence(value: number) {
  return `${Math.round(Math.max(0, Math.min(1, value)) * 100)}%`;
}

function extractLabelValue(lines: string[], pattern: RegExp) {
  for (const line of lines) {
    const match = line.match(pattern);
    if (!match) {
      continue;
    }

    const value = match[2] ?? match[1] ?? '';
    if (value.trim()) {
      return value.trim();
    }
  }

  return null;
}

function inferSupplierName(lines: string[]) {
  const firstLine = lines[0] ?? '';
  if (looksLikeHeaderLine(firstLine) || looksLikeItemLine(firstLine)) {
    return null;
  }

  return firstLine || null;
}

function inferOrderNumber(text: string) {
  const match = text.match(/\b(?:po|order|invoice)[-#\s]*([a-z0-9-]{3,})\b/i);
  if (match?.[1]) {
    return `PO-${match[1].replace(/[^a-z0-9-]/gi, '').toUpperCase()}`;
  }

  const direct = text.match(/\bPO-\d{3,}\b/i);
  return direct?.[0] ?? null;
}

function inferInvoiceNumber(text: string) {
  const match = text.match(/\b(?:inv|invoice|bill)[-#\s]*([a-z0-9-]{3,})\b/i);
  if (match?.[1]) {
    return `INV-${match[1].replace(/[^a-z0-9-]/gi, '').toUpperCase()}`;
  }

  const direct = text.match(/\bINV-\d{3,}\b/i);
  return direct?.[0] ?? null;
}

function extractDateValue(lines: string[], labels: string[]) {
  for (const line of lines) {
    const lower = line.toLowerCase();
    if (!labels.some((label) => lower.includes(label))) {
      continue;
    }

    const parsed = findDateInText(line);
    if (parsed) {
      return parsed;
    }
  }

  return null;
}

function inferDateFromText(text: string) {
  const matches: string[] = [];
  const datePattern = /(\d{4}-\d{2}-\d{2})|(\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4})|(\d{1,2}\s+[A-Za-z]{3,9}\s+\d{2,4})/g;
  for (const match of text.matchAll(datePattern)) {
    const raw = match[0];
    const iso = parseDateString(raw);
    if (iso && !matches.includes(iso)) {
      matches.push(iso);
    }
  }

  return matches;
}

function findDateInText(text: string) {
  const match = text.match(/(\d{4}-\d{2}-\d{2})|(\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4})|(\d{1,2}\s+[A-Za-z]{3,9}\s+\d{2,4})/);
  return match ? parseDateString(match[0]) : null;
}

function parseDateString(value: string) {
  const trimmed = value.trim();

  const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) {
    return trimmed;
  }

  const slashMatch = trimmed.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})$/);
  if (slashMatch) {
    const day = Number(slashMatch[1]);
    const month = Number(slashMatch[2]);
    const year = normalizeYear(Number(slashMatch[3]));
    return buildIsoDate(year, month, day);
  }

  const textMatch = trimmed.match(/^(\d{1,2})\s+([A-Za-z]{3,9})\s+(\d{2,4})$/);
  if (textMatch) {
    const day = Number(textMatch[1]);
    const month = monthIndexFor(textMatch[2]);
    const year = normalizeYear(Number(textMatch[3]));
    if (month >= 0) {
      return buildIsoDate(year, month + 1, day);
    }
  }

  return null;
}

function buildIsoDate(year: number, month: number, day: number) {
  const formattedMonth = String(month).padStart(2, '0');
  const formattedDay = String(day).padStart(2, '0');
  return `${year}-${formattedMonth}-${formattedDay}`;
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

function extractPaymentMethod(lines: string[], text: string): PurchasePaymentMethod {
  const labeled = lines.find((line) => /payment\s*method/i.test(line));
  const source = labeled ?? text;
  const normalized = source.toLowerCase();

  for (const method of paymentMethods) {
    if (normalized.includes(method.toLowerCase())) {
      return method;
    }
  }

  if (normalized.includes('cash')) {
    return 'Cash';
  }
  if (normalized.includes('credit')) {
    return 'Credit';
  }
  if (normalized.includes('bank')) {
    return 'Bank Transfer';
  }
  if (normalized.includes('card')) {
    return 'Card';
  }

  return 'Credit';
}

function extractNotes(lines: string[]) {
  const noteLine = lines.find((line) => /^(notes?|remarks?|memo)\b/i.test(line));
  if (noteLine) {
    return noteLine.replace(/^(notes?|remarks?|memo)\s*[:\-]?\s*/i, '').trim();
  }

  const commentLine = lines.find((line) =>
    /deliver|urgent|before|after|note/i.test(line) && !looksLikeItemLine(line),
  );
  return commentLine ?? '';
}

function extractItems(lines: string[]) {
  const items: PurchaseLineItem[] = [];
  let runningIndex = 1;

  for (const line of lines) {
    const item = parseItemLine(line, runningIndex);
    if (!item) {
      continue;
    }

    items.push(item);
    runningIndex += 1;
  }

  return items;
}

function parseItemLine(line: string, index: number): PurchaseLineItem | null {
  if (!looksLikeItemLine(line)) {
    return null;
  }

  const sanitized = line.replace(/\s+/g, ' ').trim();
  const patterns = [
    { regex: /^(.*?)\s+((?:\d+(?:'s|s)|\d+\s*(?:pc|pcs|pack|packs?|tab|tabs|cap|caps|bottle|box)))\s+(\d+)\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)$/i, packIndex: 2, qtyIndex: 3, priceIndex: 4, discountIndex: 5, totalIndex: 6 },
    { regex: /^(.*?)\s+((?:\d+(?:'s|s)|\d+\s*(?:pc|pcs|pack|packs?|tab|tabs|cap|caps|bottle|box)))\s+(\d+)\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)$/i, packIndex: 2, qtyIndex: 3, priceIndex: 4, totalIndex: 5 },
    { regex: /^(.*?)\s+(\d+)\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)$/i, qtyIndex: 2, priceIndex: 3, discountIndex: 4, totalIndex: 5 },
    { regex: /^(.*?)\s+(\d+)\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)$/i, qtyIndex: 2, priceIndex: 3, totalIndex: 4 },
  ];

  for (const pattern of patterns) {
    const match = sanitized.match(pattern.regex);
    if (!match) {
      continue;
    }

    const name = cleanupItemName(match[1] ?? '');
    const pack = cleanupPack(pattern.packIndex ? match[pattern.packIndex] ?? '' : '');
    const qty = Number(match[pattern.qtyIndex] ?? '') || 1;
    const price = Number(match[pattern.priceIndex] ?? '') || 0;
    const discount = pattern.discountIndex ? Number(match[pattern.discountIndex] ?? '') || 0 : 0;
    const total = Number(match[pattern.totalIndex] ?? '');
    const fallbackDiscount = Number.isFinite(total) ? roundMoney(Math.max(0, qty * price - total)) : discount;
    const itemCode = extractItemCode(sanitized, name);
    const batchNo = extractBatchNumber(sanitized);
    const mfgDate = extractDatedValue(sanitized, ['mfg date', 'manufacturing date', 'mfg', 'mfd']);
    const expiryDate = extractDatedValue(sanitized, ['expiry date', 'exp date', 'expiry', 'exp']);

    return createDraftLineItem(`ocr-item-${index}`, {
      itemCode,
      medicine: name,
      pack,
      qty,
      purchasePrice: roundMoney(price),
      discount: roundMoney(fallbackDiscount),
      batchNo,
      mfgDate,
      expiryDate,
    });
  }

  return null;
}

function extractItemCode(line: string, name: string) {
  const sanitized = line.replace(/\s+/g, ' ').trim();
  const firstToken = sanitized.split(' ')[0] ?? '';
  if (!firstToken) {
    return '';
  }

  if (/^(?:[a-z]{1,6}\d{2,}|[a-z0-9]+(?:-[a-z0-9]+)+|item\d+|sku\d+)$/i.test(firstToken) && !name.toLowerCase().startsWith(firstToken.toLowerCase())) {
    return firstToken.toUpperCase();
  }

  return '';
}

function extractBatchNumber(line: string) {
  const direct = line.match(/\b(?:batch(?:\s*no\.?)?|batch#|bno|b\s*no\.?)\s*[:#-]?\s*([a-z0-9-]+)/i);
  if (direct?.[1]) {
    return direct[1].toUpperCase();
  }

  const standalone = line.match(/\b[Bb]-?\d{3,}\b/);
  return standalone?.[0]?.toUpperCase() ?? '';
}

function extractDatedValue(line: string, labels: string[]) {
  const lower = line.toLowerCase();
  if (!labels.some((label) => lower.includes(label))) {
    return '';
  }

  const value = findDateInText(line);
  return value ?? '';
}

function cleanupItemName(value: string) {
  return value.replace(/\s+(?:qty|quantity|price|discount|total)\b.*$/i, '').trim();
}

function cleanupPack(value: string) {
  return value.replace(/\s+/g, ' ').trim();
}

function looksLikeHeaderLine(line: string) {
  return /(medicine|pack|qty|purchase price|discount|total)/i.test(line);
}

function looksLikeItemLine(line: string) {
  return /\d/.test(line) && /(mg|mcg|ml|tab|cap|pack|pcs?|b-\d+|po-\d+)/i.test(line);
}

function buildConfidence(input: {
  supplierName: string;
  orderNo: string;
  invoiceReference: string;
  orderDate: string;
  shipmentDate: string;
  expectedDate: string;
  paymentMethod: PurchasePaymentMethod;
  notes: string;
  items: PurchaseLineItem[];
}) {
  let score = 0.15;
  if (input.supplierName) score += 0.15;
  if (input.orderNo) score += 0.12;
  if (input.invoiceReference) score += 0.1;
  if (input.orderDate) score += 0.1;
  if (input.shipmentDate) score += 0.08;
  if (input.expectedDate) score += 0.08;
  if (input.paymentMethod) score += 0.1;
  if (input.notes) score += 0.05;
  if (input.items.length) score += Math.min(0.25, input.items.length * 0.06);
  return Math.max(0, Math.min(1, score));
}

export function summarizeReturnReason(reason: PurchaseReturnReason) {
  return returnReasons.includes(reason) ? reason : 'Damaged';
}

export function itemLineTotal(item: PurchaseLineItem) {
  return summarizePurchaseLineItem(item).netAmount;
}
