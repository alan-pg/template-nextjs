'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';

export interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: ReactNode;
  color?: 'default' | 'primary' | 'success' | 'warning' | 'error';
  loading?: boolean;
  className?: string;
}

const colorVariants = {
  default: {
    card: 'bg-background border-border',
    icon: 'text-muted-foreground',
    value: 'text-foreground',
    title: 'text-muted-foreground'
  },
  primary: {
    card: 'bg-primary/5 border-primary/20',
    icon: 'text-primary',
    value: 'text-foreground',
    title: 'text-muted-foreground'
  },
  success: {
    card: 'bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800',
    icon: 'text-green-600 dark:text-green-400',
    value: 'text-foreground',
    title: 'text-muted-foreground'
  },
  warning: {
    card: 'bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-800',
    icon: 'text-yellow-600 dark:text-yellow-400',
    value: 'text-foreground',
    title: 'text-muted-foreground'
  },
  error: {
    card: 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800',
    icon: 'text-red-600 dark:text-red-400',
    value: 'text-foreground',
    title: 'text-muted-foreground'
  }
};

function ChangeIndicator({ change, label }: { change: number; label?: string }) {
  const isPositive = change > 0;
  const isNegative = change < 0;
  
  return (
    <div className={cn(
      'flex items-center gap-1 text-sm font-medium',
      isPositive && 'text-green-600 dark:text-green-400',
      isNegative && 'text-red-600 dark:text-red-400',
      !isPositive && !isNegative && 'text-muted-foreground'
    )}>
      {isPositive && <TrendingUp size={16} />}
      {isNegative && <TrendingDown size={16} />}
      {!isPositive && !isNegative && <Minus size={16} />}
      <span>
        {isPositive && '+'}
        {Math.abs(change)}%
      </span>
      {label && <span className="text-muted-foreground font-normal">{label}</span>}
    </div>
  );
}

export function MetricCard({
  title,
  value,
  change,
  changeLabel,
  icon,
  color = 'default',
  loading = false,
  className
}: MetricCardProps) {
  const variants = colorVariants[color];

  if (loading) {
    return (
      <Card className={cn(variants.card, 'p-6 animate-pulse', className)}>
        <div className="flex items-center justify-between mb-4">
          <div className="h-4 bg-muted rounded w-20"></div>
          <div className="h-6 w-6 bg-muted rounded"></div>
        </div>
        <div className="space-y-2">
          <div className="h-8 bg-muted rounded w-24"></div>
          <div className="h-4 bg-muted rounded w-16"></div>
        </div>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className={cn(
        variants.card,
        'p-6 hover:shadow-lg transition-shadow duration-200',
        className
      )}>
        <div className="flex items-center justify-between mb-4">
          <h3 className={cn('text-sm font-medium', variants.title)}>
            {title}
          </h3>
          {icon && (
            <div className={cn('flex-shrink-0', variants.icon)}>
              {icon}
            </div>
          )}
        </div>
        
        <div className="space-y-2">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.2, delay: 0.1 }}
            className={cn('text-2xl font-bold', variants.value)}
          >
            {typeof value === 'number' ? value.toLocaleString() : value}
          </motion.div>
          
          {typeof change === 'number' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2, delay: 0.2 }}
            >
              <ChangeIndicator change={change} label={changeLabel} />
            </motion.div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}

// Componente para grid de métricas
interface MetricGridProps {
  metrics: MetricCardProps[];
  columns?: 1 | 2 | 3 | 4;
  className?: string;
}

export function MetricGrid({ metrics, columns = 4, className }: MetricGridProps) {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
  };

  return (
    <div className={cn(
      'grid gap-4',
      gridCols[columns],
      className
    )}>
      {metrics.map((metric, index) => (
        <MetricCard key={index} {...metric} />
      ))}
    </div>
  );
}