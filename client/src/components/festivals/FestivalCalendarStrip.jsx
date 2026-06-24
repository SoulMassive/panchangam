import React, { useState, useEffect } from 'react';
import { usePanchang } from '../../context/PanchangContext';
import { getUpcomingFestivals } from '../../utils/data/festivalDB';
import { Calendar, Clock, ChevronRight } from 'lucide-react';

export default function FestivalCalendarStrip({ onSelectFestival }) {
  const { language, selectedCity } = usePanchang();
  const [upcoming, setUpcoming] = useState([]);

  useEffect(() => {
    const lat = selectedCity?.lat ?? 28.6139;
    const lng = selectedCity?.lng ?? 77.2090;
    const list = getUpcomingFestivals(new Date(), 10, lat, lng, 5.5);
    setUpcoming(list);
  }, [selectedCity]);

  if (upcoming.length === 0) return null;

  return (
    <div className="bg-card-bg border border-border-color rounded-2xl p-4 shadow-xs font-sans w-full space-y-3 print:hidden">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-black uppercase text-text-secondary tracking-widest flex items-center gap-1.5">
          <Calendar className="w-4 h-4 text-saffron-900" />
          Upcoming Festivals & Fasts
        </h4>
        <span className="text-[10px] text-text-secondary/50 flex items-center font-bold">
          Scroll for more <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
        </span>
      </div>

      {/* Horizontal Strip */}
      <div className="flex gap-4 overflow-x-auto pb-1.5 no-scrollbar scroll-smooth">
        {upcoming.map((fest, idx) => {
          const displayDate = fest.date instanceof Date 
            ? fest.date.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', { day: 'numeric', month: 'short' })
            : '';

          // Visual urgency color
          const getUrgencyClass = (days) => {
            if (days === 0) return 'bg-green-600 text-white animate-pulse';
            if (days <= 3) return 'bg-[var(--countdown-urgent)] text-white';
            if (days <= 7) return 'bg-[var(--countdown-soon)] text-white';
            return 'bg-[var(--countdown-normal)] text-white';
          };

          return (
            <div
              key={idx}
              onClick={() => onSelectFestival && onSelectFestival(fest)}
              className="flex-none w-44 rounded-xl border border-border-color/60 bg-bg-secondary/40 p-3 flex flex-col justify-between h-24 hover:border-saffron-900/40 hover:bg-bg-secondary transition-all cursor-pointer select-none"
            >
              <div className="space-y-1">
                <span className="text-[9px] text-text-secondary/60 font-mono block">
                  {displayDate}
                </span>
                <h5 className="text-xs font-bold text-text-primary line-clamp-1 truncate" title={language === 'hi' ? fest.nameHi : fest.name}>
                  {language === 'hi' ? fest.nameHi : fest.name}
                </h5>
              </div>

              <div className="flex justify-between items-center text-[9px] font-black uppercase mt-1">
                <span className={`px-2 py-0.5 rounded ${getUrgencyClass(fest.daysRemaining)}`}>
                  {fest.daysRemaining === 0 ? 'Today' : fest.daysRemaining === 1 ? '1 day left' : `${fest.daysRemaining} days`}
                </span>
                <Clock className="w-3.5 h-3.5 text-text-secondary/30" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
