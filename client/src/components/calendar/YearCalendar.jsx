import React from 'react';
import { getDailyPanchang } from '../../utils/calculations/panchangCalc';
import { getFestivalsForDate } from '../../utils/festivalDB';
import { Calendar } from 'lucide-react';

export default function YearCalendar({ year, calendarSystem = 'hindu', language = 'en', onMonthClick }) {
  const months = [
    { en: 'January', hi: 'जनवरी' },
    { en: 'February', hi: 'फरवरी' },
    { en: 'March', hi: 'मार्च' },
    { en: 'April', hi: 'अप्रैल' },
    { en: 'May', hi: 'मई' },
    { en: 'June', hi: 'जून' },
    { en: 'July', hi: 'जुलाई' },
    { en: 'August', hi: 'अगस्त' },
    { en: 'September', hi: 'सितंबर' },
    { en: 'October', hi: 'अक्टूबर' },
    { en: 'November', hi: 'नवंबर' },
    { en: 'December', hi: 'दिसंबर' }
  ];

  const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  // Helper to generate compact month grids
  const getMonthGrid = (mIdx) => {
    const firstDayIndex = new Date(year, mIdx, 1).getDay();
    const totalDays = new Date(year, mIdx + 1, 0).getDate();
    const cells = [];

    for (let i = 0; i < firstDayIndex; i++) {
      cells.push(null);
    }

    for (let d = 1; d <= totalDays; d++) {
      const dateObj = new Date(year, mIdx, d);
      // Determine basic coloring without full heavy calculations to keep it fast
      const p = getDailyPanchang(dateObj, 28.6139, 77.2090, 5.5);
      
      let dayType = 'default';
      if (p.tithi.num === 15) dayType = 'purnima';
      else if (p.tithi.num === 30) dayType = 'amavasya';
      else if (p.tithi.num === 11 || p.tithi.num === 26) dayType = 'ekadashi';
      else {
        const fests = getFestivalsForDate(dateObj, 28.6139, 77.2090, 5.5);
        if (fests.length > 0) {
          const isMajor = fests.some(f => 
            f.id.includes('diwali') || f.id.includes('holi') || f.id.includes('shivratri') || f.id.includes('dussehra') || f.id.includes('navratri')
          );
          dayType = isMajor ? 'major' : 'vrat';
        }
      }

      cells.push({ dayNum: d, dayType });
    }

    return cells;
  };

  const getDayColor = (type) => {
    switch (type) {
      case 'purnima': return 'bg-[var(--purnima)] border border-border-color/50';
      case 'amavasya': return 'bg-[var(--amavasya)]';
      case 'ekadashi': return 'bg-emerald-600/30';
      case 'major': return 'bg-orange-500/30 text-orange-950 dark:text-orange-350';
      case 'vrat': return 'bg-yellow-500/20';
      default: return 'bg-bg-secondary hover:bg-saffron-900/5 text-text-primary/70';
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {months.map((m, mIdx) => {
          const gridCells = getMonthGrid(mIdx);
          
          return (
            <div 
              key={mIdx}
              onClick={() => onMonthClick(mIdx)}
              className="bg-card-bg border border-border-color rounded-2xl p-4 shadow-xs hover:shadow-md hover:border-saffron-900/40 cursor-pointer transition-all duration-200 flex flex-col group"
            >
              <div className="flex items-center justify-between border-b border-border-color/30 pb-2 mb-3">
                <h4 className="text-xs font-serif font-black text-text-primary group-hover:text-saffron-900 transition-colors">
                  {language === 'hi' ? m.hi : m.en}
                </h4>
                <Calendar className="w-3.5 h-3.5 text-text-secondary/40 group-hover:text-saffron-900 transition-colors" />
              </div>

              {/* Compact Grid */}
              <div className="grid grid-cols-7 gap-1">
                {weekdays.map((w, wIdx) => (
                  <div key={wIdx} className="text-center text-[7px] font-bold text-text-secondary/50">
                    {w}
                  </div>
                ))}

                {gridCells.map((cell, cIdx) => {
                  if (!cell) {
                    return <div key={`empty-${cIdx}`} className="aspect-square bg-transparent rounded-[3px]" />;
                  }

                  const colorClass = getDayColor(cell.dayType);

                  return (
                    <div 
                      key={`cell-${cIdx}`} 
                      className={`aspect-square flex items-center justify-center text-[7px] font-bold rounded-[3px] transition-colors ${colorClass}`}
                      title={`${months[mIdx].en} ${cell.dayNum}`}
                    >
                      {cell.dayNum}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
