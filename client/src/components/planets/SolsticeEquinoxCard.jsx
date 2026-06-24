import React from 'react';
import { Sun, Moon, Calendar, Clock } from 'lucide-react';
import { usePanchang } from '../../context/PanchangContext';

export default function SolsticeEquinoxCard({
  type,
  date,
  time,
  city,
  dayLengthMinutes = 720, // default 12 hours
  declination = -23.5,
  sunrise = "06:15",
  sunset = "18:15",
  significance
}) {
  const { language } = usePanchang();
  const isSummer = type === 'summer';
  
  // Calculate day and night lengths in hours & minutes
  const dayHours = Math.floor(dayLengthMinutes / 60);
  const dayMins = dayLengthMinutes % 60;
  const nightLengthMinutes = 1440 - dayLengthMinutes;
  const nightHours = Math.floor(nightLengthMinutes / 60);
  const nightMins = nightLengthMinutes % 60;

  // Percentage for SVG rendering
  const dayPercent = (dayLengthMinutes / 1440) * 100;
  const nightPercent = 100 - dayPercent;

  return (
    <div className="bg-card-bg border border-[#F5A623] rounded-3xl p-6 shadow-sm space-y-6">
      
      {/* Solstice Header info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border-color pb-4">
        <div className="space-y-1">
          <span className="px-2.5 py-0.5 rounded-full bg-saffron-900/10 text-saffron-900 text-[10px] font-black uppercase tracking-wider">
            {isSummer ? 'Summer Solstice / ग्रीष्म संक्रांति' : 'Winter Solstice / शीत संक्रांति'}
          </span>
          <h2 className="text-xl font-serif font-black text-text-primary">
            {isSummer ? 'Longest Day of the Year' : 'Shortest Day of the Year'}
          </h2>
          <p className="text-xs text-text-secondary/80">
            For location: <strong className="text-text-primary">{city?.name || 'User City'}</strong>
          </p>
        </div>

        <div className="text-right space-y-1">
          <div className="text-xs font-bold text-text-primary flex items-center justify-end gap-1">
            <Calendar className="w-3.5 h-3.5 text-saffron-900" />
            <span>{new Date(date).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', { dateStyle: 'long' })}</span>
          </div>
          <div className="text-xs text-text-secondary/70 flex items-center justify-end gap-1">
            <Clock className="w-3.5 h-3.5 text-saffron-900" />
            <span>at {time} UTC</span>
          </div>
        </div>
      </div>

      {/* Sun Declination & Sun path metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-3 bg-bg-secondary rounded-2xl border border-border-color/40 text-center">
          <span className="text-[10px] text-text-secondary/60 uppercase font-bold tracking-wider">Declination</span>
          <div className="text-base font-black text-saffron-900 font-mono mt-1">
            {declination > 0 ? `+${declination}°` : `${declination}°`}
          </div>
        </div>
        <div className="p-3 bg-bg-secondary rounded-2xl border border-border-color/40 text-center">
          <span className="text-[10px] text-text-secondary/60 uppercase font-bold tracking-wider">Sunrise</span>
          <div className="text-base font-black text-text-primary font-mono mt-1">{sunrise}</div>
        </div>
        <div className="p-3 bg-bg-secondary rounded-2xl border border-border-color/40 text-center">
          <span className="text-[10px] text-text-secondary/60 uppercase font-bold tracking-wider">Sunset</span>
          <div className="text-base font-black text-text-primary font-mono mt-1">{sunset}</div>
        </div>
        <div className="p-3 bg-bg-secondary rounded-2xl border border-border-color/40 text-center">
          <span className="text-[10px] text-text-secondary/60 uppercase font-bold tracking-wider">Daylight</span>
          <div className="text-base font-black text-saffron-900 font-mono mt-1">
            {dayHours}h {dayMins}m
          </div>
        </div>
      </div>

      {/* Visual day vs night comparison */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-saffron-900 dark:text-orange-400">
          Day / Night Length Ratio vs Equinox
        </h3>
        
        <div className="space-y-3 bg-bg-secondary p-4 rounded-2xl border border-border-color/30">
          {/* Solstice Day Bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-bold text-text-secondary">
              <span>Solstice Day ({dayHours}h {dayMins}m / {nightHours}h {nightMins}m)</span>
              <span className="text-saffron-900">Day: {dayPercent.toFixed(1)}% | Night: {nightPercent.toFixed(1)}%</span>
            </div>
            
            <svg width="100%" height="20" className="rounded-md overflow-hidden">
              <rect x="0" y="0" width={`${dayPercent}%`} height="20" fill="#F5A623" />
              <rect x={`${dayPercent}%`} y="0" width={`${nightPercent}%`} height="20" fill="#1C120C" />
              {/* Text overlays */}
              <text x="8" y="14" fill="#2C1810" fontSize="10" fontWeight="bold">Daylight</text>
              <text x="100%" dx="-8" y="14" fill="#D7C4BB" fontSize="10" fontWeight="bold" textAnchor="end">Darkness</text>
            </svg>
          </div>

          {/* Equinox Baseline Bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-bold text-text-secondary">
              <span>Equinox Baseline (12h 00m / 12h 00m)</span>
              <span>Day: 50.0% | Night: 50.0%</span>
            </div>
            
            <svg width="100%" height="20" className="rounded-md overflow-hidden opacity-50">
              <rect x="0" y="0" width="50%" height="20" fill="#F5A623" />
              <rect x="50%" y="0" width="50%" height="20" fill="#1C120C" />
              <text x="8" y="14" fill="#2C1810" fontSize="10" fontWeight="bold">12 Hours</text>
              <text x="100%" dx="-8" y="14" fill="#D7C4BB" fontSize="10" fontWeight="bold" textAnchor="end">12 Hours</text>
            </svg>
          </div>
        </div>
      </div>

      {/* Cultural significance */}
      {significance && (
        <div className="bg-[#FFF8E7] dark:bg-[#1E140C] border border-[#F5A623]/20 rounded-2xl p-5 space-y-2">
          <h4 className="text-xs font-bold text-saffron-900 dark:text-orange-400 uppercase tracking-widest">
            Vedic Astrology Significance / ज्योतिष महत्व
          </h4>
          <p className="text-xs sm:text-sm leading-relaxed text-text-secondary">
            {significance}
          </p>
        </div>
      )}

    </div>
  );
}
