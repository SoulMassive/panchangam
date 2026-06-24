import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import PlanetBadge from './PlanetBadge';
import { usePanchang } from '../../context/PanchangContext';

export default function PlanetTimeline({ events = [] }) {
  const { language } = usePanchang();

  // Group events by month
  const grouped = events.reduce((acc, ev) => {
    const d = new Date(ev.date);
    const monthKey = d.toLocaleString(language === 'hi' ? 'hi-IN' : 'en-US', { month: 'long', year: 'numeric' });
    if (!acc[monthKey]) acc[monthKey] = [];
    acc[monthKey].push(ev);
    return acc;
  }, {});

  return (
    <div className="relative border-l border-border-color pl-6 ml-4 space-y-8 py-4">
      {Object.keys(grouped).map((month, mIdx) => (
        <div key={month} className="space-y-4">
          
          {/* Month Header divider */}
          <div className="relative -left-[30px] flex items-center mb-6">
            <div className="w-4 h-4 rounded-full bg-saffron-900 border-4 border-card-bg flex items-center justify-center shadow" />
            <span className="ml-3 px-3 py-1 bg-[#FFF8E7] dark:bg-[#1E140C] border border-[#F5A623]/20 rounded-full text-xs font-black text-saffron-900">
              {month}
            </span>
          </div>

          {/* Month Events list */}
          <div className="space-y-6">
            {grouped[month].map((ev, evIdx) => (
              <div 
                key={`${mIdx}-${evIdx}`}
                className="bg-card-bg border border-border-color hover:border-[#F5A623] p-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 relative"
              >
                {/* Visual marker dot */}
                <div className="absolute top-1/2 -left-[31px] -translate-y-1/2 w-2 h-2 rounded-full bg-saffron-900/50 border border-saffron-900" />
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* Planet Badge & Event name */}
                  <div className="flex items-center space-x-3">
                    <PlanetBadge planet={ev.planetId} size="sm" />
                    <div>
                      <h4 className="text-xs font-serif font-black text-text-primary">
                        {ev.title}
                      </h4>
                      {ev.description && (
                        <p className="text-[10px] text-text-secondary/80">
                          {ev.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Transition arrow for transits */}
                  {ev.fromSign && ev.toSign && (
                    <div className="flex items-center space-x-2 text-xs font-bold text-text-primary bg-bg-secondary px-3 py-1.5 rounded-xl border border-border-color/40">
                      <span className="opacity-70">{ev.fromSign}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-saffron-900" />
                      <span className="text-saffron-900">{ev.toSign}</span>
                    </div>
                  )}

                  {/* Date, Time, Duration */}
                  <div className="text-right shrink-0">
                    <div className="text-xs font-bold text-text-primary flex items-center justify-end gap-1">
                      <Calendar className="w-3.5 h-3.5 text-saffron-900" />
                      <span>
                        {new Date(ev.date).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', { day: 'numeric', month: 'short' })}
                      </span>
                      {ev.time && <span className="text-text-secondary/70">at {ev.time}</span>}
                    </div>
                    {ev.duration && (
                      <div className="text-[10px] text-text-secondary/60 mt-0.5">
                        Duration: {ev.duration}
                      </div>
                    )}
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      ))}
    </div>
  );
}
