import React from 'react';
import { usePanchang } from '../../context/PanchangContext';

export default function LanguageSwitcher() {
  const { language, setLanguage } = usePanchang();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  return (
    <button
      onClick={toggleLanguage}
      className="px-3 py-1 rounded-full border border-saffron-900/30 text-saffron-900 dark:text-orange-400 hover:bg-saffron-900/10 text-xs font-semibold tracking-wider transition-all duration-200"
      id="lang-switcher-btn"
    >
      {language === 'en' ? 'HINDI' : 'ENGLISH'}
    </button>
  );
}
