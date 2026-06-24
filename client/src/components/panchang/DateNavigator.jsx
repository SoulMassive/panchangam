import React from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

export default function DateNavigator({ date, onChange }) {
  const handlePrevDay = () => {
    const d = new Date(date);
    d.setDate(d.getDate() - 1);
    onChange(d);
  };

  const handleNextDay = () => {
    const d = new Date(date);
    d.setDate(d.getDate() + 1);
    onChange(d);
  };

  const handleToday = () => {
    onChange(new Date());
  };

  const handleDateChange = (e) => {
    if (e.target.value) {
      onChange(new Date(e.target.value));
    }
  };

  // Format date for the input (YYYY-MM-DD)
  const formatDateForInput = (d) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border border-border-color bg-card-bg shadow-xs font-sans print:hidden">
      <div className="flex items-center space-x-2">
        <button
          onClick={handlePrevDay}
          className="p-2 rounded-lg hover:bg-saffron-900/10 text-saffron-900 transition-colors"
          title="Previous Day"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={handleToday}
          className="px-3 py-1.5 rounded-lg bg-saffron-900 text-gold text-xs font-bold hover:shadow-md transition-shadow"
        >
          Today
        </button>

        <button
          onClick={handleNextDay}
          className="p-2 rounded-lg hover:bg-saffron-900/10 text-saffron-900 transition-colors"
          title="Next Day"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center space-x-2 border border-border-color rounded-xl px-3 py-1.5 bg-bg-secondary">
        <Calendar className="w-4 h-4 text-saffron-900" />
        <input
          type="date"
          value={formatDateForInput(date)}
          onChange={handleDateChange}
          className="bg-transparent border-0 text-xs font-bold text-text-primary focus:outline-none cursor-pointer"
        />
      </div>
    </div>
  );
}
