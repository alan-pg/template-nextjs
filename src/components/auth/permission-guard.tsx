'use client';

import { User } from '@/lib/auth';
import { hasPermission } from '@/lib/permissions';

interface PermissionGuardProps {
  user: User;
  requiredPermissions?: string[];
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

export function PermissionGuard({ 
  user, 
  requiredPermissions, 
  fallback = null,
  children 
}: PermissionGuardProps) {
  if (!hasPermission(user.permissions, requiredPermissions)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}