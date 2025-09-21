'use client';

import { useEffect, useState } from 'react';
import { User } from '@/lib/auth';
import { hasPermission } from '@/lib/permissions';

export function usePermissions(user: User | null) {
  const [permissions, setPermissions] = useState<string[]>([]);

  useEffect(() => {
    if (user) {
      setPermissions(user.permissions);
    } else {
      setPermissions([]);
    }
  }, [user]);

  const checkPermission = (requiredPermissions?: string[]): boolean => {
    return hasPermission(permissions, requiredPermissions);
  };

  const checkPermissions = (requiredPermissions?: string[]): boolean => {
    return checkPermission(requiredPermissions);
  };

  return {
    permissions,
    checkPermission,
    checkPermissions,
    hasPermission: checkPermission,
  };
}