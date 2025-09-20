'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  Settings, 
  ChevronDown, 
  ChevronRight 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { MenuItem, filterMenuByPermissions, MENU_ITEMS } from '@/lib/permissions';
import { User } from '@/lib/auth';

const iconMap = {
  LayoutDashboard,
  FileText,
  Users,
  Settings,
};

interface SidebarItemProps {
  item: MenuItem;
  level?: number;
}

function SidebarItem({ item, level = 0 }: SidebarItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const hasChildren = item.children && item.children.length > 0;
  const isActive = pathname === item.path || (hasChildren && pathname.startsWith(item.path));
  
  const IconComponent = item.icon ? iconMap[item.icon as keyof typeof iconMap] : null;

  const handleClick = () => {
    if (hasChildren) {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div>
      <div
        className={cn(
          'flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-colors',
          level > 0 && 'ml-4',
          isActive 
            ? 'bg-primary text-primary-foreground' 
            : 'hover:bg-accent hover:text-accent-foreground'
        )}
        onClick={handleClick}
      >
        {IconComponent && <IconComponent size={18} />}
        {hasChildren ? (
          <div className="flex items-center justify-between w-full">
            <span className="text-sm font-medium">{item.label}</span>
            <motion.div
              animate={{ rotate: isOpen ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronRight size={16} />
            </motion.div>
          </div>
        ) : (
          <Link href={item.path} className="text-sm font-medium flex-1">
            {item.label}
          </Link>
        )}
      </div>

      <AnimatePresence initial={false}>
        {hasChildren && isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="mt-1 space-y-1">
              {item.children?.map((child) => (
                <SidebarItem key={child.id} item={child} level={level + 1} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface SidebarProps {
  user: User;
}

export function Sidebar({ user }: SidebarProps) {

  const userMenuItems = filterMenuByPermissions(MENU_ITEMS, user.permissions);

  return (
    <motion.aside 
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="fixed left-0 top-0 z-40 h-screen w-64 bg-background border-r border-border"
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex h-16 items-center border-b border-border px-6">
          <h2 className="text-lg font-semibold">SaaS Template</h2>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 p-4">
          {userMenuItems.map((item) => (
            <SidebarItem key={item.id} item={item} />
          ))}
        </nav>

        {/* User info */}
        <div className="border-t border-border p-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-xs font-medium text-primary-foreground">
                {user.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.role}</p>
            </div>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}