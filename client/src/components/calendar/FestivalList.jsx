import React from 'react';
import { Calendar, Award, ShieldAlert } from 'lucide-react';

export default function FestivalList({ month, year, festivals = [], language = 'en' }) {
  // Filter festivals for the selected month
  const monthFestivals = festivals.filter(f => {
    const fDate = new Date(f.date);
    return fDate.getMonth() === month && fDate.getFullYear() === year;
  });

  const getDaysUntil = (date) => {
    const today = new Date();
    today.setHours(0,0,0,0);
    const fDate = new Date(date);
    const diffTime = fDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-4 font-sans">
      <h3 className="text-sm font-bold uppercase tracking-wider text-text-primary mb-2 flex items-center gap-2">
        <Award className="w-4 h-4 text-saffron-900" />
        Monthly Festival Breakdown
      </h3>

      {monthFestivals.length === 0 ? (
        <p className="text-xs text-text-secondary italic">No festivals recorded for this month.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {monthFestivals.map((fest, idx) => {
            const daysLeft = getDaysUntil(fest.date);
            const isToday = daysLeft === 0;
            const isUpcoming = daysLeft > 0 && daysLeft <= 30;

            return (
              <div 
                key={idx}
                className="flex items-center justify-between p-3 rounded-2xl bg-card-bg border border-border-color hover:border-saffron-900/40 hover:shadow-xs transition-all duration-200"
              >
                <div className="flex items-start space-x-3 overflow-hidden">
                  <div className="p-2 rounded-xl bg-saffron-900/10 text-saffron-900 shrink-0 mt-0.5">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5 overflow-hidden">
                    <span className="font-serif font-black text-xs text-text-primary block truncate">
                      {language === 'hi' ? fest.nameHi || fest.name : fest.name}
                    </span>
                    <span className="text-[10px] text-text-secondary block">
                      {new Date(fest.date).toLocaleDateString(undefined, { 
                        weekday: 'short', day: 'numeric', month: 'long' 
                      })}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-end shrink-0">
                  {isToday ? (
                    <span className="bg-emerald-600 text-white font-bold px-2 py-0.5 rounded text-[8px] uppercase tracking-wider animate-pulse">
                      Today
                    </span>
                  ) : isUpcoming ? (
                    <span className="bg-saffron-900/10 text-saffron-900 font-bold px-2 py-0.5 rounded text-[8px] uppercase tracking-wider">
                      {daysLeft} days left
                    </span>
                  ) : daysLeft < 0 ? (
                    <span className="bg-text-secondary/10 text-text-secondary/70 font-semibold px-2 py-0.5 rounded text-[8px] uppercase">
                      Passed
                    </span>
                  ) : (
                    <span className="bg-bg-secondary text-text-secondary font-medium px-2 py-0.5 rounded text-[8px] uppercase">
                      Future
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
