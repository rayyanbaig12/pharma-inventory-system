'use client';

import { Bell, CalendarDays, Menu } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useModuleDateRange } from '@/components/module-date-range-context';
import { formatModuleDateRangeLabel } from '@/lib/module-date-range';

export function ModuleTopbar({
  onMenuClick,
  sidebarCollapsed,
  sidebarOpen,
}: {
  onMenuClick: () => void;
  sidebarCollapsed: boolean;
  sidebarOpen: boolean;
}) {
  const [dateOpen, setDateOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(2);
  const { range, setFrom, setTo } = useModuleDateRange();

  const label = useMemo(() => formatModuleDateRangeLabel(range), [range]);

  return (
    <header className="module-topbar">
      <button
        aria-expanded={sidebarOpen || sidebarCollapsed}
        aria-label="Toggle menu"
        className="module-menu-button"
        type="button"
        onClick={onMenuClick}
      >
        <Menu />
      </button>

      <div className="module-top-actions">
        <div className="module-date-popover-wrap">
          <button
            aria-expanded={dateOpen}
            aria-haspopup="dialog"
            className="module-date-button"
            type="button"
            onClick={() => setDateOpen((current) => !current)}
          >
            <span>{label}</span>
            <CalendarDays />
          </button>

          {dateOpen ? (
            <div className="module-date-popover" role="dialog" aria-label="Select date range">
              <label className="module-date-popover-field">
                <span>Date From</span>
                <input
                  type="date"
                  value={range.from}
                  onChange={(event) => setFrom(event.target.value)}
                />
              </label>
              <label className="module-date-popover-field">
                <span>Date To</span>
                <input
                  type="date"
                  value={range.to}
                  onChange={(event) => setTo(event.target.value)}
                />
              </label>
              <div className="module-date-popover-actions">
                <button
                  type="button"
                  onClick={() => {
                    setDateOpen(false);
                  }}
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDateOpen(false);
                  }}
                >
                  Apply
                </button>
              </div>
            </div>
          ) : null}
        </div>

        <div className="module-notify-wrap">
          <button
            aria-expanded={notificationsOpen}
            aria-haspopup="menu"
            className="module-notify-button"
            type="button"
            aria-label="Notifications"
            onClick={() => setNotificationsOpen((current) => !current)}
          >
            <Bell />
            {unreadCount > 0 ? <span>{unreadCount}</span> : null}
          </button>

          {notificationsOpen ? (
            <div className="module-notify-popover" role="menu" aria-label="Notifications">
              <div className="module-notify-head">
                <strong>Notifications</strong>
                <button type="button" onClick={() => setUnreadCount(0)}>
                  Mark all read
                </button>
              </div>
              <Link href="/modules/inventory/low-stock" role="menuitem" onClick={() => setNotificationsOpen(false)}>
                <strong>Low stock alert</strong>
                <span>Open low stock medicines list.</span>
              </Link>
              <Link href="/modules/purchases/receive" role="menuitem" onClick={() => setNotificationsOpen(false)}>
                <strong>Pending purchases</strong>
                <span>Receive purchase items into inventory.</span>
              </Link>
              <Link
                className="module-notify-settings"
                href="/modules/settings/notifications"
                role="menuitem"
                onClick={() => setNotificationsOpen(false)}
              >
                Notification Settings
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
