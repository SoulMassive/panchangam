import React from 'react';
import { usePanchang } from '../../context/PanchangContext';
import { Sun, Moon, BookOpen } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function ThemeToggle() {
  const { theme, setTheme } = usePanchang();
  const { t } = useTranslation();

  const cycleTheme = () => {
    if (theme === 'light') {
      setTheme('classic');
    } else if (theme === 'classic') {
      setTheme('dark');
    } else {
      setTheme('light');
    }
  };

  return (
    <button
      onClick={cycleTheme}
      className="p-2 rounded-full hover:bg-saffron-900/10 dark:hover:bg-orange-500/10 border border-transparent hover:border-saffron-900/10 dark:hover:border-orange-500/20 text-saffron-900 dark:text-orange-400 transition-all duration-200"
      title={`${t('theme')}: ${theme}`}
      aria-label="Toggle Theme"
      id="theme-toggle-btn"
    >
      {theme === 'light' && <Sun className="w-5 h-5" />}
      {theme === 'classic' && <BookOpen className="w-5 h-5" />}
      {theme === 'dark' && <Moon className="w-5 h-5" />}
    </button>
  );
}
