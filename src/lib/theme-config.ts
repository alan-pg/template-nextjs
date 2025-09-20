export type LayoutType = 'default' | 'mini' | 'horizontal';
export type ThemeMode = 'light' | 'dark';
export type LayoutWidth = 'fluid' | 'container';
export type Direction = 'ltr' | 'rtl';
export type FontFamily = 'inter' | 'roboto' | 'poppins' | 'public-sans';

export interface ColorScheme {
  id: string;
  name: string;
  primary: string;
  primaryDark: string;
  secondary: string;
  accent: string;
  background: {
    light: string;
    dark: string;
  };
  surface: {
    light: string;
    dark: string;
  };
  text: {
    light: string;
    dark: string;
  };
  border: {
    light: string;
    dark: string;
  };
}

export interface ThemeConfig {
  layout: LayoutType;
  mode: ThemeMode;
  colorScheme: string;
  width: LayoutWidth;
  direction: Direction;
  fontFamily: FontFamily;
}

// Baseado nas imagens do painel de customização
export const COLOR_SCHEMES: ColorScheme[] = [
  {
    id: 'default',
    name: 'Default',
    primary: '#2563EB',
    primaryDark: '#1D4ED8',
    secondary: '#64748B',
    accent: '#3B82F6',
    background: {
      light: '#FFFFFF',
      dark: '#0F172A'
    },
    surface: {
      light: '#F8FAFC',
      dark: '#1E293B'
    },
    text: {
      light: '#0F172A',
      dark: '#F8FAFC'
    },
    border: {
      light: '#E2E8F0',
      dark: '#334155'
    }
  },
  {
    id: 'theme1',
    name: 'Theme 1',
    primary: '#3B82F6',
    primaryDark: '#2563EB',
    secondary: '#64748B',
    accent: '#60A5FA',
    background: {
      light: '#FFFFFF',
      dark: '#0F172A'
    },
    surface: {
      light: '#F8FAFC',
      dark: '#1E293B'
    },
    text: {
      light: '#0F172A',
      dark: '#F8FAFC'
    },
    border: {
      light: '#E2E8F0',
      dark: '#334155'
    }
  },
  {
    id: 'theme2',
    name: 'Theme 2',
    primary: '#7C3AED',
    primaryDark: '#6D28D9',
    secondary: '#64748B',
    accent: '#8B5CF6',
    background: {
      light: '#FFFFFF',
      dark: '#0F172A'
    },
    surface: {
      light: '#F8FAFC',
      dark: '#1E293B'
    },
    text: {
      light: '#0F172A',
      dark: '#F8FAFC'
    },
    border: {
      light: '#E2E8F0',
      dark: '#334155'
    }
  },
  {
    id: 'theme3',
    name: 'Theme 3',
    primary: '#10B981',
    primaryDark: '#059669',
    secondary: '#64748B',
    accent: '#34D399',
    background: {
      light: '#FFFFFF',
      dark: '#0F172A'
    },
    surface: {
      light: '#F8FAFC',
      dark: '#1E293B'
    },
    text: {
      light: '#0F172A',
      dark: '#F8FAFC'
    },
    border: {
      light: '#E2E8F0',
      dark: '#334155'
    }
  },
  {
    id: 'theme4',
    name: 'Theme 4',
    primary: '#0891B2',
    primaryDark: '#0E7490',
    secondary: '#64748B',
    accent: '#22D3EE',
    background: {
      light: '#FFFFFF',
      dark: '#0F172A'
    },
    surface: {
      light: '#F8FAFC',
      dark: '#1E293B'
    },
    text: {
      light: '#0F172A',
      dark: '#F8FAFC'
    },
    border: {
      light: '#E2E8F0',
      dark: '#334155'
    }
  },
  {
    id: 'theme5',
    name: 'Theme 5',
    primary: '#F59E0B',
    primaryDark: '#D97706',
    secondary: '#64748B',
    accent: '#FBBF24',
    background: {
      light: '#FFFFFF',
      dark: '#0F172A'
    },
    surface: {
      light: '#F8FAFC',
      dark: '#1E293B'
    },
    text: {
      light: '#0F172A',
      dark: '#F8FAFC'
    },
    border: {
      light: '#E2E8F0',
      dark: '#334155'
    }
  },
  {
    id: 'theme6',
    name: 'Theme 6',
    primary: '#0D9488',
    primaryDark: '#0F766E',
    secondary: '#64748B',
    accent: '#14B8A6',
    background: {
      light: '#FFFFFF',
      dark: '#0F172A'
    },
    surface: {
      light: '#F8FAFC',
      dark: '#1E293B'
    },
    text: {
      light: '#0F172A',
      dark: '#F8FAFC'
    },
    border: {
      light: '#E2E8F0',
      dark: '#334155'
    }
  },
  {
    id: 'theme7',
    name: 'Theme 7',
    primary: '#059669',
    primaryDark: '#047857',
    secondary: '#64748B',
    accent: '#10B981',
    background: {
      light: '#FFFFFF',
      dark: '#0F172A'
    },
    surface: {
      light: '#F8FAFC',
      dark: '#1E293B'
    },
    text: {
      light: '#0F172A',
      dark: '#F8FAFC'
    },
    border: {
      light: '#E2E8F0',
      dark: '#334155'
    }
  }
];

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  layout: 'default',
  mode: 'light',
  colorScheme: 'default',
  width: 'fluid',
  direction: 'ltr',
  fontFamily: 'inter'
};

export const FONT_FAMILIES = [
  { id: 'inter', name: 'Inter', class: 'font-inter' },
  { id: 'roboto', name: 'Roboto', class: 'font-roboto' },
  { id: 'poppins', name: 'Poppins', class: 'font-poppins' },
  { id: 'public-sans', name: 'Public Sans', class: 'font-public-sans' }
];