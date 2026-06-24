import React from 'react';
import { usePanchang } from '../../context/PanchangContext';
import { Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function VratCalendarStrip({ datesList = [], activeId }) {
  const { language } = usePanchang();

  if (!datesList || datesList.length === 0) return null;

  return (
    <div className="w-full flex flex-col gap-3 font-sans">
      <div className="flex items-center justify-between border-b border-border-color/20 pb-2">
        <h3 className="font-serif font-black text-xs text-text-primary flex items-center gap-1.5">
          <Calendar className="w-4 h-4 text-saffron-900" />
          Fasts This Month
        </h3>
        <span className="text-[9px] font-black text-text-secondary/50 uppercase tracking-widest">
          Scroll →
        </span>
      </div>

      <div className="flex overflow-x-auto gap-3 pb-2 no-scrollbar scroll-smooth">
        {datesList.map((d, idx) => {
          const dateStr = d.date
            ? d.date.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', { day: 'numeric', month: 'short' })
            : "";
          const isActive = activeId === d.id;

          return (
            <div
              key={idx}
              className={`flex-none w-36 rounded-xl border p-3 flex flex-col justify-between h-20 transition-all cursor-pointer ${
                isActive 
                  ? 'bg-saffron-900 text-gold border-saffron-900 shadow-sm' 
                  : 'bg-card-bg border-border-color hover:border-saffron-300 hover:bg-bg-secondary'
              }`}
            >
              <div className="space-y-0.5">
                <span className={`text-[9px] font-mono block ${isActive ? 'text-gold/80' : 'text-text-secondary/60'}`}>
                  {dateStr}
                </span>
                <h4 className={`text-[10px] font-bold truncate ${isActive ? 'text-white' : 'text-text-primary'}`}>
                  {language === 'hi' ? d.nameHi || d.name : d.name}
                </h4>
              </div>

              {d.isAngarki && (
                <span className="text-[8px] bg-red-600 text-white font-black px-1.5 py-0.5 rounded self-start uppercase">
                  Angarki
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
