'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User } from '@/lib/auth';
import { hasPermission } from '@/lib/permissions';

interface ProtectedPageProps {
  user: User;
  requiredPermissions?: string[];
  fallbackPath?: string;
  children: React.ReactNode;
}

export function ProtectedPage({ 
  user, 
  requiredPermissions, 
  fallbackPath = '/dashboard',
  children 
}: ProtectedPageProps) {
  const router = useRouter();

  useEffect(() => {
    if (!hasPermission(user.permissions, requiredPermissions)) {
      router.push(fallbackPath);
    }
  }, [user.permissions, requiredPermissions, fallbackPath, router]);

  // Se não tem permissão, não renderizar nada (enquanto redireciona)
  if (!hasPermission(user.permissions, requiredPermissions)) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-destructive mb-2">Acesso Negado</h2>
          <p className="text-muted-foreground">
            Você não tem permissão para acessar esta página.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}