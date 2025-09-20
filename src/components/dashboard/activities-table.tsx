'use client';

import { DataTable } from '@/components/ui/data-table';
import { StatusBadge, PriorityBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';

interface Activity {
  id: number;
  user: string;
  action: string;
  status: 'active' | 'inactive' | 'pending' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  time: string;
}

interface ActivitiesTableProps {
  data: Activity[];
}

export function ActivitiesTable({ data }: ActivitiesTableProps) {
  const columns = [
    { key: 'user', label: 'Usuário', sortable: true },
    { key: 'action', label: 'Ação', sortable: true },
    { 
      key: 'status', 
      label: 'Status', 
      render: (value: string) => <StatusBadge status={value as any} />
    },
    { 
      key: 'priority', 
      label: 'Prioridade', 
      render: (value: string) => <PriorityBadge priority={value as any} />
    },
    { key: 'time', label: 'Hora', sortable: true },
  ];

  return (
    <div className="bg-background border border-border rounded-lg overflow-hidden">
      <div className="p-4 border-b border-border">
        <h3 className="text-lg font-semibold">Atividades Recentes</h3>
        <p className="text-sm text-muted-foreground">Últimas atividades do sistema</p>
      </div>
      <DataTable
        columns={columns}
        data={data}
        pageSize={5}
        actions={(row) => (
          <Button variant="ghost" size="sm">
            <MoreHorizontal size={16} />
          </Button>
        )}
      />
    </div>
  );
}