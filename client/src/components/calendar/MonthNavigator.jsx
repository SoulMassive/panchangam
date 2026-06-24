import React from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

export default function MonthNavigator({ month, year, onChange, language = 'en' }) {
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

  const handlePrev = () => {
    if (month === 0) {
      onChange(11, year - 1);
    } else {
      onChange(month - 1, year);
    }
  };

  const handleNext = () => {
    if (month === 11) {
      onChange(0, year + 1);
    } else {
      onChange(month + 1, year);
    }
  };

  const handleMonthChange = (e) => {
    onChange(Number(e.target.value), year);
  };

  const handleYearChange = (e) => {
    onChange(month, Number(e.target.value));
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-card-bg border border-border-color rounded-3xl p-4 shadow-sm font-sans">
      {/* Navigation Buttons */}
      <div className="flex items-center space-x-2">
        <button
          onClick={handlePrev}
          className="p-2 rounded-full border border-border-color bg-bg-primary text-text-primary hover:bg-saffron-900/10 hover:text-saffron-900 transition-colors"
          title="Previous Month"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        
        <span className="font-serif font-black text-base text-text-primary min-w-[120px] text-center capitalize">
          {language === 'hi' ? months[month].hi : months[month].en} {year}
        </span>

        <button
          onClick={handleNext}
          className="p-2 rounded-full border border-border-color bg-bg-primary text-text-primary hover:bg-saffron-900/10 hover:text-saffron-900 transition-colors"
          title="Next Month"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Jump Dropdowns */}
      <div className="flex items-center space-x-3 w-full sm:w-auto">
        <div className="flex items-center space-x-1 bg-bg-secondary border border-border-color rounded-xl px-2.5 py-1.5 w-full sm:w-auto">
          <Calendar className="w-4 h-4 text-saffron-900 shrink-0" />
          <select
            value={month}
            onChange={handleMonthChange}
            className="bg-transparent text-xs font-bold text-text-primary outline-none cursor-pointer w-full"
          >
            {months.map((m, idx) => (
              <option key={idx} value={idx}>
                {language === 'hi' ? m.hi : m.en}
              </option>
            ))}
          </select>
        </div>

        <input
          type="number"
          value={year}
          onChange={handleYearChange}
          className="bg-bg-secondary border border-border-color rounded-xl px-3 py-1.5 text-xs font-bold text-text-primary outline-none focus:ring-1 focus:ring-saffron-900 w-24 text-center"
          title="Jump to Year"
          min="1900"
          max="2100"
        />
      </div>
    </div>
  );
}
