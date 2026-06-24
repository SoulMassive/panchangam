import React, { useState, useEffect } from 'react';
import { usePanchang } from '../context/PanchangContext';
import { getDailyPanchang, formatDecimalHours } from '../utils/calculations/panchangCalc';
import { getFestivalsForDate } from '../utils/festivalDB';
import { ChevronLeft, ChevronRight, Calendar, Printer, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Components
import CitySelector from '../components/common/CitySelector';

export default function MonthPanchang() {
  const { selectedCity, language } = usePanchang();
  const { t } = useTranslation();
  const [activeDate, setActiveDate] = useState(new Date());
  const [daysData, setDaysData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Month navigation
  const prevMonth = () => {
    const d = new Date(activeDate);
    d.setMonth(d.getMonth() - 1);
    setActiveDate(d);
  };

  const nextMonth = () => {
    const d = new Date(activeDate);
    d.setMonth(d.getMonth() + 1);
    setActiveDate(d);
  };

  const setToday = () => {
    setActiveDate(new Date());
  };

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const year = activeDate.getFullYear();
      const month = activeDate.getMonth(); // 0-indexed
      
      const numDays = new Date(year, month + 1, 0).getDate();
      const list = [];

      for (let day = 1; day <= numDays; day++) {
        const currentDate = new Date(year, month, day);
        const lat = selectedCity.lat;
        const lng = selectedCity.lng;
        const tzOffset = 5.5; // IST

        const pData = getDailyPanchang(currentDate, lat, lng, tzOffset);
        const fests = getFestivalsForDate(currentDate, lat, lng, tzOffset);

        list.push({
          day,
          date: currentDate,
          panchang: pData,
          festivals: fests
        });
      }

      setDaysData(list);
      setLoading(false);
    }, 200);
  }, [activeDate, selectedCity]);

  const monthYearLabel = activeDate.toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric'
  });

  const isToday = (date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 font-sans print:p-0 print:m-0">
      
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-border-color pb-4 gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-serif font-black text-saffron-900 tracking-tight flex items-center gap-2">
            <Calendar className="w-6 h-6 text-gold" />
            <span>Monthly Panchang Table (मासिक पंचांग तालिका)</span>
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Complete five-element listings for the month in <span className="font-semibold text-saffron-900">{selectedCity.name}</span>
          </p>
        </div>

        <div className="flex flex-wrap gap-2 items-center">
          <CitySelector />
          <button
            onClick={handlePrint}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-full border border-border-color bg-white hover:bg-saffron-900/10 hover:text-saffron-900 text-xs font-bold text-text-primary transition-all"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / PDF</span>
          </button>
        </div>
      </div>

      {/* Navigation Row */}
      <div className="flex items-center justify-between p-4 rounded-xl border border-border-color bg-card-bg shadow-xs print:hidden">
        <div className="flex items-center space-x-2">
          <button
            onClick={prevMonth}
            className="p-2 rounded-lg hover:bg-saffron-900/10 text-saffron-900 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={setToday}
            className="px-3 py-1.5 rounded-lg bg-saffron-900 text-gold text-xs font-bold hover:shadow-md transition-shadow"
          >
            Current Month
          </button>
          <button
            onClick={nextMonth}
            className="p-2 rounded-lg hover:bg-saffron-900/10 text-saffron-900 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="text-base font-black text-text-primary font-serif">
          {monthYearLabel}
        </div>
      </div>

      {/* Table view container */}
      <div className="bg-card-bg border border-border-color rounded-2xl shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-24 text-center text-text-secondary/70 animate-pulse font-semibold">
            Calculating Monthly parameters...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-bg-secondary border-b border-border-color text-[10px] uppercase font-bold tracking-wider text-text-secondary">
                  <th className="px-4 py-3 text-center w-14">Date</th>
                  <th className="px-4 py-3 w-20">Weekday</th>
                  <th className="px-4 py-3">Tithi</th>
                  <th className="px-4 py-3">Nakshatra</th>
                  <th className="px-4 py-3">Yoga</th>
                  <th className="px-4 py-3 w-20">Sunrise</th>
                  <th className="px-4 py-3 w-20">Sunset</th>
                  <th className="px-4 py-3 max-w-[200px]">Festivals / Vrats</th>
                  <th className="px-4 py-3 text-center w-12 print:hidden">View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-color/30 text-xs">
                {daysData.map(({ day, date: d, panchang: p, festivals: f }) => {
                  const dayIsToday = isToday(d);
                  const hasFestivals = f.length > 0;
                  
                  // Row highlight coloring
                  let rowClass = "hover:bg-saffron-900/5 transition-colors";
                  if (dayIsToday) {
                    rowClass = "bg-amber-100/50 hover:bg-amber-100 border-l-4 border-l-gold transition-colors font-semibold";
                  } else if (hasFestivals) {
                    rowClass = "bg-orange-50/50 hover:bg-orange-50 transition-colors";
                  }

                  const dateUrl = `/panchang/daily?date=${d.toISOString().split('T')[0]}`;

                  return (
                    <tr key={day} className={rowClass}>
                      {/* Date */}
                      <td className="px-4 py-3 text-center font-bold text-text-primary">
                        {day}
                      </td>
                      
                      {/* Weekday */}
                      <td className="px-4 py-3 text-text-secondary font-medium">
                        {language === 'hi' ? p.weekdayNameHi : p.weekdayName.split(' ')[0]}
                      </td>
                      
                      {/* Tithi */}
                      <td className="px-4 py-3">
                        <div className="font-bold text-text-primary">
                          {language === 'hi' ? p.tithi.nameHi : p.tithi.name}
                        </div>
                        <div className="text-[10px] text-text-secondary/70">
                          Ends: {p.tithi.endTime}
                        </div>
                      </td>

                      {/* Nakshatra */}
                      <td className="px-4 py-3">
                        <div className="font-bold text-text-primary">
                          {language === 'hi' ? p.nakshatra.nameHi : p.nakshatra.name}
                        </div>
                        <div className="text-[10px] text-text-secondary/70">
                          Ends: {p.nakshatra.endTime}
                        </div>
                      </td>

                      {/* Yoga */}
                      <td className="px-4 py-3 text-text-secondary">
                        {language === 'hi' ? p.yoga.nameHi : p.yoga.name}
                      </td>

                      {/* Sunrise */}
                      <td className="px-4 py-3 font-semibold text-saffron-900">
                        {formatDecimalHours(p.sunrise)}
                      </td>

                      {/* Sunset */}
                      <td className="px-4 py-3 font-semibold text-amber-800">
                        {formatDecimalHours(p.sunset)}
                      </td>

                      {/* Festivals */}
                      <td className="px-4 py-3 max-w-[200px]">
                        {hasFestivals ? (
                          <div className="flex flex-wrap gap-1">
                            {f.map((fest, idx) => (
                              <span 
                                key={idx} 
                                className="px-2 py-0.5 rounded-full bg-saffron-900/10 text-saffron-900 text-[10px] font-bold"
                                title={language === 'hi' ? fest.descriptionHi : fest.description}
                              >
                                {language === 'hi' ? fest.nameHi : fest.name}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-text-secondary/40">—</span>
                        )}
                      </td>

                      {/* View Button */}
                      <td className="px-4 py-3 text-center print:hidden">
                        <Link 
                          to={dateUrl} 
                          className="inline-flex p-1.5 rounded-lg hover:bg-saffron-900 hover:text-white text-saffron-900 transition-all"
                          title="Open detailed daily panchang"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
