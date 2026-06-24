import React from 'react';
import { usePanchang } from '../../context/PanchangContext';
import { X, Settings, MapPin, Globe, Moon, Calendar, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cities } from '../../utils/cityData';

export default function SettingsPanel({ isOpen, onClose }) {
  const {
    selectedCity,
    setSelectedCity,
    language,
    setLanguage,
    theme,
    setTheme,
    calendarSystem,
    setCalendarSystem,
    timeFormat,
    setTimeFormat
  } = usePanchang();
  
  const { t } = useTranslation();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end font-sans">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
      />

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-card-bg border-l border-border-color h-full shadow-2xl flex flex-col p-6 animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-border-color">
          <div className="flex items-center space-x-2 text-saffron-900 dark:text-orange-400">
            <Settings className="w-5 h-5 animate-spin-slow" />
            <h2 className="text-lg font-bold">{t('settings')}</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-full hover:bg-saffron-900/10 text-text-primary/70 hover:text-text-primary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto py-6 space-y-6">
          
          {/* Location */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-semibold text-text-secondary">
              <MapPin className="w-4 h-4 text-saffron-900" />
              <span>{t('city')}</span>
            </label>
            <select
              value={selectedCity.id}
              onChange={(e) => {
                const found = cities.find(c => c.id === e.target.value);
                if (found) setSelectedCity(found);
              }}
              className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary text-sm focus:outline-none focus:ring-1 focus:ring-saffron-900"
            >
              {cities.map(city => (
                <option key={city.id} value={city.id}>
                  {language === 'hi' ? city.hindiName : city.name} ({city.country})
                </option>
              ))}
            </select>
          </div>

          {/* Language */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-semibold text-text-secondary">
              <Globe className="w-4 h-4 text-saffron-900" />
              <span>{t('language')}</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              {['en', 'hi'].map(lang => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`py-2 rounded-lg border text-sm font-medium transition-all ${language === lang ? 'border-saffron-900 bg-saffron-900/10 text-saffron-900' : 'border-border-color bg-bg-primary hover:bg-saffron-900/5'}`}
                >
                  {lang === 'en' ? 'English' : 'हिंदी'}
                </button>
              ))}
            </div>
          </div>

          {/* Theme */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-semibold text-text-secondary">
              <Moon className="w-4 h-4 text-saffron-900" />
              <span>{t('theme')}</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['light', 'dark', 'classic'].map(tKey => (
                <button
                  key={tKey}
                  onClick={() => setTheme(tKey)}
                  className={`py-2 rounded-lg border text-xs font-semibold capitalize transition-all ${theme === tKey ? 'border-saffron-900 bg-saffron-900/10 text-saffron-900' : 'border-border-color bg-bg-primary hover:bg-saffron-900/5'}`}
                >
                  {t(`${tKey}Mode`)}
                </button>
              ))}
            </div>
          </div>

          {/* Calendar System */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-semibold text-text-secondary">
              <Calendar className="w-4 h-4 text-saffron-900" />
              <span>{t('hinduCalendar')} System</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              {['amanta', 'purnimanta'].map(cal => (
                <button
                  key={cal}
                  onClick={() => setCalendarSystem(cal)}
                  className={`py-2 px-1 rounded-lg border text-xs font-medium transition-all ${calendarSystem === cal ? 'border-saffron-900 bg-saffron-900/10 text-saffron-900' : 'border-border-color bg-bg-primary hover:bg-saffron-900/5'}`}
                >
                  {t(cal)}
                </button>
              ))}
            </div>
          </div>

          {/* Time Format */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-semibold text-text-secondary">
              <Clock className="w-4 h-4 text-saffron-900" />
              <span>Time Format</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              {['12h', '24h'].map(tf => (
                <button
                  key={tf}
                  onClick={() => setTimeFormat(tf)}
                  className={`py-2 rounded-lg border text-sm font-medium transition-all ${timeFormat === tf ? 'border-saffron-900 bg-saffron-900/10 text-saffron-900' : 'border-border-color bg-bg-primary hover:bg-saffron-900/5'}`}
                >
                  {tf === '12h' ? t('twelveHour') : t('twentyFourHour')}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-border-color flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-saffron-900 text-white hover:bg-saffron-900/90 text-sm font-semibold transition-colors"
          >
            {t('save')}
          </button>
        </div>
      </div>
    </div>
  );
}
