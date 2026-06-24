import React, { useState, useEffect } from 'react';
import { usePanchang } from '../../context/PanchangContext';
import { getDailyPanchang, formatDecimalHours } from '../../utils/calculations/panchangCalc';
import { getChoghadiyaSlots } from '../../utils/calculations/muhurat';
import { Zap, Clock, ArrowRight } from 'lucide-react';

export default function ChoghadiyaStrip() {
  const { selectedCity, language } = usePanchang();
  const [currentSlot, setCurrentSlot] = useState(null);
  const [nextSlot, setNextSlot] = useState(null);

  useEffect(() => {
    const calculateCurrentSlots = () => {
      const today = new Date();
      const lat = selectedCity?.lat ?? 28.6139;
      const lng = selectedCity?.lng ?? 77.2090;
      const p = getDailyPanchang(today, lat, lng, 5.5);
      const slots = getChoghadiyaSlots(p.sunrise, p.sunset, p.weekday);
      
      const currentHour = today.getHours() + today.getMinutes() / 60;
      
      // Determine if it is day or night
      const isDay = currentHour >= p.sunrise && currentHour < p.sunset;
      const activeList = isDay ? slots.day : slots.night;

      let foundActiveIdx = -1;
      // Search slot
      for (let i = 0; i < activeList.length; i++) {
        const s = activeList[i];
        let match = false;
        if (s.start <= s.end) {
          match = currentHour >= s.start && currentHour < s.end;
        } else {
          // Night slot spanning midnight
          match = currentHour >= s.start || currentHour < s.end;
        }
        
        if (match) {
          foundActiveIdx = i;
          break;
        }
      }

      if (foundActiveIdx !== -1) {
        const active = activeList[foundActiveIdx];
        setCurrentSlot(active);

        // Find next slot
        const nextIdx = (foundActiveIdx + 1) % activeList.length;
        const next = activeList[nextIdx];
        setNextSlot(next);
      }
    };

    calculateCurrentSlots();
    const interval = setInterval(calculateCurrentSlots, 60000); // refresh every minute

    return () => clearInterval(interval);
  }, [selectedCity]);

  if (!currentSlot) return null;

  const getBadgeColor = (type) => {
    if (type === 'Good') return 'bg-emerald-600 text-white';
    if (type === 'Neutral') return 'bg-yellow-500 text-saffron-950';
    return 'bg-red-650 text-white';
  };

  return (
    <div className="w-full flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-gradient-to-r from-saffron-900/10 to-amber-700/5 border border-border-color/80 rounded-2xl p-4 shadow-xs font-sans">
      {/* Current Active Slot */}
      <div className="flex items-center space-x-3 flex-1">
        <div className="p-2.5 rounded-xl bg-saffron-900 text-gold shrink-0 animate-pulse">
          <Zap className="w-4 h-4" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest block">
            Current Choghadiya
          </span>
          <div className="flex items-center space-x-2 mt-0.5">
            <span className="font-serif font-black text-sm text-text-primary">
              {language === 'hi' ? currentSlot.nameHi : currentSlot.name}
            </span>
            <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider ${getBadgeColor(currentSlot.type)}`}>
              {currentSlot.type === 'Good' ? 'Auspicious' : currentSlot.type === 'Neutral' ? 'Neutral' : 'Inauspicious'}
            </span>
            <span className="text-[10px] text-text-secondary/70 flex items-center tabular-nums">
              <Clock className="w-3 h-3 mr-1" />
              {formatDecimalHours(currentSlot.start)} - {formatDecimalHours(currentSlot.end)}
            </span>
          </div>
        </div>
      </div>

      {/* Next Up Slot */}
      {nextSlot && (
        <div className="flex items-center space-x-3 border-t md:border-t-0 md:border-l border-border-color/30 pt-3 md:pt-0 md:pl-4">
          <ArrowRight className="w-4 h-4 text-text-secondary/40 shrink-0 hidden md:block" />
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-text-secondary/60 uppercase tracking-widest block">
              Up Next
            </span>
            <div className="flex items-center space-x-2 mt-0.5 text-xs text-text-secondary">
              <span className="font-serif font-bold text-text-primary">
                {language === 'hi' ? nextSlot.nameHi : nextSlot.name}
              </span>
              <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase ${getBadgeColor(nextSlot.type)}`}>
                {nextSlot.type === 'Good' ? 'Ausp' : nextSlot.type === 'Neutral' ? 'Neut' : 'Inausp'}
              </span>
              <span className="text-[10px] tabular-nums">
                ({formatDecimalHours(nextSlot.start)})
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
