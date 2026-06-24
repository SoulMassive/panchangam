import React, { useState, useEffect } from 'react';
import { usePanchang } from '../../context/PanchangContext';
import { Clock } from 'lucide-react';

export default function LiveClock() {
  const { selectedCity, language, timeFormat } = usePanchang();
  const [timeStr, setTimeStr] = useState('');
  const [dateStr, setDateStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        // Convert to selected city's timezone
        const optionsTime = {
          timeZone: selectedCity.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: timeFormat === '12h'
        };
        const optionsDate = {
          timeZone: selectedCity.timezone,
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        };

        const localTime = now.toLocaleTimeString(language === 'hi' ? 'hi-IN' : 'en-US', optionsTime);
        const localDate = now.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', optionsDate);

        setTimeStr(localTime);
        setDateStr(localDate);
      } catch (err) {
        // Fallback if timezone not supported by browser
        const now = new Date();
        setTimeStr(now.toLocaleTimeString());
        setDateStr(now.toLocaleDateString());
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [selectedCity, language, timeFormat]);

  return (
    <div className="flex items-center space-x-3 px-3 py-1.5 rounded-full bg-saffron-900/10 border border-saffron-900/20 text-saffron-900 dark:text-orange-400 text-xs sm:text-sm font-medium">
      <Clock className="w-4 h-4 animate-pulse text-saffron-900 dark:text-orange-400" />
      <div className="flex flex-col sm:flex-row sm:space-x-2">
        <span className="font-semibold tabular-nums">{timeStr}</span>
        <span className="hidden sm:inline opacity-40">|</span>
        <span className="opacity-90">{dateStr}</span>
        <span className="hidden md:inline opacity-40">|</span>
        <span className="hidden md:inline font-semibold">{language === 'hi' ? selectedCity.hindiName : selectedCity.name}</span>
      </div>
    </div>
  );
}
