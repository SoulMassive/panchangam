import React from 'react';
import { Search, Filter, RefreshCw } from 'lucide-react';
import { usePanchang } from '../../context/PanchangContext';

export default function FestivalFilter({
  query,
  onQueryChange,
  selectedMonth,
  onMonthChange,
  selectedRegion,
  onRegionChange,
  selectedCategory,
  onCategoryChange,
  onReset
}) {
  const { language } = usePanchang();

  const months = [
    { value: '', label: 'All Months' },
    { value: '0', label: 'January' },
    { value: '1', label: 'February' },
    { value: '2', label: 'March' },
    { value: '3', label: 'April' },
    { value: '4', label: 'May' },
    { value: '5', label: 'June' },
    { value: '6', label: 'July' },
    { value: '7', label: 'August' },
    { value: '8', label: 'September' },
    { value: '9', label: 'October' },
    { value: '10', label: 'November' },
    { value: '11', label: 'December' }
  ];

  const regions = [
    { value: '', label: 'All Regions' },
    { value: 'all', label: 'National' },
    { value: 'North', label: 'North India' },
    { value: 'South', label: 'South India' },
    { value: 'East', label: 'East India' },
    { value: 'West', label: 'West India' }
  ];

  const categories = [
    { value: '', label: 'All Categories' },
    { value: 'major', label: 'Major Festivals' },
    { value: 'regional', label: 'Regional Customs' },
    { value: 'vrat', label: 'Fasting Vrats' },
    { value: 'ekadashi', label: 'Ekadashi Dates' },
    { value: 'sankranti', label: 'Solar Sankrantis' },
    { value: 'avatar', label: 'Avatar Jayantis' },
    { value: 'gurus', label: 'Gurus & Sages' }
  ];

  return (
    <div className="bg-card-bg border border-border-color rounded-2xl p-4 shadow-xs font-sans w-full space-y-4 print:hidden text-xs">
      {/* Top Search Row */}
      <div className="flex flex-col md:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-text-secondary/50" />
          <input
            type="text"
            placeholder="Search by name, significance, or deities..."
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-border-color bg-bg-secondary/20 text-text-primary focus:outline-none focus:ring-1 focus:ring-saffron-900"
          />
        </div>

        {/* Reset */}
        <button
          onClick={onReset}
          className="flex items-center justify-center space-x-1.5 px-4 py-2 border border-border-color rounded-lg bg-bg-secondary/40 hover:bg-bg-secondary text-text-secondary hover:text-text-primary font-bold transition-all shrink-0"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Filters</span>
        </button>
      </div>

      {/* Select Filters Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Month */}
        <div className="flex flex-col space-y-1">
          <span className="text-[9px] uppercase font-bold text-text-secondary">Month</span>
          <select
            value={selectedMonth}
            onChange={(e) => onMonthChange(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border-color bg-bg-secondary/30 text-text-primary focus:outline-none focus:ring-1 focus:ring-saffron-900"
          >
            {months.map(m => (
              <option key={m.value} value={m.value}>{m.label}</option>
            ))}
          </select>
        </div>

        {/* Region */}
        <div className="flex flex-col space-y-1">
          <span className="text-[9px] uppercase font-bold text-text-secondary">Region</span>
          <select
            value={selectedRegion}
            onChange={(e) => onRegionChange(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border-color bg-bg-secondary/30 text-text-primary focus:outline-none focus:ring-1 focus:ring-saffron-900"
          >
            {regions.map(r => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>
        </div>

        {/* Category */}
        <div className="flex flex-col space-y-1">
          <span className="text-[9px] uppercase font-bold text-text-secondary">Category</span>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border-color bg-bg-secondary/30 text-text-primary focus:outline-none focus:ring-1 focus:ring-saffron-900"
          >
            {categories.map(c => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
