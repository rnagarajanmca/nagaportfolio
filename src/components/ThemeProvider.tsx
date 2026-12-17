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
    '--color-background': '#fafaf9',
    '--color-foreground': '#111827',
    '--color-muted': '#4b5563',
    '--color-muted-foreground': '#111827',
    '--color-accent': '#047857',
    '--color-accent-foreground': '#ffffff',
    '--color-accent-container': '#065f46',
    '--color-accent-container-foreground': '#a7f3d0',
    '--color-accent-soft': '#d1fae5',
    '--color-secondary': '#92400e',
    '--color-gold': '#92400e',
    '--color-highlight': '#92400e',
    '--color-surface': '#fafaf9',
    '--color-surface-strong': '#ededeb',
    '--color-card': '#ffffff',
    '--color-border': '#dde1dd',
    '--color-border-strong': '#8a968d',
    '--color-ring': '#047857',
    '--color-destructive': '#ba1a1a',
    '--color-success': '#047857',
    '--shadow-soft': '0 20px 60px -22px rgba(13, 17, 23, 0.18)',
  },
  dark: {
    '--color-background': '#0d1117',
    '--color-foreground': '#e6edf3',
    '--color-muted': '#8b949e',
    '--color-muted-foreground': '#e6edf3',
    '--color-accent': '#4ade80',
    '--color-accent-foreground': '#052e16',
    '--color-accent-container': '#166534',
    '--color-accent-container-foreground': '#a7f3d0',
    '--color-accent-soft': '#86efac',
    '--color-secondary': '#f5c97b',
    '--color-gold': '#f5c97b',
    '--color-highlight': '#f5c97b',
    '--color-surface': '#0d1117',
    '--color-surface-strong': '#151b23',
    '--color-card': '#161b22',
    '--color-border': '#283040',
    '--color-border-strong': '#5e6b62',
    '--color-ring': '#4ade80',
    '--color-destructive': '#ffb4ab',
    '--color-success': '#4ade80',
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
