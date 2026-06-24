import React, { createContext, useContext, useState, useEffect } from 'react';
import i18n from '../locales/i18n';
import { getCityById } from '../utils/cityData';

const PanchangContext = createContext();

export function PanchangProvider({ children }) {
  // Load initial preferences from localStorage or defaults
  const [selectedCity, setSelectedCityState] = useState(() => {
    try {
      const saved = localStorage.getItem('panchang_city');
      if (saved && saved !== "undefined" && saved !== "null") {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.lat === 'number' && typeof parsed.lng === 'number') {
          return parsed;
        }
      }
      return getCityById('delhi');
    } catch (e) {
      return getCityById('delhi');
    }
  });

  const [language, setLanguageState] = useState(() => {
    return localStorage.getItem('i18nextLng') || 'en';
  });

  const [theme, setThemeState] = useState(() => {
    return localStorage.getItem('panchang_theme') || 'light';
  });

  const [calendarSystem, setCalendarSystemState] = useState(() => {
    return localStorage.getItem('panchang_calendar_system') || 'purnimanta';
  });

  const [timeFormat, setTimeFormatState] = useState(() => {
    return localStorage.getItem('panchang_time_format') || '12h';
  });

  const [userId] = useState(() => {
    let id = localStorage.getItem('panchang_user_id');
    if (!id) {
      id = 'user_' + Math.random().toString(36).substring(2, 11);
      localStorage.setItem('panchang_user_id', id);
    }
    return id;
  });

  // Sync theme changes with body class
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('dark', 'theme-classic');
    
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'classic') {
      root.classList.add('theme-classic');
    }
    localStorage.setItem('panchang_theme', theme);
    syncWithBackend({ theme });
  }, [theme]);

  // Sync language with i18n
  const setLanguage = (lang) => {
    setLanguageState(lang);
    i18n.changeLanguage(lang);
    localStorage.setItem('i18nextLng', lang);
    syncWithBackend({ language: lang });
  };

  const setSelectedCity = (city) => {
    setSelectedCityState(city);
    localStorage.setItem('panchang_city', JSON.stringify(city));
    syncWithBackend({ defaultCity: city });
  };

  const setCalendarSystem = (system) => {
    setCalendarSystemState(system);
    localStorage.setItem('panchang_calendar_system', system);
    syncWithBackend({ calendarSystem: system });
  };

  const setTimeFormat = (format) => {
    setTimeFormatState(format);
    localStorage.setItem('panchang_time_format', format);
    syncWithBackend({ timeFormat: format });
  };

  // Sync settings with Backend API
  const syncWithBackend = async (updates) => {
    try {
      await fetch('http://localhost:5000/api/preferences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          ...updates
        })
      });
    } catch (err) {
      // Fail silently if server is offline (fallback to localStorage-only operation)
      console.log('Server offline. Preference updates saved locally.');
    }
  };

  // Check Geolocation permission on first visit
  useEffect(() => {
    const hasPrompted = localStorage.getItem('panchang_geo_prompted');
    if (!hasPrompted && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          
          // Simple reverse lookup mock or set as "Current Location"
          const geoCity = {
            id: "current_location",
            name: "Current Location",
            hindiName: "वर्तमान स्थान",
            lat: parseFloat(lat.toFixed(4)),
            lng: parseFloat(lng.toFixed(4)),
            timezone: "Asia/Kolkata", // default to Indian timezone offset or calculate based on standard offsets
            country: ""
          };
          setSelectedCity(geoCity);
          localStorage.setItem('panchang_geo_prompted', 'true');
        },
        (error) => {
          console.warn("Geolocation permission denied. Using default city.");
          localStorage.setItem('panchang_geo_prompted', 'true');
        }
      );
    }
  }, []);

  // Fetch initial preferences from backend if database connected
  useEffect(() => {
    const fetchPrefs = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/preferences/${userId}`);
        const data = await res.json();
        if (data.success && !data.isNew) {
          const prefs = data.preferences;
          if (prefs.defaultCity && typeof prefs.defaultCity.lat === 'number' && typeof prefs.defaultCity.lng === 'number') {
            setSelectedCityState(prefs.defaultCity);
          }
          if (prefs.language) {
            setLanguageState(prefs.language);
            i18n.changeLanguage(prefs.language);
          }
          if (prefs.theme) setThemeState(prefs.theme);
          if (prefs.calendarSystem) setCalendarSystemState(prefs.calendarSystem);
          if (prefs.timeFormat) setTimeFormatState(prefs.timeFormat);
        }
      } catch (err) {
        console.log('Could not fetch preferences from server. Using local cache.');
      }
    };
    fetchPrefs();
  }, [userId]);

  return (
    <PanchangContext.Provider value={{
      selectedCity,
      setSelectedCity,
      language,
      setLanguage,
      theme,
      setTheme: setThemeState,
      calendarSystem,
      setCalendarSystem,
      timeFormat,
      setTimeFormat
    }}>
      {children}
    </PanchangContext.Provider>
  );
}

export function usePanchang() {
  return useContext(PanchangContext);
}
