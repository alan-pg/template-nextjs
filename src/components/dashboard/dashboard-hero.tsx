'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { User as UserType } from '@/lib/auth';

interface DashboardHeroProps {
  user: UserType;
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  stats?: Array<{
    label: string;
    value: string | number;
    icon?: ReactNode;
  }>;
  className?: string;
}

export function DashboardHero({
  user,
  title,
  subtitle,
  actions,
  stats,
  className
}: DashboardHeroProps) {
  const currentTime = new Date();
  const timeOfDay = currentTime.getHours() < 12 
    ? 'Bom dia' 
    : currentTime.getHours() < 18 
    ? 'Boa tarde' 
    : 'Boa noite';

  const defaultTitle = title || `${timeOfDay}, ${user.name}!`;
  const defaultSubtitle = subtitle || `Aqui está o resumo das suas atividades hoje.`;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        'bg-gradient-primary rounded-lg p-6 text-white mb-6',
        className
      )}
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        {/* Informações principais */}
        <div className="flex-1">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-2xl lg:text-3xl font-bold mb-2"
          >
            {defaultTitle}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-blue-100 mb-4 lg:mb-0"
          >
            {defaultSubtitle}
          </motion.p>

          {/* Informações do usuário */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 mt-4 text-sm text-blue-100"
          >
            <div className="flex items-center gap-2">
              <User size={16} />
              <span>{user.role}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>{currentTime.toLocaleDateString('pt-BR')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} />
              <span>{currentTime.toLocaleTimeString('pt-BR', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}</span>
            </div>
          </motion.div>
        </div>

        {/* Ações */}
        {actions && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-4 lg:mt-0 lg:ml-6"
          >
            {actions}
          </motion.div>
        )}
      </div>

      {/* Estatísticas rápidas */}
      {stats && stats.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-6 pt-6 border-t border-blue-200/20"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                className="text-center lg:text-left"
              >
                <div className="flex items-center gap-2 justify-center lg:justify-start mb-1">
                  {stat.icon && (
                    <div className="text-blue-200">
                      {stat.icon}
                    </div>
                  )}
                  <span className="text-blue-100 text-sm">{stat.label}</span>
                </div>
                <div className="text-xl lg:text-2xl font-bold">
                  {typeof stat.value === 'number' 
                    ? stat.value.toLocaleString() 
                    : stat.value
                  }
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

// Componente simplificado para casos básicos
interface WelcomeHeroProps {
  user: UserType;
  className?: string;
}

export function WelcomeHero({ user, className }: WelcomeHeroProps) {
  return (
    <DashboardHero
      user={user}
      className={className}
      stats={[
        {
          label: 'Tarefas Hoje',
          value: 8,
          icon: <Calendar size={16} />
        },
        {
          label: 'Concluídas',
          value: 5,
          icon: <Clock size={16} />
        },
        {
          label: 'Pendentes',
          value: 3,
          icon: <User size={16} />
        }
      ]}
    />
  );
}