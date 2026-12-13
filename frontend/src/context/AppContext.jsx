import { useEffect, useMemo, useState } from 'react';
import AppContext from './appContext.js';

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('habitflow-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('habitflow-theme', theme);
  }, [theme]);

  const value = useMemo(
    () => ({
      appName: 'HabitFlow',
      tagline: 'Personal Life Management System',
      user,
      setUser,
      theme,
      setTheme,
    }),
    [user, theme]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
