'use client';

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from 'react';

type Theme = 'light' | 'dark';

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

const THEME_STORAGE_KEY = 'portfolio-theme';

const themeTokens: Record<Theme, Record<string, string>> = {
  light: {
    '--color-background': '#f7faf9',
    '--color-foreground': '#181c1c',
    '--color-muted': '#3f4947',
    '--color-muted-foreground': '#181c1c',
    '--color-accent': '#00433c',
    '--color-accent-foreground': '#ffffff',
    '--color-accent-container': '#0f5c53',
    '--color-accent-container-foreground': '#8ed2c6',
    '--color-accent-soft': '#90d3c7',
    '--color-secondary': '#904d00',
    '--color-gold': '#d97706',
    '--color-highlight': '#d97706',
    '--color-surface': '#f7faf9',
    '--color-surface-strong': '#ebeeed',
    '--color-card': '#ffffff',
    '--color-border': '#bec9c6',
    '--color-ring': '#00433c',
    '--color-destructive': '#ba1a1a',
    '--color-success': '#2e6b34',
    '--shadow-soft': '0 20px 60px -22px rgba(16, 20, 20, 0.18)',
  },
  dark: {
    '--color-background': '#101414',
    '--color-foreground': '#e0e3e2',
    '--color-muted': '#bec9c6',
    '--color-muted-foreground': '#e0e3e2',
    '--color-accent': '#90d3c7',
    '--color-accent-foreground': '#003731',
    '--color-accent-container': '#0f5c53',
    '--color-accent-container-foreground': '#8ed2c6',
    '--color-accent-soft': '#90d3c7',
    '--color-secondary': '#ffb77d',
    '--color-gold': '#ffb77d',
    '--color-highlight': '#ffb77d',
    '--color-surface': '#101414',
    '--color-surface-strong': '#1c2020',
    '--color-card': '#0b0f0f',
    '--color-border': '#3f4947',
    '--color-ring': '#90d3c7',
    '--color-destructive': '#ffb4ab',
    '--color-success': '#8ed2c6',
    '--shadow-soft': '0 20px 60px -20px rgba(0, 0, 0, 0.45)',
  },
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/* Theme lives in localStorage as the external store. useSyncExternalStore
   hydrates with the server snapshot ('dark', matching the SSR HTML) and
   re-renders to the stored value after mount — no mismatch, no
   setState-in-effect. */
const themeListeners = new Set<() => void>();

function subscribe(callback: () => void) {
  themeListeners.add(callback);
  window.addEventListener('storage', callback);
  return () => {
    themeListeners.delete(callback);
    window.removeEventListener('storage', callback);
  };
}

function getServerTheme(): Theme {
  return 'dark';
}

function getStoredTheme(): Theme {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function writeTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage unavailable (private mode, blocked site data) — theme still applies for this visit.
  }
  themeListeners.forEach((notify) => notify());
}

/* Runs before first paint (injected in layout.tsx <head>) so the stored
   theme is applied without a flash and without render-time localStorage
   reads, which would break hydration. Keep in sync with themeTokens. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t="dark"}var r=document.documentElement,s=r.style;r.dataset.theme=t;r.style.colorScheme=t;r.classList.toggle("dark",t==="dark");var T=${JSON.stringify(themeTokens)};var v=T[t];for(var k in v){s.setProperty(k,v[k])}}catch(e){}})();`;

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  root.classList.toggle('dark', theme === 'dark');

  const tokens = themeTokens[theme];
  Object.entries(tokens).forEach(([name, value]) => {
    root.style.setProperty(name, value);
  });
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getStoredTheme, getServerTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    writeTheme(getStoredTheme() === 'light' ? 'dark' : 'light');
  }, []);

  const value: ThemeContextType = {
    theme,
    toggleTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
