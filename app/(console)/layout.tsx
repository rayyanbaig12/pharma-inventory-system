import { Sidebar } from '@/components/sidebar';
import { TopbarClient } from '@/components/topbar-client';
import { readAdminData } from '@/lib/admin-store';

export default async function ConsoleLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { clients, branches } = await readAdminData();

  return (
    <div className="console-shell">
      <Sidebar />
      <div className="console-main">
        <TopbarClient clients={clients} branches={branches} />
        <main className="content">{children}</main>
      </div>
    </div>
  );
}
