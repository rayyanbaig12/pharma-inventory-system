import { NextResponse } from 'next/server';
import { addMedicine, readMedicines } from '@/lib/module-inventory-store';

export async function GET() {
  const medicines = await readMedicines();
  return NextResponse.json({ data: medicines });
}

export async function POST(request: Request) {
  const payload = await request.json();
  const medicine = await addMedicine(payload);
  return NextResponse.json({ data: medicine }, { status: 201 });
}
