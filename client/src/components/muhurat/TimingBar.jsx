import React, { useState, useEffect } from 'react';
import { formatDecimalHours } from '../../utils/calculations/panchangCalc';

export default function TimingBar({ slots = [], title = "Daily Timeline", labelField = "name", language = 'en' }) {
  const [currentHour, setCurrentHour] = useState(0);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentHour(now.getHours() + now.getMinutes() / 60);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  if (slots.length === 0) return null;

  // Find min start and max end to calculate percentage scale
  const startLimit = slots[0]?.start ?? 0;
  const endLimit = slots[slots.length - 1]?.end ?? 24;
  let totalSpan = endLimit > startLimit ? endLimit - startLimit : (endLimit + 24) - startLimit;
  if (isNaN(totalSpan) || totalSpan <= 0) totalSpan = 24;

  const getPercentage = (time) => {
    let diff = time - startLimit;
    if (diff < 0) diff += 24;
    return (diff / totalSpan) * 100;
  };

  // Check if current time needle is within this timeline's span
  const isTimeInSpan = () => {
    let curDiff = currentHour - startLimit;
    if (curDiff < 0) curDiff += 24;
    return curDiff <= totalSpan;
  };

  const needlePosition = getPercentage(currentHour);

  return (
    <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm font-sans space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold text-text-secondary uppercase tracking-widest">
          {title}
        </h4>
        <span className="text-[10px] bg-bg-secondary border border-border-color/60 px-2 py-0.5 rounded text-text-secondary font-bold">
          Range: {formatDecimalHours(startLimit)} - {formatDecimalHours(endLimit)}
        </span>
      </div>

      {/* Visual Segmented Bar */}
      <div className="relative pt-6 pb-2">
        
        {/* Timeline segments */}
        <div className="h-8 rounded-xl overflow-hidden flex border border-border-color/40 shadow-inner">
          {slots.map((s, idx) => {
            if (!s || typeof s.start !== 'number' || typeof s.end !== 'number' || isNaN(s.start) || isNaN(s.end)) {
              return null;
            }
            const startPct = getPercentage(s.start);
            const endPct = getPercentage(s.end);
            const widthPct = endPct > startPct ? endPct - startPct : (endPct + 100) - startPct;

            // Resolve color class
            let bgClass = s.color || "bg-bg-primary";

            return (
              <div 
                key={idx}
                style={{ width: `${widthPct}%` }}
                className={`h-full relative group cursor-help transition-all hover:brightness-105 flex items-center justify-center border-r border-black/5 last:border-r-0 ${bgClass}`}
                title={`${s[labelField]} (${formatDecimalHours(s.start)} - ${formatDecimalHours(s.end)})`}
              >
                <span className="text-[9px] font-black tracking-tighter opacity-80 select-none block truncate max-w-full px-1">
                  {language === 'hi' ? s.nameHi || s[labelField] : s[labelField]}
                </span>

                {/* Tooltip */}
                <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-neutral-900 text-white text-[9px] font-bold py-1 px-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 whitespace-nowrap shadow-md">
                  {language === 'hi' ? s.nameHi || s[labelField] : s[labelField]} : {formatDecimalHours(s.start)} - {formatDecimalHours(s.end)}
                </div>
              </div>
            );
          })}
        </div>

        {/* Current Time Needle */}
        {isTimeInSpan() && (
          <div 
            style={{ left: `${needlePosition}%` }}
            className="absolute top-4 bottom-0 w-[2px] bg-saffron-900 z-10 transition-all duration-300"
          >
            {/* Needle Head Pointer */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 bg-saffron-900 border-2 border-gold text-[7px] font-bold text-white px-1.5 py-0.5 rounded shadow-md whitespace-nowrap">
              {formatDecimalHours(currentHour)} (Now)
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
