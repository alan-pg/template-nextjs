'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { generateToken, type User } from './auth';
import { ROLES } from './permissions';

// Mock users para demonstração
const MOCK_USERS = [
  {
    id: '1',
    email: 'admin@example.com',
    password: 'admin123',
    name: 'Administrador',
    role: 'admin',
  },
  {
    id: '2',
    email: 'user@example.com',
    password: 'user123',
    name: 'Usuário',
    role: 'user',
  },
  {
    id: '3',
    email: 'viewer@example.com',
    password: 'viewer123',
    name: 'Visualizador',
    role: 'viewer',
  },
];

export async function login(email: string, password: string) {
  // Validar credenciais
  const mockUser = MOCK_USERS.find(
    u => u.email === email && u.password === password
  );

  if (!mockUser) {
    return { success: false, error: 'Credenciais inválidas' };
  }

  // Buscar permissões do role
  const roleData = ROLES.find(r => r.id === mockUser.role);
  const permissions = roleData?.permissions || [];

  const user: User = {
    id: mockUser.id,
    email: mockUser.email,
    name: mockUser.name,
    role: mockUser.role,
    permissions,
  };

  // Gerar token
  const token = generateToken(user);

  // Definir cookie de sessão
  const cookieStore = await cookies();
  cookieStore.set('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 dias
    path: '/',
  });

  // Redirecionar para dashboard
  redirect('/dashboard');
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete('session');
  redirect('/login');
}