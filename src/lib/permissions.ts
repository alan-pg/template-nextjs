export interface Permission {
  id: string;
  name: string;
  description: string;
}

export interface Role {
  id: string;
  name: string;
  permissions: string[];
}

export interface MenuItem {
  id: string;
  label: string;
  path: string;
  icon?: string;
  requiredPermissions?: string[];
  children?: MenuItem[];
}

// Definição de permissões padrão
export const PERMISSIONS: Permission[] = [
  { id: 'dashboard.view', name: 'View Dashboard', description: 'Pode visualizar o dashboard' },
  { id: 'reports.view', name: 'View Reports', description: 'Pode visualizar relatórios' },
  { id: 'reports.daily', name: 'Daily Reports', description: 'Acesso a relatórios diários' },
  { id: 'users.manage', name: 'Manage Users', description: 'Pode gerenciar usuários' },
  { id: 'settings.manage', name: 'Manage Settings', description: 'Pode gerenciar configurações' },
];

// Definição de roles padrão
export const ROLES: Role[] = [
  {
    id: 'admin',
    name: 'Administrator',
    permissions: ['dashboard.view', 'reports.view', 'reports.daily', 'users.manage', 'settings.manage'],
  },
  {
    id: 'user',
    name: 'User',
    permissions: ['dashboard.view', 'reports.view'],
  },
  {
    id: 'viewer',
    name: 'Viewer',
    permissions: ['dashboard.view'],
  },
];

// Menu estrutura com permissões
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/dashboard',
    icon: 'LayoutDashboard',
    requiredPermissions: ['dashboard.view'],
  },
  {
    id: 'reports',
    label: 'Relatórios',
    path: '/dashboard/reports',
    icon: 'FileText',
    requiredPermissions: ['reports.view'],
    children: [
      {
        id: 'reports-daily',
        label: 'Relatórios Diários',
        path: '/dashboard/reports/daily',
        requiredPermissions: ['reports.daily'],
      },
    ],
  },
  {
    id: 'users',
    label: 'Usuários',
    path: '/dashboard/users',
    icon: 'Users',
    requiredPermissions: ['users.manage'],
  },
  {
    id: 'settings',
    label: 'Configurações',
    path: '/dashboard/settings',
    icon: 'Settings',
    requiredPermissions: ['settings.manage'],
  },
];

export function hasPermission(userPermissions: string[], requiredPermissions?: string[]): boolean {
  if (!requiredPermissions || requiredPermissions.length === 0) return true;
  return requiredPermissions.some(permission => userPermissions.includes(permission));
}

export function filterMenuByPermissions(menuItems: MenuItem[], userPermissions: string[]): MenuItem[] {
  return menuItems.filter(item => {
    // Verifica se o usuário tem permissão para o item principal
    if (!hasPermission(userPermissions, item.requiredPermissions)) {
      return false;
    }

    // Se tem children, filtra os children também
    if (item.children) {
      const filteredChildren = filterMenuByPermissions(item.children, userPermissions);
      // Se não sobrou nenhum child após filtrar, remove o item pai também
      if (filteredChildren.length === 0) {
        return false;
      }
      // Atualiza os children filtrados
      item.children = filteredChildren;
    }

    return true;
  });
}