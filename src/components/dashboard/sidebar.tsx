'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  Settings, 
  ChevronDown, 
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { MenuItem, filterMenuByPermissions, MENU_ITEMS } from '@/lib/permissions';
import { User } from '@/lib/auth';
import { useTheme } from '@/contexts/theme-context';
import { LayoutType } from '@/lib/theme-config';

const iconMap = {
  LayoutDashboard,
  FileText,
  Users,
  Settings,
};

interface SidebarItemProps {
  item: MenuItem;
  level?: number;
  layout: LayoutType;
  isCollapsed?: boolean;
}

function SidebarItem({ item, level = 0, layout, isCollapsed = false }: SidebarItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const hasChildren = item.children && item.children.length > 0;
  const isActive = pathname === item.path || (hasChildren && pathname.startsWith(item.path));
  
  const IconComponent = item.icon ? iconMap[item.icon as keyof typeof iconMap] : null;

  const handleClick = () => {
    if (hasChildren && layout !== 'mini') {
      setIsOpen(!isOpen);
    }
  };

  // Layout horizontal - item inline
  if (layout === 'horizontal') {
    return (
      <div className="relative group">
        <div
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition-colors',
            isActive 
              ? 'bg-primary text-primary-foreground' 
              : 'hover:bg-accent hover:text-accent-foreground'
          )}
          onClick={handleClick}
        >
          {IconComponent && <IconComponent size={18} />}
          <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
          {hasChildren && <ChevronDown size={16} />}
        </div>
        
        {hasChildren && (
          <div className="absolute top-full left-0 min-w-48 bg-background border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
            <div className="p-2">
              {item.children?.map((child) => (
                <Link
                  key={child.id}
                  href={child.path}
                  className="block px-3 py-2 text-sm rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  {child.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Layout mini drawer
  if (layout === 'mini') {
    return (
      <div className="relative group">
        <div
          className={cn(
            'flex items-center justify-center w-12 h-12 rounded-lg cursor-pointer transition-colors mx-auto',
            isActive 
              ? 'bg-primary text-primary-foreground' 
              : 'hover:bg-accent hover:text-accent-foreground'
          )}
        >
          {IconComponent && <IconComponent size={20} />}
        </div>
        
        {/* Tooltip */}
        <div className="absolute left-full ml-2 top-0 min-w-40 bg-background border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
          <div className="p-2">
            <div className="px-3 py-2 text-sm font-medium border-b border-border">
              {item.label}
            </div>
            {hasChildren && item.children?.map((child) => (
              <Link
                key={child.id}
                href={child.path}
                className="block px-3 py-2 text-sm rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                {child.label}
              </Link>
            ))}
            {!hasChildren && (
              <Link
                href={item.path}
                className="block px-3 py-2 text-sm rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                Acessar
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Layout default - sidebar completa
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
                <SidebarItem key={child.id} item={child} level={level + 1} layout={layout} />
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
  const { config } = useTheme();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const userMenuItems = filterMenuByPermissions(MENU_ITEMS, user.permissions);

  // Fechar sidebar mobile ao mudar rota
  const pathname = usePathname();
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  // Layout horizontal - barra superior
  if (config.layout === 'horizontal') {
    return (
      <>
        {/* Mobile menu button */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-background border border-border"
        >
          {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Mobile overlay */}
        {isMobileOpen && (
          <div 
            className="md:hidden fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsMobileOpen(false)}
          />
        )}

        {/* Horizontal navigation */}
        <nav className={cn(
          "fixed top-0 left-0 right-0 z-30 bg-background border-b border-border",
          "max-md:hidden"
        )}>
          <div className="flex items-center h-16 px-6">
            <h2 className="text-lg font-semibold mr-8">SaaS Template</h2>
            <div className="flex items-center gap-1">
              {userMenuItems.map((item) => (
                <SidebarItem key={item.id} item={item} layout={config.layout} />
              ))}
            </div>
          </div>
        </nav>

        {/* Mobile sidebar */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="md:hidden fixed left-0 top-0 z-50 h-screen w-64 bg-background border-r border-border"
            >
              <div className="flex h-full flex-col">
                <div className="flex h-16 items-center border-b border-border px-6">
                  <h2 className="text-lg font-semibold">SaaS Template</h2>
                </div>
                <nav className="flex-1 space-y-2 p-4">
                  {userMenuItems.map((item) => (
                    <SidebarItem key={item.id} item={item} layout="default" />
                  ))}
                </nav>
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
          )}
        </AnimatePresence>
      </>
    );
  }

  // Layout mini drawer - sidebar compacta
  if (config.layout === 'mini') {
    return (
      <>
        {/* Mobile menu button */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-background border border-border"
        >
          {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Mobile overlay */}
        {isMobileOpen && (
          <div 
            className="md:hidden fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsMobileOpen(false)}
          />
        )}

        {/* Mini sidebar */}
        <motion.aside 
          initial={{ x: -80 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="max-md:hidden fixed left-0 top-0 z-40 h-screen w-20 bg-background border-r border-border"
        >
          <div className="flex h-full flex-col">
            <div className="flex h-16 items-center justify-center border-b border-border">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-xs font-bold text-primary-foreground">ST</span>
              </div>
            </div>
            <nav className="flex-1 space-y-3 p-4">
              {userMenuItems.map((item) => (
                <SidebarItem key={item.id} item={item} layout={config.layout} />
              ))}
            </nav>
            <div className="border-t border-border p-4">
              <div className="flex justify-center">
                <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-xs font-medium text-primary-foreground">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.aside>

        {/* Mobile sidebar */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="md:hidden fixed left-0 top-0 z-50 h-screen w-64 bg-background border-r border-border"
            >
              <div className="flex h-full flex-col">
                <div className="flex h-16 items-center border-b border-border px-6">
                  <h2 className="text-lg font-semibold">SaaS Template</h2>
                </div>
                <nav className="flex-1 space-y-2 p-4">
                  {userMenuItems.map((item) => (
                    <SidebarItem key={item.id} item={item} layout="default" />
                  ))}
                </nav>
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
          )}
        </AnimatePresence>
      </>
    );
  }

  // Layout default - sidebar completa
  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-background border border-border"
      >
        {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Default sidebar */}
      <motion.aside 
        initial={{ x: -280 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className={cn(
          "fixed left-0 top-0 z-40 h-screen w-64 bg-background border-r border-border transition-transform duration-300",
          isMobileOpen ? "max-md:translate-x-0" : "max-md:-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 items-center border-b border-border px-6">
            <h2 className="text-lg font-semibold">SaaS Template</h2>
          </div>
          <nav className="flex-1 space-y-2 p-4">
            {userMenuItems.map((item) => (
              <SidebarItem key={item.id} item={item} layout={config.layout} />
            ))}
          </nav>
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
    </>
  );
}