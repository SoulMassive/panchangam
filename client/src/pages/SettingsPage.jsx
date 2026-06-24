import React from 'react';
import { usePanchang } from '../context/PanchangContext';
import { useTranslation } from 'react-i18next';
import { cities } from '../utils/cityData';
import { Settings, MapPin, Globe, Moon, Calendar, Clock, Check } from 'lucide-react';

export default function SettingsPage() {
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

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6 font-sans">
      <div className="border-b border-border-color/30 pb-4 flex items-center space-x-2 text-saffron-900">
        <Settings className="w-6 h-6 animate-spin-slow" />
        <h2 className="text-xl font-serif font-black text-text-primary">
          User Settings & Preferences (प्राथमिकताएं)
        </h2>
      </div>

      <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-6">
        
        {/* Default City */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-semibold text-text-secondary">
            <MapPin className="w-4 h-4 text-saffron-900" />
            <span>Default Location (City)</span>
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
            <span>System Language</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            {['en', 'hi'].map(lang => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`py-2.5 rounded-lg border text-sm font-semibold flex items-center justify-center space-x-2 transition-all ${language === lang ? 'border-saffron-900 bg-saffron-900/10 text-saffron-900' : 'border-border-color bg-bg-primary hover:bg-saffron-900/5'}`}
              >
                <span>{lang === 'en' ? 'English' : 'हिंदी'}</span>
                {language === lang && <Check className="w-4 h-4" />}
              </button>
            ))}
          </div>
        </div>

        {/* Theme */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-semibold text-text-secondary">
            <Moon className="w-4 h-4 text-saffron-900" />
            <span>Visual Theme</span>
          </label>
          <div className="grid grid-cols-3 gap-3">
            {['light', 'dark', 'classic'].map(tKey => (
              <button
                key={tKey}
                onClick={() => setTheme(tKey)}
                className={`py-2.5 rounded-lg border text-xs font-semibold capitalize flex items-center justify-center space-x-1.5 transition-all ${theme === tKey ? 'border-saffron-900 bg-saffron-900/10 text-saffron-900' : 'border-border-color bg-bg-primary hover:bg-saffron-900/5'}`}
              >
                <span>{t(`${tKey}Mode`)}</span>
                {theme === tKey && <Check className="w-3.5 h-3.5" />}
              </button>
            ))}
          </div>
        </div>

        {/* Calendar System */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-semibold text-text-secondary">
            <Calendar className="w-4 h-4 text-saffron-900" />
            <span>Panchang Calendar System</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            {['amanta', 'purnimanta'].map(cal => (
              <button
                key={cal}
                onClick={() => setCalendarSystem(cal)}
                className={`py-2.5 rounded-lg border text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${calendarSystem === cal ? 'border-saffron-900 bg-saffron-900/10 text-saffron-900' : 'border-border-color bg-bg-primary hover:bg-saffron-900/5'}`}
              >
                <span>{t(cal)}</span>
                {calendarSystem === cal && <Check className="w-3.5 h-3.5" />}
              </button>
            ))}
          </div>
        </div>

        {/* Time Format */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-semibold text-text-secondary">
            <Clock className="w-4 h-4 text-saffron-900" />
            <span>Clock Format</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            {['12h', '24h'].map(tf => (
              <button
                key={tf}
                onClick={() => setTimeFormat(tf)}
                className={`py-2.5 rounded-lg border text-sm font-semibold flex items-center justify-center space-x-1.5 transition-all ${timeFormat === tf ? 'border-saffron-900 bg-saffron-900/10 text-saffron-900' : 'border-border-color bg-bg-primary hover:bg-saffron-900/5'}`}
              >
                <span>{tf === '12h' ? t('twelveHour') : t('twentyFourHour')}</span>
                {timeFormat === tf && <Check className="w-4 h-4" />}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
