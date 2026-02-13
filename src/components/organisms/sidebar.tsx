'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Clover, ChevronLeft, ChevronRight, LogOut,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Badge } from '@/components/atoms/badge';
import { Avatar } from '@/components/atoms/avatar';

export interface SidebarItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

interface SidebarProps {
  items: SidebarItem[];
  role: 'creator' | 'expert' | 'admin';
  userName?: string;
  userEmail?: string;
}

const roleLabels = {
  creator: '\uD06C\uB9AC\uC5D0\uC774\uD130',
  expert: '\uC804\uBB38\uAC00',
  admin: '\uAD00\uB9AC\uC790',
};

const roleBadgeVariants = {
  creator: 'emerald' as const,
  expert: 'rose' as const,
  admin: 'gold' as const,
};

export function Sidebar({
  items,
  role,
  userName = '\uC0AC\uC6A9\uC790',
  userEmail = 'user@example.com',
}: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 280 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="fixed left-0 top-0 bottom-0 z-40 flex flex-col glass-elevated border-r border-[var(--glass-border)]"
    >
      {/* Logo */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-[var(--glass-border)]">
        <Link href="/" className="flex items-center gap-2 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center shrink-0">
            <Clover className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-lg font-bold text-cream-900 dark:text-cream-100 whitespace-nowrap"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              CloverClub
            </motion.span>
          )}
        </Link>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-7 h-7 rounded-lg flex items-center justify-center text-cream-500 hover:text-cream-700 hover:bg-cream-200/50 dark:hover:bg-dark-700/50 transition-colors"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Role badge */}
      {!collapsed && (
        <div className="px-4 py-3">
          <Badge variant={roleBadgeVariants[role]} size="sm">
            {roleLabels[role]}
          </Badge>
        </div>
      )}

      {/* Nav items */}
      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        {items.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + '/');
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-emerald-600/10 text-emerald-700 dark:text-emerald-400'
                  : 'text-cream-600 dark:text-cream-400 hover:bg-cream-200/50 dark:hover:bg-dark-700/50 hover:text-cream-900 dark:hover:text-cream-100',
                collapsed && 'justify-center px-2'
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon
                className={cn(
                  'w-5 h-5 shrink-0',
                  isActive && 'text-emerald-600 dark:text-emerald-400'
                )}
              />
              {!collapsed && (
                <>
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.badge && (
                    <Badge variant="emerald" size="sm">
                      {item.badge}
                    </Badge>
                  )}
                </>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User profile */}
      <div className="border-t border-[var(--glass-border)] p-3">
        <div
          className={cn(
            'flex items-center gap-3 px-3 py-2 rounded-xl',
            collapsed && 'justify-center px-0'
          )}
        >
          <Avatar name={userName} size="sm" />
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-cream-900 dark:text-cream-100 truncate">
                {userName}
              </p>
              <p className="text-xs text-cream-500 truncate">{userEmail}</p>
            </div>
          )}
          {!collapsed && (
            <button
              className="w-7 h-7 rounded-lg flex items-center justify-center text-cream-400 hover:text-cream-700 hover:bg-cream-200/50 dark:hover:bg-dark-700/50 transition-colors"
              aria-label="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
