import React from 'react';
import { getChoghadiya, formatDecimalHours } from '../../utils/calculations/panchangCalc';
import { usePanchang } from '../../context/PanchangContext';
import { Sun, Moon, ArrowRight } from 'lucide-react';

export default function ChoghadiyaTable({ sunrise, sunset, weekday }) {
  const { language } = usePanchang();
  
  if (sunrise === null || sunset === null) {
    return (
      <div className="w-full text-center py-6 text-xs text-text-secondary">
        Choghadiya calculations require sunrise and sunset times.
      </div>
    );
  }

  const { day, night } = getChoghadiya(sunrise, sunset, weekday);

  const getAuspiciousBadge = (type) => {
    if (type === "Good") {
      return (
        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-500 text-white uppercase tracking-wider">
          Auspicious
        </span>
      );
    }
    if (type === "Bad") {
      return (
        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-500 text-white uppercase tracking-wider">
          Inauspicious
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-500 text-white uppercase tracking-wider">
        Neutral
      </span>
    );
  };

  return (
    <div className="w-full flex flex-col gap-6 font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Day Choghadiya */}
        <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm">
          <div className="flex items-center space-x-2 text-saffron-900 border-b border-border-color/30 pb-3 mb-4">
            <Sun className="w-5 h-5" />
            <h3 className="font-serif font-bold text-base">Day Choghadiya (Sunrise to Sunset)</h3>
          </div>
          <div className="space-y-2">
            {day.map((slot, idx) => (
              <div 
                key={idx} 
                className={`flex items-center justify-between p-3 rounded-xl border transition-all hover:scale-[1.01] duration-150 ${slot.color}`}
              >
                <div className="flex flex-col">
                  <span className="text-sm font-black">
                    {language === 'hi' ? slot.hindiName : slot.name}
                  </span>
                  <span className="text-xs opacity-80 flex items-center mt-0.5">
                    {formatDecimalHours(slot.start)} <ArrowRight className="w-3 h-3 mx-1" /> {formatDecimalHours(slot.end)}
                  </span>
                </div>
                <div>
                  {getAuspiciousBadge(slot.type)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Night Choghadiya */}
        <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm">
          <div className="flex items-center space-x-2 text-blue-800 border-b border-border-color/30 pb-3 mb-4">
            <Moon className="w-5 h-5" />
            <h3 className="font-serif font-bold text-base">Night Choghadiya (Sunset to Next Sunrise)</h3>
          </div>
          <div className="space-y-2">
            {night.map((slot, idx) => (
              <div 
                key={idx} 
                className={`flex items-center justify-between p-3 rounded-xl border transition-all hover:scale-[1.01] duration-150 ${slot.color}`}
              >
                <div className="flex flex-col">
                  <span className="text-sm font-black">
                    {language === 'hi' ? slot.hindiName : slot.name}
                  </span>
                  <span className="text-xs opacity-80 flex items-center mt-0.5">
                    {formatDecimalHours(slot.start)} <ArrowRight className="w-3 h-3 mx-1" /> {formatDecimalHours(slot.end)}
                  </span>
                </div>
                <div>
                  {getAuspiciousBadge(slot.type)}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
