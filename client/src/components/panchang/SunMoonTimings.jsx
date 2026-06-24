import React from 'react';
import { Sun, Moon } from 'lucide-react';
import SunArcDiagram from './SunArcDiagram';
import { useTranslation } from 'react-i18next';

export default function SunMoonTimings({ sunrise, sunset, moonrise, moonset, timezone = "Asia/Kolkata" }) {
  const { t } = useTranslation();

  // Helper to format decimal hours
  const fmt = (dec) => {
    if (dec === null || dec === undefined) return "--:--";
    let h = Math.floor(dec);
    let m = Math.floor((dec - h) * 60);
    const ampm = h >= 12 ? 'PM' : 'AM';
    let h12 = h % 12;
    if (h12 === 0) h12 = 12;
    return `${h12.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')} ${ampm}`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
      {/* Sun Arc Diagram */}
      <div className="md:col-span-1 flex flex-col justify-between">
        <SunArcDiagram sunrise={sunrise} sunset={sunset} timezone={timezone} />
      </div>

      {/* Rise & Set Grid Cards */}
      <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Sun Timings Card */}
        <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs flex flex-col justify-between text-left">
          <div className="flex items-center space-x-2 text-saffron-950 font-bold border-b border-border-color/30 pb-2 mb-3">
            <Sun className="w-5 h-5 text-saffron-900 animate-spin-slow" />
            <h4 className="font-serif">Surya (Sun) Timings</h4>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm border-b border-border-color/10 pb-2">
              <span className="text-text-secondary/70">Sunrise (सूर्योदय)</span>
              <span className="font-bold text-text-primary text-base">{fmt(sunrise)}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-text-secondary/70">Sunset (सूर्यास्त)</span>
              <span className="font-bold text-text-primary text-base">{fmt(sunset)}</span>
            </div>
          </div>
        </div>

        {/* Moon Timings Card */}
        <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs flex flex-col justify-between text-left">
          <div className="flex items-center space-x-2 text-blue-900 font-bold border-b border-border-color/30 pb-2 mb-3">
            <Moon className="w-5 h-5 text-blue-500" />
            <h4 className="font-serif">Chandra (Moon) Timings</h4>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm border-b border-border-color/10 pb-2">
              <span className="text-text-secondary/70">Moonrise (चन्द्रोदय)</span>
              <span className="font-bold text-text-primary text-base">{fmt(moonrise)}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-text-secondary/70">Moonset (चन्द्रास्त)</span>
              <span className="font-bold text-text-primary text-base">{fmt(moonset)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
