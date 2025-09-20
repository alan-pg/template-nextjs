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

    // Adicionar classe de transição para animações suaves
    root.style.setProperty('--theme-transition', 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)');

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

    // Definir CSS variables com transições
    const setColorProperty = (property: string, value: string) => {
      root.style.setProperty(property, value);
    };

    setColorProperty('--color-primary', currentScheme.primary);
    setColorProperty('--color-primary-dark', currentScheme.primaryDark);
    setColorProperty('--color-secondary', currentScheme.secondary);
    setColorProperty('--color-accent', currentScheme.accent);
    setColorProperty('--color-background', colors.background);
    setColorProperty('--color-surface', colors.surface);
    setColorProperty('--color-text', colors.text);
    setColorProperty('--color-border', colors.border);

    // Gradientes dinâmicos
    setColorProperty('--gradient-primary', `linear-gradient(135deg, ${currentScheme.primary} 0%, ${currentScheme.primaryDark} 100%)`);
    setColorProperty('--gradient-secondary', `linear-gradient(135deg, ${currentScheme.accent} 0%, ${currentScheme.primary} 100%)`);

    // Aplicar classe do modo escuro com animação
    const applyDarkMode = () => {
      if (config.mode === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    };

    // Pequeno delay para transições suaves do modo escuro
    setTimeout(applyDarkMode, 50);

    // Aplicar direção do texto
    root.dir = config.direction;

    // Aplicar classe da fonte
    const currentFontClasses = root.className.match(/font-[\w-]+/g) || [];
    currentFontClasses.forEach(cls => root.classList.remove(cls));
    root.classList.add(`font-${config.fontFamily}`);

    // Aplicar largura do layout
    if (config.width === 'container') {
      root.classList.add('container-layout');
    } else {
      root.classList.remove('container-layout');
    }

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