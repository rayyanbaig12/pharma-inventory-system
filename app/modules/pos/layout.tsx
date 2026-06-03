import { PosProvider } from '@/lib/pos-state';
import type { ReactNode } from 'react';

export default function PosLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <PosProvider>{children}</PosProvider>;
}
