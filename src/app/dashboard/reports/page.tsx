import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, TrendingUp, Calendar, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getUser } from '@/lib/dal';
import { ProtectedPage } from '@/components/auth/protected-page';
import { PermissionGuard } from '@/components/auth/permission-guard';
import Link from 'next/link';

const reportTypes = [
  {
    id: 'sales',
    title: 'Relatórios de Vendas',
    description: 'Análise detalhada de vendas e faturamento',
    icon: TrendingUp,
    count: 12,
    lastGenerated: '2024-01-20',
  },
  {
    id: 'users',
    title: 'Relatórios de Usuários',
    description: 'Atividade e engajamento de usuários',
    icon: FileText,
    count: 8,
    lastGenerated: '2024-01-19',
  },
  {
    id: 'daily',
    title: 'Relatórios Diários',
    description: 'Métricas diárias do sistema',
    icon: Calendar,
    count: 30,
    lastGenerated: '2024-01-20',
    path: '/dashboard/reports/daily',
    requiredPermissions: ['reports.daily'],
  },
];

export default async function ReportsPage() {
  const user = await getUser();

  return (
    <ProtectedPage 
      user={user} 
      requiredPermissions={['reports.view']}
      fallbackPath="/dashboard"
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Relatórios</h1>
            <p className="text-muted-foreground">
              Acesse e gerencie todos os relatórios do sistema
            </p>
          </div>
          <Button>
            <FileText className="mr-2 h-4 w-4" />
            Novo Relatório
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reportTypes.map((reportType) => {
            const IconComponent = reportType.icon;
            
            const cardContent = (
              <Card key={reportType.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-lg bg-primary flex items-center justify-center">
                      <IconComponent className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{reportType.title}</CardTitle>
                      <CardDescription>{reportType.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">Total de relatórios:</span>
                      <span>{reportType.count}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">Último gerado:</span>
                      <span>{new Date(reportType.lastGenerated).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <div className="flex gap-2 pt-2">
                      {reportType.path ? (
                        <Link href={reportType.path} className="flex-1">
                          <Button className="w-full" size="sm">
                            Acessar
                          </Button>
                        </Link>
                      ) : (
                        <Button className="flex-1" size="sm">
                          Acessar
                        </Button>
                      )}
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );

            // Se tem permissões específicas, usar PermissionGuard
            if (reportType.requiredPermissions) {
              return (
                <PermissionGuard
                  key={reportType.id}
                  user={user}
                  requiredPermissions={reportType.requiredPermissions}
                >
                  {cardContent}
                </PermissionGuard>
              );
            }

            return cardContent;
          })}
        </div>

        {reportTypes.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">Nenhum relatório encontrado</h3>
              <p className="text-muted-foreground text-center">
                Não há relatórios disponíveis no momento.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </ProtectedPage>
  );
}