import React, { useState, useEffect, useRef } from 'react';
import { usePanchang } from '../../context/PanchangContext';
import { searchCities, cities } from '../../utils/cityData';
import { MapPin, Search, ChevronDown, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function CitySelector() {
  const { selectedCity, setSelectedCity, language } = usePanchang();
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredCities, setFilteredCities] = useState([]);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      // Show default top cities (first 10)
      setFilteredCities(cities.slice(0, 10));
    } else {
      setFilteredCities(searchCities(searchQuery));
    }
  }, [searchQuery]);

  // Click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (city) => {
    setSelectedCity(city);
    setSearchQuery('');
    setIsOpen(false);
  };

  return (
    <div className="relative z-50 font-sans" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-1.5 rounded-full border border-saffron-900/30 text-saffron-900 dark:text-orange-400 bg-white/50 dark:bg-card-bg/50 hover:bg-saffron-900/10 text-xs font-medium transition-all duration-200"
        id="city-selector-trigger"
      >
        <MapPin className="w-3.5 h-3.5 text-saffron-900 dark:text-orange-400" />
        <span>{language === 'hi' ? selectedCity.hindiName : selectedCity.name}</span>
        <ChevronDown className="w-3.5 h-3.5 opacity-60" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 rounded-xl border border-border-color bg-card-bg shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 solid-dropdown">
          <div className="p-3 border-b border-border-color">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-text-secondary/60" />
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-border-color bg-bg-primary text-text-primary text-sm focus:outline-none focus:ring-1 focus:ring-saffron-900"
                autoFocus
              />
            </div>
          </div>

          <div className="max-h-60 overflow-y-auto">
            {filteredCities.length > 0 ? (
              filteredCities.map((city) => (
                <button
                  key={city.id}
                  onClick={() => handleSelect(city)}
                  className={`w-full flex items-center justify-between px-4 py-2 text-left text-sm hover:bg-saffron-900/10 text-text-primary transition-colors ${selectedCity.id === city.id ? 'bg-saffron-900/5 font-semibold' : ''}`}
                >
                  <div className="flex flex-col">
                    <span>{language === 'hi' ? city.hindiName : city.name}</span>
                    <span className="text-[10px] text-text-secondary/70">
                      {city.state ? `${city.state}, ` : ''}{city.country}
                    </span>
                  </div>
                  {selectedCity.id === city.id && (
                    <Check className="w-4 h-4 text-saffron-900 dark:text-orange-400" />
                  )}
                </button>
              ))
            ) : (
              <div className="px-4 py-3 text-center text-xs text-text-secondary/60">
                No cities found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
