'use client';

import { ReactNode, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';

// Tipos base para gráficos
export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

export interface ChartProps {
  title?: string;
  subtitle?: string;
  data: ChartDataPoint[];
  className?: string;
  height?: number;
  showLegend?: boolean;
  showValues?: boolean;
  animated?: boolean;
}

// Gráfico de Barras
export function BarChart({
  title,
  subtitle,
  data,
  className,
  height = 200,
  showLegend = true,
  showValues = true,
  animated = true
}: ChartProps) {
  const maxValue = Math.max(...data.map(d => d.value));
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <Card className={cn('p-6', className)}>
      {(title || subtitle) && (
        <div className="mb-6">
          {title && <h3 className="text-lg font-semibold mb-1">{title}</h3>}
          {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
        </div>
      )}

      <div className="space-y-4" style={{ height }}>
        {data.map((item, index) => {
          const percentage = (item.value / maxValue) * 100;
          const color = item.color || `hsl(${(index * 360) / data.length}, 70%, 50%)`;

          return (
            <div key={item.label} className="flex items-center gap-4">
              <div className="w-20 text-sm text-right text-muted-foreground">
                {item.label}
              </div>
              <div className="flex-1 flex items-center gap-2">
                <div className="flex-1 bg-muted rounded-full h-6 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full flex items-center justify-end pr-2"
                    style={{ backgroundColor: color }}
                    initial={animated ? { width: 0 } : { width: `${percentage}%` }}
                    animate={isVisible ? { width: `${percentage}%` } : { width: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                  >
                    {showValues && percentage > 15 && (
                      <span className="text-xs font-medium text-white">
                        {item.value}
                      </span>
                    )}
                  </motion.div>
                </div>
                {showValues && percentage <= 15 && (
                  <span className="text-xs font-medium text-muted-foreground w-8">
                    {item.value}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {showLegend && (
        <div className="mt-6 flex flex-wrap gap-4">
          {data.map((item, index) => {
            const color = item.color || `hsl(${(index * 360) / data.length}, 70%, 50%)`;
            return (
              <div key={item.label} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded"
                  style={{ backgroundColor: color }}
                />
                <span className="text-sm text-muted-foreground">{item.label}</span>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}

// Gráfico de Linha Simples
export function LineChart({
  title,
  subtitle,
  data,
  className,
  height = 200,
  animated = true
}: ChartProps) {
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const points = data.map((item, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = 100 - ((item.value - minValue) / (maxValue - minValue)) * 100;
    return `${x},${y}`;
  }).join(' ');

  return (
    <Card className={cn('p-6', className)}>
      {(title || subtitle) && (
        <div className="mb-6">
          {title && <h3 className="text-lg font-semibold mb-1">{title}</h3>}
          {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
        </div>
      )}

      <div style={{ height }}>
        <svg width="100%" height="100%" viewBox="0 0 100 100" className="overflow-visible">
          {/* Grid lines */}
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.1"/>
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
          
          {/* Line */}
          <motion.polyline
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
            points={points}
            initial={animated ? { pathLength: 0 } : { pathLength: 1 }}
            animate={isVisible ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
          
          {/* Points */}
          {data.map((item, index) => {
            const x = (index / (data.length - 1)) * 100;
            const y = 100 - ((item.value - minValue) / (maxValue - minValue)) * 100;
            
            return (
              <motion.circle
                key={index}
                cx={x}
                cy={y}
                r="3"
                fill="hsl(var(--primary))"
                initial={animated ? { scale: 0 } : { scale: 1 }}
                animate={isVisible ? { scale: 1 } : { scale: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 + 0.5 }}
              />
            );
          })}
        </svg>
      </div>

      {/* Labels */}
      <div className="flex justify-between mt-4 text-xs text-muted-foreground">
        {data.map((item, index) => (
          <span key={index}>{item.label}</span>
        ))}
      </div>
    </Card>
  );
}

// Gráfico de Pizza Simples
export function PieChart({
  title,
  subtitle,
  data,
  className,
  height = 200,
  showLegend = true,
  animated = true
}: ChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  let currentAngle = 0;
  const segments = data.map((item, index) => {
    const percentage = (item.value / total) * 100;
    const angle = (item.value / total) * 360;
    const startAngle = currentAngle;
    currentAngle += angle;
    
    const color = item.color || `hsl(${(index * 360) / data.length}, 70%, 50%)`;
    
    return {
      ...item,
      percentage,
      startAngle,
      angle,
      color
    };
  });

  const createPath = (centerX: number, centerY: number, radius: number, startAngle: number, endAngle: number) => {
    const start = polarToCartesian(centerX, centerY, radius, endAngle);
    const end = polarToCartesian(centerX, centerY, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    
    return [
      "M", centerX, centerY,
      "L", start.x, start.y, 
      "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y,
      "Z"
    ].join(" ");
  };

  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
      x: centerX + (radius * Math.cos(angleInRadians)),
      y: centerY + (radius * Math.sin(angleInRadians))
    };
  };

  return (
    <Card className={cn('p-6', className)}>
      {(title || subtitle) && (
        <div className="mb-6">
          {title && <h3 className="text-lg font-semibold mb-1">{title}</h3>}
          {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
        </div>
      )}

      <div className="flex items-center justify-center" style={{ height }}>
        <svg width={height} height={height} viewBox="0 0 200 200">
          {segments.map((segment, index) => (
            <motion.path
              key={index}
              d={createPath(100, 100, 80, segment.startAngle, segment.startAngle + segment.angle)}
              fill={segment.color}
              initial={animated ? { opacity: 0, scale: 0 } : { opacity: 1, scale: 1 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="hover:opacity-80 transition-opacity cursor-pointer"
            />
          ))}
        </svg>
      </div>

      {showLegend && (
        <div className="mt-6 grid grid-cols-2 gap-2">
          {segments.map((segment, index) => (
            <div key={index} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded"
                style={{ backgroundColor: segment.color }}
              />
              <span className="text-sm text-muted-foreground">
                {segment.label} ({segment.percentage.toFixed(1)}%)
              </span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

// Progress Ring
export interface ProgressRingProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  children?: ReactNode;
}

export function ProgressRing({ 
  progress, 
  size = 120, 
  strokeWidth = 8, 
  className,
  children 
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className={cn('relative', className)}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="text-muted"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="hsl(var(--primary))"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />
      </svg>
      {children && (
        <div className="absolute inset-0 flex items-center justify-center">
          {children}
        </div>
      )}
    </div>
  );
}