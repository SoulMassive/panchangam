import React from 'react';

export default function PanchangCard({ label, value, startTime, endTime, isAuspicious }) {
  // Dot color helper
  const getDotColor = () => {
    if (isAuspicious === true) return 'bg-green-600';
    if (isAuspicious === false) return 'bg-red-600';
    return 'bg-orange-500'; // Neutral
  };

  return (
    <div className="flex flex-col bg-card-bg border border-border-color border-l-4 border-l-orange-400 p-4 rounded-xl shadow-xs transition-all hover:scale-102 duration-200 text-left relative overflow-hidden">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] uppercase font-bold tracking-wider text-text-secondary/70">
          {label}
        </span>
        <div className={`w-2.5 h-2.5 rounded-full ${getDotColor()}`} title={isAuspicious === true ? 'Auspicious' : isAuspicious === false ? 'Inauspicious' : 'Neutral'} />
      </div>
      
      <div className="text-base font-bold text-text-primary font-serif mb-1">
        {value}
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-secondary/80">
        {startTime && (
          <div>
            <span className="font-semibold text-text-secondary/60 mr-1">Start:</span>
            <span>{startTime}</span>
          </div>
        )}
        {endTime && (
          <div>
            <span className="font-semibold text-text-secondary/60 mr-1">End:</span>
            <span className="text-saffron-900 font-bold">{endTime}</span>
          </div>
        )}
      </div>
    </div>
  );
}
