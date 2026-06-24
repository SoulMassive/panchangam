import React, { useState } from 'react';
import { getParanaTime } from '../../utils/calculations/vrat';
import { Clock, HelpCircle, AlertCircle, Compass } from 'lucide-react';

export default function PaRanaCalculator() {
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [selectedCity, setSelectedCity] = useState('delhi');
  const [result, setResult] = useState(null);

  const cities = {
    delhi: { name: 'New Delhi', lat: 28.6139, lng: 77.2090 },
    mumbai: { name: 'Mumbai', lat: 19.0760, lng: 72.8777 },
    kolkata: { name: 'Kolkata', lat: 22.5726, lng: 88.3639 },
    chennai: { name: 'Chennai', lat: 13.0827, lng: 80.2707 },
    bangalore: { name: 'Bengaluru', lat: 12.9716, lng: 77.5946 },
    hyderabad: { name: 'Hyderabad', lat: 17.3850, lng: 78.4867 }
  };

  const handleCalculate = () => {
    if (!selectedDate) return;
    const dateObj = new Date(selectedDate);
    const city = cities[selectedCity];
    const data = getParanaTime(dateObj, city.lat, city.lng);
    setResult(data);
  };

  return (
    <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm font-sans space-y-4">
      <div>
        <h3 className="font-serif font-black text-sm text-saffron-900 flex items-center gap-1.5">
          <Clock className="w-5 h-5 text-saffron-900" />
          Ekadashi Parana Window Calculator
        </h3>
        <p className="text-[10px] text-text-secondary mt-0.5">
          Determine the precise minute-by-minute window to break your Ekadashi fast.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        {/* Date Input */}
        <div className="space-y-1.5">
          <label htmlFor="p-date" className="font-bold text-text-secondary">Ekadashi Date:</label>
          <input
            id="p-date"
            type="date"
            value={selectedDate}
            onChange={(e) => {
              setSelectedDate(e.target.value);
              setResult(null);
            }}
            className="w-full px-3 py-2 rounded-xl border border-border-color bg-bg-secondary text-text-primary focus:outline-none"
          />
        </div>

        {/* City Input */}
        <div className="space-y-1.5">
          <label htmlFor="p-city" className="font-bold text-text-secondary">Select City:</label>
          <select
            id="p-city"
            value={selectedCity}
            onChange={(e) => {
              setSelectedCity(e.target.value);
              setResult(null);
            }}
            className="w-full px-3 py-2 rounded-xl border border-border-color bg-bg-secondary text-text-primary focus:outline-none"
          >
            {Object.keys(cities).map(key => (
              <option key={key} value={key}>{cities[key].name}</option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={handleCalculate}
        className="w-full py-2 bg-saffron-900 text-gold rounded-xl text-xs font-bold shadow-xs hover:bg-saffron-950 transition-all uppercase tracking-wider"
      >
        Calculate Parana Window
      </button>

      {result && (
        <div className="space-y-3 pt-2">
          {/* Result box */}
          <div className="bg-[#E8F5E9] dark:bg-[#1A2E1C] border border-[#81C784] rounded-xl p-4 text-center space-y-1">
            <span className="text-[10px] text-green-800 dark:text-green-300 uppercase font-black tracking-wider flex items-center justify-center gap-1">
              <Compass className="w-4 h-4" />
              Auspicious Parana Window
            </span>
            <h4 className="text-xl font-bold text-green-900 dark:text-green-200 font-mono tracking-tight">
              {result.start} to {result.end}
            </h4>
            <p className="text-[10px] text-green-700 dark:text-green-400 italic">
              (Calculated for {cities[selectedCity].name} timezone)
            </p>
          </div>

          {/* Description / Warn notes */}
          <div className="bg-bg-secondary p-3 rounded-xl border border-border-color text-[11px] leading-relaxed text-text-secondary flex gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-saffron-900 mt-0.5" />
            <p>{result.note}</p>
          </div>
        </div>
      )}
    </div>
  );
}
