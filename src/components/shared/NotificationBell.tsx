"use client";

import { NotificationBellIcon } from "@/components/icons/NotificationBellIcon";

interface NotificationBellProps {
  unreadCount?: number;
}

export function NotificationBell({ unreadCount = 0 }: NotificationBellProps) {
  return (
    <button
      type="button"
      aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ""}`}
      className="relative w-10 h-10 flex items-center justify-center cursor-pointer text-white hover:text-[var(--color-accent-gold)] transition-colors duration-150"
    >
      <NotificationBellIcon />
      {unreadCount > 0 && (
        <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[var(--color-notification-dot)] rounded-full" />
      )}
    </button>
  );
}
