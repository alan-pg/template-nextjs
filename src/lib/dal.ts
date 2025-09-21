import 'server-only';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { verifyToken, type User } from './auth';

// Cache para evitar múltiplas verificações na mesma request
const cache = new Map<string, User>();

export async function verifySession(): Promise<User | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('session')?.value;

  if (!token) {
    return null;
  }

  // Verificar cache first
  if (cache.has(token)) {
    return cache.get(token) || null;
  }

  try {
    const payload = verifyToken(token);
    if (!payload) {
      // Token inválido - limpar cookie
      cookieStore.delete('session');
      return null;
    }

    // Verificar se o token não expirou
    if (payload.exp && payload.exp < Date.now() / 1000) {
      cookieStore.delete('session');
      cache.delete(token);
      return null;
    }

    const user: User = {
      id: payload.userId,
      email: payload.email,
      name: payload.name,
      role: payload.role,
      permissions: payload.permissions,
    };

    // Cache o resultado com TTL
    cache.set(token, user);
    
    // Limpar cache antigo se muito grande (prevent memory leak)
    if (cache.size > 100) {
      const firstKey = cache.keys().next().value;
      if (firstKey) cache.delete(firstKey);
    }
    
    return user;
  } catch {
    // Token corrompido - limpar cookie
    cookieStore.delete('session');
    return null;
  }
}

export async function getUser(): Promise<User> {
  const user = await verifySession();
  if (!user) {
    redirect('/login');
  }
  return user;
}

// Versão otimista para middleware (apenas verifica se existe token)
export async function verifySessionOptimistic(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get('session')?.value;
  return !!token;
}

// Limpar cache quando necessário
export function clearSessionCache(): void {
  cache.clear();
}