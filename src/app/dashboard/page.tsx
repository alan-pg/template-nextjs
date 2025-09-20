import { LayoutDashboard, Users, FileText, TrendingUp } from 'lucide-react';
import { getUser } from '@/lib/dal';
import { WelcomeHero } from '@/components/dashboard/dashboard-hero';
import { MetricGrid } from '@/components/ui/metric-card';
import { BarChart, LineChart, PieChart, ProgressRing } from '@/components/ui/charts';
import { ActivitiesTable } from '@/components/dashboard/activities-table';
import { Badge } from '@/components/ui/badge';

// Dados para métricas
const metrics = [
  {
    title: 'Total de Usuários',
    value: 2345,
    change: 10,
    changeLabel: 'desde o mês passado',
    icon: <Users size={20} />,
    color: 'primary' as const
  },
  {
    title: 'Relatórios Gerados',
    value: 124,
    change: 15,
    changeLabel: 'desde a semana passada',
    icon: <FileText size={20} />,
    color: 'success' as const
  },
  {
    title: 'Taxa de Crescimento',
    value: '12.5%',
    change: 2.1,
    changeLabel: 'desde o mês passado',
    icon: <TrendingUp size={20} />,
    color: 'warning' as const
  },
  {
    title: 'Páginas Visitadas',
    value: 8492,
    change: -8,
    changeLabel: 'desde ontem',
    icon: <LayoutDashboard size={20} />,
    color: 'error' as const
  },
];

// Dados para gráficos
const barChartData = [
  { label: 'Jan', value: 400 },
  { label: 'Fev', value: 300 },
  { label: 'Mar', value: 600 },
  { label: 'Abr', value: 800 },
  { label: 'Mai', value: 500 },
];

const lineChartData = [
  { label: 'Seg', value: 20 },
  { label: 'Ter', value: 45 },
  { label: 'Qua', value: 28 },
  { label: 'Qui', value: 80 },
  { label: 'Sex', value: 99 },
  { label: 'Sáb', value: 43 },
  { label: 'Dom', value: 72 },
];

const pieChartData = [
  { label: 'Desktop', value: 60, color: '#3B82F6' },
  { label: 'Mobile', value: 30, color: '#10B981' },
  { label: 'Tablet', value: 10, color: '#F59E0B' },
];

// Dados para tabela
const recentActivities = [
  {
    id: 1,
    user: 'João Silva',
    action: 'Criou relatório',
    status: 'completed',
    priority: 'medium',
    time: '2 min atrás'
  },
  {
    id: 2,
    user: 'Maria Santos',
    action: 'Atualizou perfil',
    status: 'pending',
    priority: 'low',
    time: '5 min atrás'
  },
  {
    id: 3,
    user: 'Pedro Costa',
    action: 'Deletou arquivo',
    status: 'active',
    priority: 'high',
    time: '10 min atrás'
  },
  {
    id: 4,
    user: 'Ana Oliveira',
    action: 'Enviou mensagem',
    status: 'cancelled',
    priority: 'urgent',
    time: '15 min atrás'
  },
];


export default async function DashboardPage() {
  const user = await getUser();

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <WelcomeHero user={user} />

      {/* Métricas */}
      <MetricGrid metrics={metrics} />

      {/* Gráficos */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <BarChart
          title="Vendas Mensais"
          subtitle="Últimos 5 meses"
          data={barChartData}
        />
        
        <LineChart
          title="Visitas Semanais"
          subtitle="Última semana"
          data={lineChartData}
        />
        
        <div className="space-y-4">
          <PieChart
            title="Dispositivos"
            subtitle="Distribuição por tipo"
            data={pieChartData}
            height={150}
          />
        </div>
      </div>

      {/* Progress Indicators */}
      <div className="grid gap-6 md:grid-cols-4">
        <div className="text-center">
          <ProgressRing progress={75}>
            <div className="text-center">
              <div className="text-2xl font-bold">75%</div>
              <div className="text-xs text-muted-foreground">Meta Mensal</div>
            </div>
          </ProgressRing>
        </div>
        <div className="text-center">
          <ProgressRing progress={92}>
            <div className="text-center">
              <div className="text-2xl font-bold">92%</div>
              <div className="text-xs text-muted-foreground">Performance</div>
            </div>
          </ProgressRing>
        </div>
        <div className="text-center">
          <ProgressRing progress={68}>
            <div className="text-center">
              <div className="text-2xl font-bold">68%</div>
              <div className="text-xs text-muted-foreground">Satisfação</div>
            </div>
          </ProgressRing>
        </div>
        <div className="text-center">
          <ProgressRing progress={84}>
            <div className="text-center">
              <div className="text-2xl font-bold">84%</div>
              <div className="text-xs text-muted-foreground">Produtividade</div>
            </div>
          </ProgressRing>
        </div>
      </div>

      {/* Atividades Recentes */}
      <ActivitiesTable data={recentActivities} />

      {/* Permissões do Usuário */}
      <div className="bg-background border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Suas Permissões</h3>
        <div className="flex flex-wrap gap-2">
          {user.permissions.map((permission) => (
            <Badge key={permission} variant="outline">
              {permission}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}