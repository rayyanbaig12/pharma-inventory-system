import type { ReactNode } from 'react';
import { PurchaseProvider } from '@/lib/purchase-state';

export default function PurchasesLayout({ children }: { children: ReactNode }) {
  return <PurchaseProvider>{children}</PurchaseProvider>;
}
