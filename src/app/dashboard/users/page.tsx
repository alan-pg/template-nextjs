import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Plus, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getUser } from '@/lib/dal';
import { ProtectedPage } from '@/components/auth/protected-page';

const mockUsers = [
  {
    id: '1',
    name: 'Administrador',
    email: 'admin@example.com',
    role: 'admin',
    status: 'Ativo',
    lastLogin: '2024-01-20 14:30',
  },
  {
    id: '2',
    name: 'Usuário',
    email: 'user@example.com',
    role: 'user',
    status: 'Ativo',
    lastLogin: '2024-01-20 12:15',
  },
  {
    id: '3',
    name: 'Visualizador',
    email: 'viewer@example.com',
    role: 'viewer',
    status: 'Inativo',
    lastLogin: '2024-01-18 09:45',
  },
];

export default async function UsersPage() {
  const user = await getUser();

  return (
    <ProtectedPage 
      user={user} 
      requiredPermissions={['users.manage']}
      fallbackPath="/dashboard"
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Gerenciamento de Usuários</h1>
            <p className="text-muted-foreground">
              Gerencie usuários e suas permissões no sistema
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Novo Usuário
          </Button>
        </div>

        <div className="grid gap-4">
          {mockUsers.map((userItem) => (
            <Card key={userItem.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                      <Users className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{userItem.name}</CardTitle>
                      <CardDescription>{userItem.email}</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={userItem.status === 'Ativo' ? 'default' : 'secondary'}>
                      {userItem.status}
                    </Badge>
                    <Button variant="outline" size="sm">
                      <Edit className="mr-2 h-4 w-4" />
                      Editar
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Excluir
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Função:</span>
                    <span className="ml-2 capitalize">{userItem.role}</span>
                  </div>
                  <div>
                    <span className="font-medium">Último Login:</span>
                    <span className="ml-2">{userItem.lastLogin}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {mockUsers.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Users className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">Nenhum usuário encontrado</h3>
              <p className="text-muted-foreground text-center">
                Não há usuários cadastrados no sistema.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </ProtectedPage>
  );
}