'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { login } from '@/lib/auth-actions';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(email, password);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao fazer login';
      setError(errorMessage);
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <Input
            id="email"
            type="email"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium">
            Senha
          </label>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && (
          <div className="text-sm text-red-600 bg-red-50 p-3 rounded">
            {error}
          </div>
        )}
        <Button 
          type="submit" 
          className="w-full" 
          disabled={loading}
        >
          {loading ? 'Entrando...' : 'Entrar'}
        </Button>
      </form>
      
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="text-sm text-gray-600">
          <p className="font-medium mb-3">Usuários de teste (clique para preencher):</p>
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => {
                setEmail('admin@example.com');
                setPassword('admin123');
              }}
              className="w-full text-left p-2 rounded bg-blue-50 hover:bg-blue-100 transition-colors"
            >
              <div className="text-xs">
                <span className="font-medium text-blue-800">Admin:</span> admin@example.com / admin123
              </div>
              <div className="text-xs text-blue-600 mt-1">Todas as permissões</div>
            </button>
            
            <button
              type="button"
              onClick={() => {
                setEmail('user@example.com');
                setPassword('user123');
              }}
              className="w-full text-left p-2 rounded bg-green-50 hover:bg-green-100 transition-colors"
            >
              <div className="text-xs">
                <span className="font-medium text-green-800">User:</span> user@example.com / user123
              </div>
              <div className="text-xs text-green-600 mt-1">Permissões básicas</div>
            </button>
            
            <button
              type="button"
              onClick={() => {
                setEmail('viewer@example.com');
                setPassword('viewer123');
              }}
              className="w-full text-left p-2 rounded bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <div className="text-xs">
                <span className="font-medium text-gray-800">Viewer:</span> viewer@example.com / viewer123
              </div>
              <div className="text-xs text-gray-600 mt-1">Apenas visualização</div>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}