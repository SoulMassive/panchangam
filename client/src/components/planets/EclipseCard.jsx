import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Compass, ShieldAlert, Eye } from 'lucide-react';
import { usePanchang } from '../../context/PanchangContext';
import CountdownTimer from './CountdownTimer';

export default function EclipseCard({ eclipse }) {
  const { language } = usePanchang();
  const isSolar = eclipse.type === 'solar';

  // Calculate Sutak start time
  const maxTime = new Date(`${eclipse.date}T${eclipse.maxEclipseUTC}Z`);
  const sutakTime = new Date(maxTime.getTime() - (eclipse.sutakHours || 12) * 60 * 60 * 1000);
  
  // Format dates
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const isFuture = new Date() < maxTime;

  return (
    <div className="bg-card-bg border border-[#F5A623] hover:border-[#8B1A00] rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4">
      
      {/* Top Banner (Dark Navy Accent for Eclipse Theme) */}
      <div className="bg-indigo-950 text-white rounded-xl p-4 space-y-2 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 opacity-10 flex items-center pr-4 pointer-events-none">
          <Globe className="w-24 h-24" />
        </div>
        <div className="flex justify-between items-center relative z-10">
          <span className="text-[9px] uppercase tracking-widest font-black bg-saffron-900 px-2 py-0.5 rounded text-gold">
            {eclipse.subtype} {eclipse.type}
          </span>
          {isFuture && (
            <span className="text-[9px] uppercase font-bold text-amber-300 flex items-center gap-1 animate-pulse">
              <ShieldAlert className="w-3 h-3" />
              <span>Upcoming</span>
            </span>
          )}
        </div>
        <h3 className="text-sm font-serif font-black tracking-wide text-amber-200">
          {isSolar ? 'Surya Grahan (सूर्य ग्रहण)' : 'Chandra Grahan (चन्द्र ग्रहण)'}
        </h3>
        <p className="text-[10px] text-indigo-200/90 font-medium">
          {formatDate(eclipse.date)}
        </p>
      </div>

      {/* Details list */}
      <div className="space-y-2 text-xs text-text-secondary">
        <div className="flex justify-between border-b border-border-color/30 pb-1.5">
          <span className="font-semibold flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-saffron-900" />
            <span>Tithi / तिथि</span>
          </span>
          <span className="font-bold text-text-primary">{eclipse.tithi}</span>
        </div>
        
        <div className="flex justify-between border-b border-border-color/30 pb-1.5">
          <span className="font-semibold flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-saffron-900" />
            <span>Zodiac Rashi</span>
          </span>
          <span className="font-bold text-text-primary">
            {isSolar ? `Sun in ${eclipse.sunRashi}` : `Moon in ${eclipse.moonRashi}`}
          </span>
        </div>

        <div className="flex justify-between border-b border-border-color/30 pb-1.5">
          <span className="font-semibold flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5 text-saffron-900" />
            <span>Sutak Begins</span>
          </span>
          <span className="font-bold text-red-600">
            {sutakTime.toLocaleTimeString(language === 'hi' ? 'hi-IN' : 'en-US', {
              hour: '2-digit',
              minute: '2-digit'
            })} ({eclipse.sutakHours}h before)
          </span>
        </div>

        <div className="flex flex-col space-y-1 pt-1">
          <span className="font-semibold flex items-center gap-1 text-[10px] text-text-secondary/60 uppercase tracking-wider">
            <Eye className="w-3.5 h-3.5 text-saffron-900" />
            <span>Visibility Regions</span>
          </span>
          <div className="flex flex-wrap gap-1">
            {eclipse.visibleRegions.map((r, idx) => (
              <span key={idx} className="bg-bg-secondary border border-border-color/40 px-2 py-0.5 rounded text-[10px] font-bold text-text-primary">
                {r}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Countdown or Details link */}
      <div className="pt-3 border-t border-border-color/60 flex items-center justify-between">
        {isFuture ? (
          <div className="scale-90 origin-left">
            <CountdownTimer targetDate={`${eclipse.date}T${eclipse.maxEclipseUTC}Z`} compact={true} />
          </div>
        ) : (
          <span className="text-[10px] text-text-secondary/50 italic">Grahan Completed</span>
        )}

        <Link
          to={`/planets/${isSolar ? 'solar-eclipse' : 'lunar-eclipse'}?date=${eclipse.date}`}
          className="px-3.5 py-1.5 bg-gradient-to-r from-saffron-900 to-amber-700 hover:from-saffron-950 hover:to-amber-800 text-gold text-[10px] font-black rounded-lg shadow-sm"
        >
          Details
        </Link>
      </div>

    </div>
  );
}

// Dummy SVG globe helper since Globe is not imported
function Globe(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}
