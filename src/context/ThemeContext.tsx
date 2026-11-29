import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeId = 'tomato-butter' | 'midnight-plum';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  tagline: string;
  palette: {
    primary: string;
    accent: string;
    background: string;
    secondary: string;
    text: string;
  };
}

export const THEMES: Record<ThemeId, ThemeConfig> = {
  'tomato-butter': {
    id: 'tomato-butter',
    name: 'Tomato & Butter',
    tagline: 'Warm, food-centric & welcoming',
    palette: {
      primary: '#B74332',
      accent: '#F2B544',
      background: '#FFF6DD',
      secondary: '#7C9A6D',
      text: '#342F29',
    },
  },
  'midnight-plum': {
    id: 'midnight-plum',
    name: 'Midnight Plum & Peach',
    tagline: 'Refined, modern & distinctive',
    palette: {
      primary: '#4C315B',
      accent: '#E9A58D',
      background: '#FFF4EA',
      secondary: '#C5A6D2',
      text: '#302A35',
    },
  },
};

const THEME_STORAGE_KEY = 'mealbridge_selected_theme_v1';

interface ThemeContextType {
  theme: ThemeId;
  themeConfig: ThemeConfig;
  setTheme: (theme: ThemeId) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeId>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeId;
      if (saved && (saved === 'tomato-butter' || saved === 'midnight-plum')) {
        return saved;
      }
    } catch {
      // Fallback
    }
    return 'tomato-butter';
  });

  const setTheme = (newTheme: ThemeId) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, newTheme);
    } catch (e) {
      console.warn('Could not persist theme choice to localStorage:', e);
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'tomato-butter' ? 'midnight-plum' : 'tomato-butter');
  };

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        themeConfig: THEMES[theme],
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
