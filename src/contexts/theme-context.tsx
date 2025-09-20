'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { ThemeConfig, DEFAULT_THEME_CONFIG, COLOR_SCHEMES, ColorScheme } from '@/lib/theme-config';

interface ThemeContextType {
  config: ThemeConfig;
  updateConfig: (updates: Partial<ThemeConfig>) => void;
  currentColorScheme: ColorScheme;
  resetToDefault: () => void;
  isCustomizerOpen: boolean;
  setCustomizerOpen: (open: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

const STORAGE_KEY = 'mantis-theme-config';

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [config, setConfig] = useState<ThemeConfig>(DEFAULT_THEME_CONFIG);
  const [isCustomizerOpen, setCustomizerOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Carregar configuração do localStorage na inicialização
  useEffect(() => {
    const savedConfig = localStorage.getItem(STORAGE_KEY);
    if (savedConfig) {
      try {
        const parsed = JSON.parse(savedConfig);
        setConfig({ ...DEFAULT_THEME_CONFIG, ...parsed });
      } catch (error) {
        console.warn('Failed to parse saved theme config:', error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Salvar configuração no localStorage quando mudar
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    }
  }, [config, isLoaded]);

  // Aplicar CSS variables quando a configuração mudar
  useEffect(() => {
    if (!isLoaded) return;

    const currentScheme = COLOR_SCHEMES.find(scheme => scheme.id === config.colorScheme) || COLOR_SCHEMES[0];
    const root = document.documentElement;

    // Aplicar cores baseadas no modo
    const colors = config.mode === 'dark' 
      ? {
          background: currentScheme.background.dark,
          surface: currentScheme.surface.dark,
          text: currentScheme.text.dark,
          border: currentScheme.border.dark
        }
      : {
          background: currentScheme.background.light,
          surface: currentScheme.surface.light,
          text: currentScheme.text.light,
          border: currentScheme.border.light
        };

    // Definir CSS variables
    root.style.setProperty('--color-primary', currentScheme.primary);
    root.style.setProperty('--color-primary-dark', currentScheme.primaryDark);
    root.style.setProperty('--color-secondary', currentScheme.secondary);
    root.style.setProperty('--color-accent', currentScheme.accent);
    root.style.setProperty('--color-background', colors.background);
    root.style.setProperty('--color-surface', colors.surface);
    root.style.setProperty('--color-text', colors.text);
    root.style.setProperty('--color-border', colors.border);

    // Aplicar classe do modo escuro
    if (config.mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    // Aplicar direção do texto
    root.dir = config.direction;

    // Aplicar classe da fonte
    root.className = root.className.replace(/font-\w+/g, '');
    root.classList.add(`font-${config.fontFamily}`);

  }, [config, isLoaded]);

  const updateConfig = (updates: Partial<ThemeConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }));
  };

  const resetToDefault = () => {
    setConfig(DEFAULT_THEME_CONFIG);
  };

  const currentColorScheme = COLOR_SCHEMES.find(scheme => scheme.id === config.colorScheme) || COLOR_SCHEMES[0];

  const value: ThemeContextType = {
    config,
    updateConfig,
    currentColorScheme,
    resetToDefault,
    isCustomizerOpen,
    setCustomizerOpen
  };

  // Não renderizar até carregar a configuração
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}