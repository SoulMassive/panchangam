import React, { useState, useEffect } from 'react';
import { usePanchang } from '../context/PanchangContext';
import { getDailyPanchang, formatDecimalHours } from '../utils/calculations/panchangCalc';
import { getVinchudo } from '../utils/calculations/panchang';
import { ShieldAlert, Info, Calendar, Sparkles, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Components
import CitySelector from '../components/common/CitySelector';
import DateNavigator from '../components/panchang/DateNavigator';
import PanchangShareBar from '../components/panchang/PanchangShareBar';

export default function Vinchudo() {
  const { selectedCity } = usePanchang();
  const [date, setDate] = useState(new Date());
  const [todayVinchudo, setTodayVinchudo] = useState(null);
  const [monthlyVinchudoPeriods, setMonthlyVinchudoPeriods] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      // 1. Calculate today's status
      const res = getVinchudo(date);
      setTodayVinchudo(res);

      // 2. Calculate monthly Vinchudo periods
      // Look at every day in the current month to find Scorpio transits
      const year = date.getFullYear();
      const month = date.getMonth();
      const numDays = new Date(year, month + 1, 0).getDate();
      const periods = [];
      let inPeriod = false;
      let startInfo = null;

      for (let day = 1; day <= numDays; day++) {
        const checkDate = new Date(year, month, day, 12, 0, 0); // solar midday check
        const vInfo = getVinchudo(checkDate);

        if (vInfo.isInScorpio && !inPeriod) {
          // Started Vinchudo
          inPeriod = true;
          startInfo = {
            startDate: new Date(year, month, day),
            startTime: "Sunrise" // approximate
          };
        } else if (!vInfo.isInScorpio && inPeriod) {
          // Ended Vinchudo
          inPeriod = false;
          periods.push({
            start: `${startInfo.startDate.getDate()} ${startInfo.startDate.toLocaleDateString(undefined, { month: 'short' })}`,
            end: `${day - 1} ${checkDate.toLocaleDateString(undefined, { month: 'short' })}`,
            duration: "Approx 2.5 Days"
          });
        }
      }

      // If month ends and we are still in Scorpio
      if (inPeriod) {
        periods.push({
          start: `${startInfo.startDate.getDate()} ${startInfo.startDate.toLocaleDateString(undefined, { month: 'short' })}`,
          end: `${numDays} ${date.toLocaleDateString(undefined, { month: 'short' })}`,
          duration: "Approx 2.5 Days"
        });
      }

      setMonthlyVinchudoPeriods(periods);
      setLoading(false);
    }, 200);
  }, [date, selectedCity]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 font-sans">
      
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-border-color pb-4 gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-serif font-black text-saffron-900 tracking-tight flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-gold animate-pulse" />
            <span>Vinchudo Muhurta (વિંચુડો / विंचुड़ो मुहूर्त)</span>
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Track Scorpio lunar transits and inauspicious periods in the Gujarati tradition.
          </p>
        </div>
        <CitySelector />
      </div>

      <DateNavigator date={date} onChange={setDate} />
      <PanchangShareBar title="Vinchudo Muhurta" date={date} />

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Meaning and prohibited actions */}
        <div className="space-y-6">
          
          {/* Explanation */}
          <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs text-left space-y-4">
            <h3 className="font-serif font-bold text-base text-saffron-900 border-b border-border-color/30 pb-2">
              What is Vinchudo?
            </h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              Vinchudo (વિંચુડો) is an inauspicious period in Gujarati astrological calendar. It occurs whenever the Moon transits through the zodiac sign of <strong>Scorpio (Vrishchika Rashi)</strong>. 
            </p>
            <p className="text-xs text-text-secondary leading-relaxed">
              Since Scorpio is ruled by Mars and represents the scorpion, Moon's debilitation here is believed to create obstacles, delays, and friction in new beginnings.
            </p>
            <div className="p-3 bg-rose-500/10 border-l-4 border-l-rose-600 rounded text-rose-800 text-xs">
              <span className="font-bold block">Key Rule:</span>
              Avoid starting any auspicious work or business signings during Vinchudo.
            </div>
          </div>

          {/* Prohibited Activities */}
          <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs text-left space-y-3">
            <h3 className="font-serif font-bold text-base text-text-primary border-b border-border-color/30 pb-2">
              Avoid during Vinchudo
            </h3>
            <ul className="list-disc pl-4 text-xs text-text-secondary space-y-2">
              <li><strong>Marriage (विवाह)</strong> — leads to disputes or lack of marital bliss.</li>
              <li><strong>Griha Pravesh (गृह प्रवेश)</strong> — entering a new home during this time is prohibited.</li>
              <li><strong>Business Signings</strong> — purchasing land, stocks, or starting a shop.</li>
              <li><strong>Sowing Seeds</strong> — agricultural plantings are delayed.</li>
              <li><strong>Long Travels</strong> — travels started in Vinchudo face delays.</li>
            </ul>
          </div>
        </div>

        {/* MIDDLE / RIGHT COLUMN: Today's Status & Monthly List */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Today's Status Banner */}
          {todayVinchudo && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-xs text-left flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-text-secondary/70">Current Vinchudo Status</span>
                <h2 className={`text-3xl font-black font-serif ${todayVinchudo.isInScorpio ? 'text-red-700' : 'text-green-700'}`}>
                  {todayVinchudo.isInScorpio ? 'Vinchudo Active / चालू विंचुड़ो' : 'Vinchudo Inactive / विंचुड़ो मुक्त'}
                </h2>
                <p className="text-xs text-text-secondary mt-1">
                  Moon's Nirayana Longitude: <span className="font-bold text-saffron-900">{todayVinchudo.longitude.toFixed(2)}°</span> ({todayVinchudo.isInScorpio ? 'Scorpio Sign' : 'Other Sign'})
                </p>
              </div>

              <div>
                {todayVinchudo.isInScorpio ? (
                  <span className="px-4 py-2 rounded-xl bg-red-100 text-red-800 text-xs font-black uppercase tracking-wider animate-pulse flex items-center gap-1">
                    <ShieldAlert className="w-4 h-4" />
                    <span>Inauspicious Period</span>
                  </span>
                ) : (
                  <span className="px-4 py-2 rounded-xl bg-green-100 text-green-800 text-xs font-black uppercase tracking-wider flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    <span>Auspicious for Work</span>
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Monthly Vinchudo Table */}
          <h2 className="text-lg font-serif font-black text-text-primary border-b border-border-color/30 pb-2 text-left flex items-center gap-2">
            <Calendar className="w-5 h-5 text-saffron-900" />
            <span>Monthly Vinchudo Calendar (मासिक विंचुड़ो सूची)</span>
          </h2>

          <div className="bg-card-bg border border-border-color rounded-2xl shadow-xs overflow-hidden">
            {loading ? (
              <div className="py-16 text-center text-text-secondary/70 animate-pulse font-semibold">
                Scanning month transits...
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-bg-secondary border-b border-border-color text-[10px] uppercase font-bold tracking-wider text-text-secondary">
                    <th className="px-6 py-3">Start Date</th>
                    <th className="px-6 py-3">End Date</th>
                    <th className="px-6 py-3">Duration</th>
                    <th className="px-6 py-3 text-center">Caution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-color/30 text-xs">
                  {monthlyVinchudoPeriods.length > 0 ? (
                    monthlyVinchudoPeriods.map((period, i) => (
                      <tr key={i} className="hover:bg-red-500/5 transition-colors">
                        <td className="px-6 py-3 font-semibold text-text-primary">
                          {period.start}
                        </td>
                        <td className="px-6 py-3 font-semibold text-text-primary">
                          {period.end}
                        </td>
                        <td className="px-6 py-3 text-text-secondary">
                          {period.duration}
                        </td>
                        <td className="px-6 py-3 text-center">
                          <span className="px-2.5 py-0.5 rounded-full text-[9px] bg-red-100 text-red-800 font-bold uppercase">
                            Avoid Muhurtas
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="px-6 py-12 text-center text-text-secondary/50">
                        No Vinchudo Scorpio transits identified in this calendar month.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>

          <div className="flex items-center space-x-2 text-[10px] text-text-secondary/60 bg-bg-secondary p-3 rounded-xl border border-border-color/30 text-left">
            <Info className="w-4 h-4 text-saffron-900 flex-shrink-0" />
            <span>Note: Although Vinchudo is generally avoided for weddings and house-warming ceremonies, normal prayers, daily puja, charity (Daan), and reciting stotrams are highly encouraged during this transit.</span>
          </div>

        </div>

      </div>

    </div>
  );
}
