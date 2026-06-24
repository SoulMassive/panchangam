import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import HoroscopeCard from '../components/horoscope/HoroscopeCard';

export default function HoroscopePage() {
  const location = useLocation();
  const isWeekly = location.pathname.includes('weekly');

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="border-b border-border-color/30 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-serif font-black text-text-primary">
            {isWeekly ? "Weekly Horoscope Forecast (साप्ताहिक राशिफल)" : "Daily Horoscope Forecast (दैनिक राशिफल)"}
          </h2>
          <p className="text-xs text-text-secondary mt-1">
            Check planetary transit predictions for your Rashi.
          </p>
        </div>

        {/* Daily/Weekly Toggle */}
        <div className="flex space-x-2 border border-border-color rounded-xl p-1 bg-card-bg shrink-0">
          <Link
            to="/horoscope/daily"
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${!isWeekly ? 'bg-saffron-900 text-white' : 'text-text-primary hover:bg-saffron-900/10'}`}
          >
            Daily
          </Link>
          <Link
            to="/horoscope/weekly"
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${isWeekly ? 'bg-saffron-900 text-white' : 'text-text-primary hover:bg-saffron-900/10'}`}
          >
            Weekly
          </Link>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-bg-secondary border border-border-color/40 text-xs text-text-secondary">
        {isWeekly 
          ? "Weekly forecasts combine cumulative lunar transits to outline career, love, and finance energies for the upcoming 7 days."
          : "Daily forecasts reflect the planetary transitions of Chandra (Moon) and Surya (Sun) on your birth moon sign."}
      </div>

      <HoroscopeCard />
    </div>
  );
}
