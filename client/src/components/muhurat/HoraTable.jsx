import React from 'react';
import { getHora, formatDecimalHours } from '../../utils/calculations/panchangCalc';
import { usePanchang } from '../../context/PanchangContext';
import { Sun, Moon, Clock, ArrowRight } from 'lucide-react';

export default function HoraTable({ sunrise, sunset, weekday }) {
  const { language } = usePanchang();

  if (sunrise === null || sunset === null) {
    return (
      <div className="w-full text-center py-6 text-xs text-text-secondary">
        Hora calculations require sunrise and sunset times.
      </div>
    );
  }

  const { day, night } = getHora(sunrise, sunset, weekday);

  const getPlanetColor = (ruler) => {
    // Return custom color classes based on ruling planet
    const lower = ruler.toLowerCase();
    if (lower.includes('surya') || lower.includes('sun')) return 'bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300';
    if (lower.includes('chandra') || lower.includes('moon')) return 'bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-900 text-blue-800 dark:text-blue-300';
    if (lower.includes('mangal') || lower.includes('mars')) return 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-900 text-red-800 dark:text-red-300';
    if (lower.includes('budha') || lower.includes('mercury')) return 'bg-teal-50 dark:bg-teal-950 border-teal-200 dark:border-teal-900 text-teal-800 dark:text-teal-300';
    if (lower.includes('guru') || lower.includes('jupiter')) return 'bg-yellow-50 dark:bg-yellow-950 border-yellow-200 dark:border-yellow-900 text-yellow-800 dark:text-yellow-300';
    if (lower.includes('shukra') || lower.includes('venus')) return 'bg-pink-50 dark:bg-pink-950 border-pink-200 dark:border-pink-900 text-pink-800 dark:text-pink-300';
    return 'bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-900 text-purple-800 dark:text-purple-300'; // Saturn
  };

  const renderHoraSection = (horas, title, isDay) => (
    <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm">
      <div className="flex items-center space-x-2 border-b border-border-color/30 pb-3 mb-4">
        {isDay ? <Sun className="w-5 h-5 text-saffron-900" /> : <Moon className="w-5 h-5 text-blue-800" />}
        <h3 className="font-serif font-bold text-base">{title}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-border-color/50 text-text-secondary/70">
              <th className="py-2.5 px-3 font-semibold">Hora #</th>
              <th className="py-2.5 px-3 font-semibold">Time Window</th>
              <th className="py-2.5 px-3 font-semibold">Ruling Lord</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-color/20 text-text-primary">
            {horas.map((h) => (
              <tr key={h.hour} className="hover:bg-bg-primary/50 transition-colors">
                <td className="py-3 px-3 font-bold flex items-center space-x-1.5">
                  <Clock className="w-3.5 h-3.5 opacity-60" />
                  <span>Hour {h.hour}</span>
                </td>
                <td className="py-3 px-3 tabular-nums">
                  <span className="flex items-center">
                    {formatDecimalHours(h.start)} <ArrowRight className="w-3 h-3 mx-1.5 opacity-45" /> {formatDecimalHours(h.end)}
                  </span>
                </td>
                <td className="py-2 px-3">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${getPlanetColor(h.ruler)}`}>
                    {language === 'hi' ? h.rulerHi : h.ruler}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="w-full flex flex-col gap-6 font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {renderHoraSection(day, "Day Hora (Sunrise to Sunset)", true)}
        {renderHoraSection(night, "Night Hora (Sunset to Next Sunrise)", false)}
      </div>
    </div>
  );
}
