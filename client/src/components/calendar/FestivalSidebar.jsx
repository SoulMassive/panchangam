import React from 'react';
import { Sparkles, Calendar, Clock, BookOpen } from 'lucide-react';

export default function FestivalSidebar({ month, year, festivals = [], language = 'en' }) {
  // Filter festivals for the selected month (month is 0-indexed: 0 = Jan, 11 = Dec)
  const monthFestivals = festivals.filter(f => {
    const fDate = new Date(f.date);
    return fDate.getMonth() === month && fDate.getFullYear() === year;
  });

  // Separate major festivals and vrats (fasts)
  const monthlyFestsOnly = monthFestivals.filter(f => 
    !f.id.includes('vrat') && !f.id.includes('ekadashi') && !f.name.includes('Masik') && !f.name.includes('Pradosh')
  );

  const monthlyVratsOnly = monthFestivals.filter(f => 
    f.id.includes('vrat') || f.id.includes('ekadashi') || f.name.includes('Masik') || f.name.includes('Pradosh')
  );

  // Get upcoming festivals relative to today (next 30 days)
  const today = new Date();
  today.setHours(0,0,0,0);
  
  const upcomingFestivals = festivals
    .map(f => {
      const fDate = new Date(f.date);
      const diffTime = fDate - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return { ...f, daysRemaining: diffDays };
    })
    .filter(f => f.daysRemaining >= 0 && f.daysRemaining <= 30)
    .slice(0, 8); // top 8

  return (
    <div className="space-y-6 font-sans">
      {/* Tab 1: Festivals this Month */}
      <div className="bg-card-bg border border-border-color rounded-3xl p-5 shadow-sm">
        <div className="flex items-center space-x-2 text-saffron-900 mb-4 border-b border-border-color/30 pb-2">
          <Sparkles className="w-5 h-5" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-text-primary">
            Festivals this Month
          </h3>
        </div>

        {monthlyFestsOnly.length === 0 ? (
          <p className="text-xs text-text-secondary italic">No major festivals this month.</p>
        ) : (
          <div className="space-y-3">
            {monthlyFestsOnly.map((f, idx) => (
              <div 
                key={idx} 
                className="flex items-start justify-between p-2.5 rounded-xl bg-bg-secondary border border-border-color/20 text-xs hover:border-saffron-300 transition-colors"
              >
                <div className="space-y-1">
                  <span className="font-serif font-black text-text-primary block">
                    {language === 'hi' ? f.nameHi : f.name}
                  </span>
                  <span className="text-[10px] text-text-secondary block">
                    {new Date(f.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
                  </span>
                </div>
                <span className="bg-saffron-900/10 text-saffron-900 font-bold px-2 py-0.5 rounded-full text-[9px] uppercase">
                  Festival
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tab 2: Vrats this Month */}
      <div className="bg-card-bg border border-border-color rounded-3xl p-5 shadow-sm">
        <div className="flex items-center space-x-2 text-amber-600 mb-4 border-b border-border-color/30 pb-2">
          <BookOpen className="w-5 h-5" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-text-primary">
            Vrats & Fasts this Month
          </h3>
        </div>

        {monthlyVratsOnly.length === 0 ? (
          <p className="text-xs text-text-secondary italic">No fasting days this month.</p>
        ) : (
          <div className="space-y-3">
            {monthlyVratsOnly.map((f, idx) => (
              <div 
                key={idx} 
                className="flex items-start justify-between p-2.5 rounded-xl bg-bg-secondary border border-border-color/20 text-xs hover:border-amber-300 transition-colors"
              >
                <div className="space-y-1">
                  <span className="font-serif font-black text-text-primary block">
                    {language === 'hi' ? f.nameHi : f.name}
                  </span>
                  <span className="text-[10px] text-text-secondary block">
                    {new Date(f.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
                  </span>
                </div>
                <span className="bg-amber-500/10 text-amber-800 font-bold px-2 py-0.5 rounded-full text-[9px] uppercase">
                  Vrat
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tab 3: Upcoming Festivals (Next 30 Days) */}
      <div className="bg-card-bg border border-border-color rounded-3xl p-5 shadow-sm">
        <div className="flex items-center space-x-2 text-saffron-900 mb-4 border-b border-border-color/30 pb-2">
          <Clock className="w-5 h-5" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-text-primary">
            Upcoming (Next 30 Days)
          </h3>
        </div>

        {upcomingFestivals.length === 0 ? (
          <p className="text-xs text-text-secondary italic">No upcoming events found.</p>
        ) : (
          <div className="space-y-3">
            {upcomingFestivals.map((f, idx) => (
              <div 
                key={idx} 
                className="flex items-center justify-between p-2.5 rounded-xl bg-bg-secondary border border-border-color/30 text-xs hover:bg-saffron-50/10 transition-colors"
              >
                <div className="space-y-0.5">
                  <span className="font-serif font-black text-text-primary block">
                    {language === 'hi' ? f.nameHi : f.name}
                  </span>
                  <span className="text-[10px] text-text-secondary flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-text-secondary/50" />
                    {new Date(f.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short', weekday: 'short' })}
                  </span>
                </div>
                
                <span className="bg-saffron-900 text-gold font-bold px-2.5 py-1 rounded-lg text-[9px] uppercase tracking-wider shrink-0 text-center shadow-xs">
                  {f.daysRemaining === 0 ? 'Today' : `${f.daysRemaining}d left`}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
