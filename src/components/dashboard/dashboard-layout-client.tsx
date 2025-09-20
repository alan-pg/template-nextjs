'use client';

import { useTheme } from '@/contexts/theme-context';
import { cn } from '@/lib/utils';
import { User } from '@/lib/auth';

interface DashboardLayoutClientProps {
  children: React.ReactNode;
  user: User;
}

export function DashboardLayoutClient({ children, user }: DashboardLayoutClientProps) {
  const { config } = useTheme();

  const getMainClasses = () => {
    switch (config.layout) {
      case 'horizontal':
        return 'pt-16 p-6'; // Top padding for horizontal nav
      case 'mini':
        return 'ml-20 p-6'; // Left margin for mini sidebar
      case 'default':
      default:
        return 'ml-64 p-6'; // Left margin for full sidebar
    }
  };

  return (
    <div className="min-h-screen bg-theme transition-colors duration-300">
      {children}
      <style jsx global>{`
        main {
          ${config.layout !== 'horizontal' ? 'margin-top: 4rem;' : ''}
          transition: all 0.3s ease;
        }
        
        @media (max-width: 768px) {
          main {
            margin-left: 0 !important;
            padding: 1rem !important;
          }
        }
        
        main {
          ${config.layout === 'horizontal' ? 'padding-top: 4rem; padding-left: 1.5rem; padding-right: 1.5rem; padding-bottom: 1.5rem;' : ''}
          ${config.layout === 'mini' ? 'margin-left: 5rem; padding: 1.5rem;' : ''}
          ${config.layout === 'default' ? 'margin-left: 16rem; padding: 1.5rem;' : ''}
        }
      `}</style>
    </div>
  );
}