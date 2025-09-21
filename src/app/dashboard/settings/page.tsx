import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Settings, Save, Shield, Bell, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getUser } from '@/lib/dal';
import { ProtectedPage } from '@/components/auth/protected-page';

const settingsSections = [
  {
    id: 'security',
    title: 'Segurança',
    description: 'Configurações de segurança e autenticação',
    icon: Shield,
    settings: [
      { name: 'Autenticação de dois fatores', enabled: false },
      { name: 'Sessões simultâneas', enabled: true },
      { name: 'Logout automático', enabled: true },
    ],
  },
  {
    id: 'notifications',
    title: 'Notificações',
    description: 'Preferências de notificações do sistema',
    icon: Bell,
    settings: [
      { name: 'Email de alertas', enabled: true },
      { name: 'Notificações push', enabled: false },
      { name: 'Relatórios semanais', enabled: true },
    ],
  },
  {
    id: 'appearance',
    title: 'Aparência',
    description: 'Customização da interface do usuário',
    icon: Palette,
    settings: [
      { name: 'Modo escuro', enabled: false },
      { name: 'Sidebar compacta', enabled: false },
      { name: 'Animações', enabled: true },
    ],
  },
];

export default async function SettingsPage() {
  const user = await getUser();

  return (
    <ProtectedPage 
      user={user} 
      requiredPermissions={['settings.manage']}
      fallbackPath="/dashboard"
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Configurações</h1>
            <p className="text-muted-foreground">
              Gerencie as configurações do sistema
            </p>
          </div>
          <Button>
            <Save className="mr-2 h-4 w-4" />
            Salvar Alterações
          </Button>
        </div>

        <div className="grid gap-6">
          {settingsSections.map((section) => {
            const IconComponent = section.icon;
            return (
              <Card key={section.id}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
                      <IconComponent className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{section.title}</CardTitle>
                      <CardDescription>{section.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {section.settings.map((setting, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                        <span className="font-medium">{setting.name}</span>
                        <Button 
                          variant={setting.enabled ? "default" : "outline"} 
                          size="sm"
                        >
                          {setting.enabled ? 'Ativado' : 'Desativado'}
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {settingsSections.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Settings className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">Nenhuma configuração disponível</h3>
              <p className="text-muted-foreground text-center">
                Não há configurações disponíveis no momento.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </ProtectedPage>
  );
}