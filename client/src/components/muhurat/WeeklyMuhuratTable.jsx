import React from 'react';
import { Calendar, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { formatDecimalHours } from '../../utils/calculations/panchangCalc';
import { getChoghadiyaSlots, getHoraSlots, getInauspiciousSlots } from '../../utils/calculations/muhurat';

export default function WeeklyMuhuratTable({ date, type = 'choghadiya', language = 'en' }) {
  const weekdays = [
    { en: 'Sunday', hi: 'रविवार' },
    { en: 'Monday', hi: 'सोमवार' },
    { en: 'Tuesday', hi: 'मंगलवार' },
    { en: 'Wednesday', hi: 'बुधवार' },
    { en: 'Thursday', hi: 'गुरुवार' },
    { en: 'Friday', hi: 'शुक्रवार' },
    { en: 'Saturday', hi: 'शनिवार' }
  ];

  // Generate 7 days starting from selected date
  const days = Array.from({ length: 7 }, (_, idx) => {
    const d = new Date(date);
    d.setDate(d.getDate() + idx);
    return d;
  });

  const getDayLabel = (d) => {
    const isToday = new Date().toDateString() === d.toDateString();
    const dayName = language === 'hi' ? weekdays[d.getDay()].hi : weekdays[d.getDay()].en;
    return (
      <div className="flex flex-col">
        <span className="font-bold text-text-primary text-xs">
          {dayName} {isToday && <span className="text-[9px] uppercase bg-saffron-900 text-gold px-1.5 py-0.5 rounded font-black ml-1">Today</span>}
        </span>
        <span className="text-[10px] text-text-secondary/70">
          {d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
        </span>
      </div>
    );
  };

  const getChoghadiyaWeeklyData = (d) => {
    // We mock sunrise/sunset as standard 06:00 to 18:00 for weekly grids
    const slots = getChoghadiyaSlots(6.0, 18.0, d.getDay());
    const auspiciousSlots = slots.day.filter(s => s.type === 'Good');
    return (
      <div className="flex flex-wrap gap-1.5">
        {auspiciousSlots.map((s, idx) => (
          <span 
            key={idx} 
            className="text-[9px] font-bold px-2 py-1 rounded bg-green-500/10 border border-green-300 text-green-800 uppercase"
            title={`${s.name} Hora Segment`}
          >
            {language === 'hi' ? s.nameHi : s.name}: {formatDecimalHours(s.start)} - {formatDecimalHours(s.end)}
          </span>
        ))}
      </div>
    );
  };

  const getRahuKalaWeeklyData = (d) => {
    // Sunrise/sunset mocked as 06:00 to 18:00
    const slots = getInauspiciousSlots(6.0, 18.0, d.getDay());
    return (
      <span className="text-[10px] font-black font-mono text-red-650 bg-red-500/10 px-3 py-1 rounded-lg border border-red-300">
        {formatDecimalHours(slots.rahu.start)} - {formatDecimalHours(slots.rahu.end)}
      </span>
    );
  };

  const getHoraWeeklyData = (d) => {
    const slots = getHoraSlots(6.0, 18.0, d.getDay());
    // Filter only auspicious horas (Jupiter, Venus, Mercury, Moon)
    const auspPlanets = ['Jupiter', 'Venus', 'Mercury', 'Moon'];
    const auspHoras = slots.day.filter(h => auspPlanets.includes(h.planet));

    return (
      <div className="flex flex-wrap gap-1.5">
        {auspHoras.slice(0, 4).map((h, idx) => (
          <span 
            key={idx}
            className="text-[9px] font-bold px-2 py-1 rounded bg-blue-500/10 border border-blue-300 text-blue-800"
            title={`Rule Lord: ${h.planet}`}
          >
            {language === 'hi' ? h.planetHi : h.planet}: {formatDecimalHours(h.start)}
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-card-bg border border-border-color rounded-3xl p-5 shadow-sm font-sans space-y-4">
      <h3 className="text-sm font-bold uppercase tracking-wider text-text-primary border-b border-border-color/30 pb-2 mb-4">
        📅 7-Day Auspicious Weekly Forecast
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-bg-secondary text-text-secondary/70 uppercase font-bold tracking-wider">
              <th className="p-3 border-b border-border-color">Day / Date</th>
              <th className="p-3 border-b border-border-color">
                {type === 'choghadiya' ? 'Best Day Choghadiya Slots' : type === 'rahu' ? 'Rahu Kaal Window' : 'Best Planetary Horas'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-color/30">
            {days.map((d, idx) => (
              <tr key={idx} className="hover:bg-bg-primary/30 transition-colors">
                <td className="p-3 font-medium whitespace-nowrap">
                  {getDayLabel(d)}
                </td>
                <td className="p-3">
                  {type === 'choghadiya' && getChoghadiyaWeeklyData(d)}
                  {type === 'rahu' && getRahuKalaWeeklyData(d)}
                  {type === 'hora' && getHoraWeeklyData(d)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
