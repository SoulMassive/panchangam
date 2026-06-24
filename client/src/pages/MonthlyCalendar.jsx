import React from 'react';
import CalendarGrid from '../components/calendar/CalendarGrid';

export default function MonthlyCalendar() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="border-b border-border-color/30 pb-4">
        <h2 className="text-xl font-serif font-black text-text-primary">
          Monthly Almanac Calendar
        </h2>
        <p className="text-xs text-text-secondary mt-1">
          Click on any date to open the detailed five-element daily panchang calculations.
        </p>
      </div>
      <CalendarGrid />
    </div>
  );
}
