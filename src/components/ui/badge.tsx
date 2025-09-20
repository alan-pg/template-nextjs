'use client';

import { ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/80',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/80',
        outline: 'text-foreground border border-input hover:bg-accent hover:text-accent-foreground',
        success: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
        warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
        error: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
        info: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
        purple: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
        pink: 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-400',
      },
      size: {
        default: 'px-2.5 py-0.5 text-xs',
        sm: 'px-2 py-0.5 text-xs',
        lg: 'px-3 py-1 text-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  children: ReactNode;
  icon?: ReactNode;
  removable?: boolean;
  onRemove?: () => void;
}

export function Badge({
  className,
  variant,
  size,
  children,
  icon,
  removable,
  onRemove,
  ...props
}: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
      {removable && onRemove && (
        <button
          onClick={onRemove}
          className="ml-1 flex-shrink-0 hover:bg-black/10 dark:hover:bg-white/10 rounded-full p-0.5 transition-colors"
          aria-label="Remove badge"
        >
          <svg
            className="h-3 w-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </div>
  );
}

// Status Badge - para indicadores específicos de status
export interface StatusBadgeProps {
  status: 'active' | 'inactive' | 'pending' | 'completed' | 'cancelled' | 'draft';
  children?: ReactNode;
  className?: string;
}

const statusConfig = {
  active: { variant: 'success' as const, label: 'Ativo' },
  inactive: { variant: 'secondary' as const, label: 'Inativo' },
  pending: { variant: 'warning' as const, label: 'Pendente' },
  completed: { variant: 'success' as const, label: 'Concluído' },
  cancelled: { variant: 'error' as const, label: 'Cancelado' },
  draft: { variant: 'outline' as const, label: 'Rascunho' },
};

export function StatusBadge({ status, children, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <Badge variant={config.variant} className={className}>
      <div className={cn(
        'w-1.5 h-1.5 rounded-full',
        status === 'active' && 'bg-green-500',
        status === 'inactive' && 'bg-gray-400',
        status === 'pending' && 'bg-yellow-500',
        status === 'completed' && 'bg-green-500',
        status === 'cancelled' && 'bg-red-500',
        status === 'draft' && 'bg-gray-400'
      )} />
      {children || config.label}
    </Badge>
  );
}

// Priority Badge - para indicadores de prioridade
export interface PriorityBadgeProps {
  priority: 'low' | 'medium' | 'high' | 'urgent';
  children?: ReactNode;
  className?: string;
}

const priorityConfig = {
  low: { variant: 'info' as const, label: 'Baixa' },
  medium: { variant: 'warning' as const, label: 'Média' },
  high: { variant: 'error' as const, label: 'Alta' },
  urgent: { variant: 'destructive' as const, label: 'Urgente' },
};

export function PriorityBadge({ priority, children, className }: PriorityBadgeProps) {
  const config = priorityConfig[priority];
  
  return (
    <Badge variant={config.variant} className={className}>
      {children || config.label}
    </Badge>
  );
}

// Badge Group - para agrupar múltiplos badges
export interface BadgeGroupProps {
  badges: BadgeProps[];
  maxVisible?: number;
  className?: string;
}

export function BadgeGroup({ badges, maxVisible = 3, className }: BadgeGroupProps) {
  const visibleBadges = badges.slice(0, maxVisible);
  const remainingCount = badges.length - maxVisible;

  return (
    <div className={cn('flex flex-wrap items-center gap-1', className)}>
      {visibleBadges.map((badge, index) => (
        <Badge key={index} {...badge} />
      ))}
      {remainingCount > 0 && (
        <Badge variant="secondary" size="sm">
          +{remainingCount}
        </Badge>
      )}
    </div>
  );
}