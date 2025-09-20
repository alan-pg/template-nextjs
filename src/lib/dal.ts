import 'server-only';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { verifyToken, type User } from './auth';

// Cache para evitar múltiplas verificações na mesma request
const cache = new Map();

export async function verifySession(): Promise<User | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('session')?.value;

  if (!token) {
    return null;
  }

  // Verificar cache first
  if (cache.has(token)) {
    return cache.get(token);
  }

  try {
    const payload = verifyToken(token);
    if (!payload) {
      return null;
    }

    const user: User = {
      id: payload.userId,
      email: payload.email,
      name: payload.name,
      role: payload.role,
      permissions: payload.permissions,
    };

    // Cache o resultado
    cache.set(token, user);
    return user;
  } catch {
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