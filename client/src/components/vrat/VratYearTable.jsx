import React from 'react';
import { usePanchang } from '../../context/PanchangContext';
import { Printer, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function VratYearTable({ vratType, year, dates = [] }) {
  const { language } = usePanchang();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-card-bg border border-border-color rounded-2xl overflow-hidden shadow-sm font-sans space-y-4 p-4 sm:p-5">
      <div className="flex justify-between items-center border-b border-border-color/30 pb-3 mb-2 print:hidden">
        <h4 className="text-xs font-black uppercase text-text-secondary tracking-wider">
          Yearly Calendar Table ({year})
        </h4>
        <button
          onClick={handlePrint}
          className="flex items-center space-x-1 px-3 py-1.5 rounded-xl border border-border-color bg-bg-secondary/40 hover:bg-bg-secondary text-xs font-bold text-text-secondary hover:text-text-primary transition-all"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print Table</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs divide-y divide-border-color/30">
          <thead className="bg-bg-secondary font-bold text-text-secondary">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Date</th>
              <th className="p-3">Day</th>
              <th className="p-3">Hindu Month</th>
              <th className="p-3">Tithi / Transit</th>
              <th className="p-3">Timing / Moonrise</th>
              <th className="p-3">Special Info</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-color/20 text-text-primary">
            {dates.length > 0 ? (
              dates.map((d, idx) => {
                const dateStr = d.date
                  ? d.date.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', { day: 'numeric', month: 'short' })
                  : "";
                const dayStr = d.date
                  ? d.date.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', { weekday: 'short' })
                  : "";
                
                // Determine row highlight if today
                const isToday = d.date && new Date().toDateString() === d.date.toDateString();

                return (
                  <tr 
                    key={idx} 
                    className={`hover:bg-bg-secondary/40 transition-colors ${
                      isToday ? 'bg-[#FFFDE7] dark:bg-[#2A2312] border-y-2 border-y-gold font-bold' : ''
                    }`}
                  >
                    <td className="p-3">{idx + 1}</td>
                    <td className="p-3 font-mono">{dateStr}</td>
                    <td className="p-3">{dayStr}</td>
                    <td className="p-3 font-semibold">{language === 'hi' ? d.monthHi || d.month : d.month || 'Solar Month'}</td>
                    <td className="p-3 text-saffron-900">{d.tithi}</td>
                    <td className="p-3">
                      {vratType === 'ekadashi' || vratType === 'iskcon-ekadashi'
                        ? `Parana: ${d.paranaStart} - ${d.paranaEnd}`
                        : d.moonrise 
                          ? `Moonrise: ${d.moonrise}` 
                          : d.pradoshStart 
                            ? `Pradosh: ${d.pradoshStart} - ${d.pradoshEnd}`
                            : d.nishitaKaal 
                              ? `Nishita: ${d.nishitaKaal}`
                              : 'Sunrise to Sunset'}
                    </td>
                    <td className="p-3">
                      {d.isAngarki ? (
                        <span className="angarki-badge bg-orange-700 text-white px-2 py-0.5 rounded text-[9px] font-black uppercase">
                          Angarki!
                        </span>
                      ) : d.special ? (
                        <span className="text-[10px] text-indigo-700 font-semibold">{d.special}</span>
                      ) : (
                        <span className="text-[10px] text-text-secondary/60">-</span>
                      )}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="7" className="p-4 text-center text-text-secondary/60">
                  No dates calculated for this year.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
