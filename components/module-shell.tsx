'use client';

import Link from 'next/link';
import { ChevronDown, Plus } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { moduleNavItems } from '@/lib/module-data';
import { ModuleTopbar } from '@/components/module-topbar';

export function ModuleShell({
  active,
  children,
}: {
  active: string;
  children: ReactNode;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches) {
      setSidebarOpen((current) => !current);
      return;
    }

    setSidebarCollapsed((current) => !current);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const shellClassName = [
    'module-shell',
    sidebarCollapsed ? 'module-shell-collapsed' : '',
    sidebarOpen ? 'module-shell-sidebar-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <main className={shellClassName}>
      <aside className="module-sidebar">
        <Link className="module-sidebar-brand" href="/modules/dashboard">
          <span><Plus /></span>
          <strong>Pharmacy<br />MVP</strong>
        </Link>

        <nav className="module-side-nav" aria-label="Module navigation">
          {moduleNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                className={item.label === active ? 'active' : ''}
                href={item.href}
                key={item.label}
                onClick={closeSidebar}
              >
                <Icon />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="module-user-card">
          <div className="module-user-avatar">U</div>
          <div>
            <strong>Current User</strong>
            <span>Account</span>
          </div>
          <ChevronDown />
        </div>
      </aside>
      <button
        aria-label="Close menu"
        className="module-sidebar-backdrop"
        type="button"
        onClick={closeSidebar}
      />

      <section className="module-main">
        <ModuleTopbar
          sidebarCollapsed={sidebarCollapsed}
          sidebarOpen={sidebarOpen}
          onMenuClick={toggleSidebar}
        />
        {children}
      </section>
    </main>
  );
}
