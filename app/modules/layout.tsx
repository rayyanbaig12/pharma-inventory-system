import { ModuleDateRangeProvider } from '@/components/module-date-range-context';

export default function ModulesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <ModuleDateRangeProvider>{children}</ModuleDateRangeProvider>;
}
