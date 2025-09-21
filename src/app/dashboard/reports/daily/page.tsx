import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Download, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getUser } from '@/lib/dal';
import { ProtectedPage } from '@/components/auth/protected-page';

const dailyReports = [
  {
    date: '2024-01-20',
    title: 'Relatório de Vendas',
    description: 'Vendas do dia 20/01/2024',
    status: 'Concluído',
  },
  {
    date: '2024-01-19',
    title: 'Relatório de Usuários',
    description: 'Atividade de usuários do dia 19/01/2024',
    status: 'Concluído',
  },
  {
    date: '2024-01-18',
    title: 'Relatório de Performance',
    description: 'Métricas de performance do dia 18/01/2024',
    status: 'Processando',
  },
];

export default async function DailyReportsPage() {
  const user = await getUser();

  return (
    <ProtectedPage 
      user={user} 
      requiredPermissions={['reports.daily']}
      fallbackPath="/dashboard"
    >
      <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Relatórios Diários</h1>
          <p className="text-muted-foreground">
            Visualize e baixe relatórios diários do sistema
          </p>
        </div>
        <Button>
          <FileText className="mr-2 h-4 w-4" />
          Gerar Novo Relatório
        </Button>
      </div>

      <div className="grid gap-4">
        {dailyReports.map((report, index) => (
          <Card key={index}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <CardTitle className="text-lg">{report.title}</CardTitle>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      report.status === 'Concluído'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {report.status}
                  </span>
                  {report.status === 'Concluído' && (
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      Baixar
                    </Button>
                  )}
                </div>
              </div>
              <CardDescription>{report.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground">
                Data: {new Date(report.date).toLocaleDateString('pt-BR')}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {dailyReports.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">Nenhum relatório encontrado</h3>
            <p className="text-muted-foreground text-center">
              Não há relatórios diários disponíveis no momento.
            </p>
          </CardContent>
        </Card>
      )}
      </div>
    </ProtectedPage>
  );
}