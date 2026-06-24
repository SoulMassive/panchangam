import React, { useState } from 'react';
import { Calendar, MapPin, Sparkles, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { cities, searchCities } from '../../utils/cityData';

export default function MuhuratSearchForm({ purpose, onSubmit, loading }) {
  const [fromDate, setFromDate] = useState(new Date().toISOString().split('T')[0]);
  const [toDate, setToDate] = useState(() => {
    const nextMonth = new Date();
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    return nextMonth.toISOString().split('T')[0];
  });
  
  const [citySearch, setCitySearch] = useState('');
  const [selectedCityState, setSelectedCityState] = useState(cities[0]); // default New Delhi
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  
  // Advanced options state
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [minDuration, setMinDuration] = useState('1'); // 1 hour
  const [excludeKharmas, setExcludeKharmas] = useState(true);

  const handleCitySearch = (e) => {
    const val = e.target.value;
    setCitySearch(val);
    if (val.trim()) {
      setSearchResults(searchCities(val));
      setShowCityDropdown(true);
    } else {
      setSearchResults([]);
      setShowCityDropdown(false);
    }
  };

  const selectCity = (city) => {
    setSelectedCityState(city);
    setCitySearch('');
    setShowCityDropdown(false);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      fromDate: new Date(fromDate),
      toDate: new Date(toDate),
      city: selectedCityState,
      birthDate,
      birthTime,
      birthPlace,
      minDuration: Number(minDuration),
      excludeKharmas
    });
  };

  return (
    <form onSubmit={handleFormSubmit} className="bg-card-bg border border-border-color rounded-3xl p-5 sm:p-6 shadow-sm space-y-4 font-sans text-xs">
      
      {/* 2-Column Base Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Date From */}
        <div className="flex flex-col gap-1.5">
          <label className="font-bold text-text-secondary uppercase tracking-wider flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-saffron-900" />
            From Date
          </label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-border-color bg-bg-primary text-text-primary text-xs focus:outline-none focus:ring-1 focus:ring-saffron-900"
          />
        </div>

        {/* Date To */}
        <div className="flex flex-col gap-1.5">
          <label className="font-bold text-text-secondary uppercase tracking-wider flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-saffron-900" />
            To Date
          </label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-border-color bg-bg-primary text-text-primary text-xs focus:outline-none focus:ring-1 focus:ring-saffron-900"
          />
        </div>

        {/* Search City */}
        <div className="flex flex-col gap-1.5 relative">
          <label className="font-bold text-text-secondary uppercase tracking-wider flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-saffron-900" />
            Target City
          </label>
          <input
            type="text"
            placeholder={`${selectedCityState.name}, ${selectedCityState.country}`}
            value={citySearch}
            onChange={handleCitySearch}
            className="px-3.5 py-2.5 rounded-xl border border-border-color bg-bg-primary text-text-primary text-xs focus:outline-none focus:ring-1 focus:ring-saffron-900 placeholder:text-text-primary"
          />
          
          {showCityDropdown && searchResults.length > 0 && (
            <div className="absolute top-16 left-0 right-0 bg-card-bg border border-border-color rounded-2xl shadow-xl z-50 p-2 max-h-48 overflow-y-auto space-y-1">
              {searchResults.map(c => (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => selectCity(c)}
                  className="w-full text-left px-3 py-2 hover:bg-saffron-900/10 rounded-xl transition-colors font-medium text-text-primary flex justify-between"
                >
                  <span>{c.name}, {c.state}</span>
                  <span className="text-[10px] text-text-secondary/70">{c.country}</span>
                </button>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Advanced Toggle */}
      <div className="border-t border-border-color/20 pt-2">
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex items-center space-x-1.5 text-xs text-saffron-900 font-bold hover:underline"
        >
          <Filter className="w-3.5 h-3.5" />
          <span>Advanced Birth details (Optional)</span>
          {showAdvanced ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {showAdvanced && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-border-color/10 mt-3 animate-in fade-in duration-200">
            {/* Birth Date */}
            <div className="flex flex-col gap-1.5">
              <label className="font-semibold text-text-secondary uppercase">Birth Date</label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="px-3 py-2 rounded-xl border border-border-color bg-bg-primary text-text-primary text-xs"
              />
            </div>

            {/* Birth Time */}
            <div className="flex flex-col gap-1.5">
              <label className="font-semibold text-text-secondary uppercase">Birth Time</label>
              <input
                type="time"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                className="px-3 py-2 rounded-xl border border-border-color bg-bg-primary text-text-primary text-xs"
              />
            </div>

            {/* Minimum duration */}
            <div className="flex flex-col gap-1.5">
              <label className="font-semibold text-text-secondary uppercase">Min Muhurat duration</label>
              <select
                value={minDuration}
                onChange={(e) => setMinDuration(e.target.value)}
                className="px-3 py-2 rounded-xl border border-border-color bg-bg-primary text-text-primary text-xs font-bold"
              >
                <option value="0.5">30 Minutes</option>
                <option value="1">1 Hour</option>
                <option value="2">2 Hours</option>
                <option value="4">4 Hours</option>
              </select>
            </div>
            
            {/* Checkboxes */}
            <div className="sm:col-span-3 flex items-center space-x-3 pt-2">
              <label className="flex items-center space-x-2 cursor-pointer font-semibold text-text-secondary">
                <input
                  type="checkbox"
                  checked={excludeKharmas}
                  onChange={(e) => setExcludeKharmas(e.target.checked)}
                  className="rounded border-border-color text-saffron-900 focus:ring-saffron-900"
                />
                <span>Exclude Kharmas (Sun in Dhanu/Meena) & Adhik Maas</span>
              </label>
            </div>
          </div>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center space-x-2 py-3 rounded-2xl bg-saffron-900 text-gold text-xs font-bold hover:bg-saffron-850 hover:shadow-md transition-all duration-200"
      >
        {loading ? (
          <>
            <span className="animate-spin text-sm">🕉️</span>
            <span>Calculating Almanac Vectors...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            <span>Search Auspicious {purpose} Muhurats</span>
          </>
        )}
      </button>

    </form>
  );
}
