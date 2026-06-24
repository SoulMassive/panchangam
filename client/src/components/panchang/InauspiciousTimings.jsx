import React from 'react';
import { ShieldAlert, Info } from 'lucide-react';

export default function InauspiciousTimings({ rahuKaal, yamaganda, gulika, sunrise = 6.0, sunset = 18.0 }) {
  // Helpers to calculate progress bar percentages for visual rendering
  const getPercent = (time) => {
    // Convert decimal hours into percentage of the day (sunrise to sunset)
    if (time === null || time === undefined) return 0;
    const val = parseFloat(time);
    const dayLength = sunset - sunrise;
    const pct = ((val - sunrise) / dayLength) * 100;
    return Math.max(0, Math.min(100, pct));
  };

  const getSlotPct = (start, end) => {
    const s = parseFloat(start);
    const e = parseFloat(end);
    const startPct = getPercent(s);
    const endPct = getPercent(e);
    return {
      left: `${startPct}%`,
      width: `${endPct - startPct}%`
    };
  };

  return (
    <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs text-left space-y-6">
      <div className="flex items-center space-x-2 text-rose-800 border-b border-border-color/30 pb-3 mb-2 font-bold">
        <ShieldAlert className="w-5.5 h-5.5 text-rose-700 animate-pulse" />
        <h4 className="font-serif text-base">Inauspicious Hours / अशुभ काल</h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Rahu Kaal */}
        <div className="flex flex-col justify-between border-b md:border-b-0 md:border-r border-border-color/40 pb-4 md:pb-0 md:pr-6 last:border-0 last:pr-0">
          <div className="space-y-1 mb-3">
            <span className="text-xs font-black uppercase text-rose-700">Rahu Kaal (राहुकाल)</span>
            <p className="text-[10px] text-text-secondary/70">Avoid starting new activities during this time.</p>
          </div>
          <div className="text-xl font-black text-rose-800 font-serif mb-3">
            {rahuKaal.start} - {rahuKaal.end}
          </div>
          {/* Timeline representation */}
          <div className="relative w-full h-2 rounded bg-stone-200 overflow-hidden">
            <div 
              className="absolute h-full bg-rose-500/80 rounded" 
              style={{
                left: `${getPercent(parseFloat(rahuKaal.start))}%`,
                width: `${getPercent(parseFloat(rahuKaal.end)) - getPercent(parseFloat(rahuKaal.start))}%`
              }}
            />
          </div>
        </div>

        {/* Yamaganda Kaal */}
        <div className="flex flex-col justify-between border-b md:border-b-0 md:border-r border-border-color/40 pb-4 md:pb-0 md:pr-6 last:border-0 last:pr-0">
          <div className="space-y-1 mb-3">
            <span className="text-xs font-black uppercase text-orange-600">Yamaganda (यमगण्ड)</span>
            <p className="text-[10px] text-text-secondary/70">Inauspicious period. Actions done lead to failure.</p>
          </div>
          <div className="text-xl font-black text-orange-700 font-serif mb-3">
            {yamaganda.start} - {yamaganda.end}
          </div>
          {/* Timeline representation */}
          <div className="relative w-full h-2 rounded bg-stone-200 overflow-hidden">
            <div 
              className="absolute h-full bg-orange-500/80 rounded" 
              style={{
                left: `${getPercent(parseFloat(yamaganda.start))}%`,
                width: `${getPercent(parseFloat(yamaganda.end)) - getPercent(parseFloat(yamaganda.start))}%`
              }}
            />
          </div>
        </div>

        {/* Gulika Kaal */}
        <div className="flex flex-col justify-between">
          <div className="space-y-1 mb-3">
            <span className="text-xs font-black uppercase text-amber-600">Gulika Kaal (गुलिका काल)</span>
            <p className="text-[10px] text-text-secondary/70">Auspicious for repeating actions, but avoid new tasks.</p>
          </div>
          <div className="text-xl font-black text-amber-700 font-serif mb-3">
            {gulika.start} - {gulika.end}
          </div>
          {/* Timeline representation */}
          <div className="relative w-full h-2 rounded bg-stone-200 overflow-hidden">
            <div 
              className="absolute h-full bg-amber-500/80 rounded" 
              style={{
                left: `${getPercent(parseFloat(gulika.start))}%`,
                width: `${getPercent(parseFloat(gulika.end)) - getPercent(parseFloat(gulika.start))}%`
              }}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-2 text-[10px] text-text-secondary/60 bg-bg-secondary p-2.5 rounded-lg border border-border-color/30">
        <Info className="w-3.5 h-3.5 flex-shrink-0 text-saffron-900" />
        <span>Timings are computed using local coordinates and vary based on solar longitude and sunrise/sunset times of the selected city.</span>
      </div>
    </div>
  );
}
