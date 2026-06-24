import React from 'react';

export default function CalendarLegend() {
  const legendItems = [
    { label: 'Major Festival', color: 'var(--major-festival)', description: 'Deep Orange' },
    { label: 'Vrat / Fasting', color: 'var(--vrat-fasting)', description: 'Yellow' },
    { label: 'Auspicious Day', color: 'var(--auspicious)', description: 'Green' },
    { label: 'Inauspicious Day', color: 'var(--inauspicious)', description: 'Red' },
    { label: 'Purnima (Full Moon)', color: 'var(--purnima)', description: 'Silver/Indigo Accent', border: '1px solid var(--border-color)' },
    { label: 'Amavasya (New Moon)', color: 'var(--amavasya)', description: 'Dark Blue-Grey' },
    { label: 'Ekadashi', color: 'var(--ekadashi)', description: 'Dark Green' },
    { label: 'Sankranti (Solar Transit)', color: 'var(--sankranti)', description: 'Orange' },
    { label: 'Public Holiday', color: 'var(--public-holiday)', description: 'Dark Blue' },
  ];

  return (
    <div className="bg-card-bg border border-border-color rounded-2xl p-4 sm:p-6 shadow-sm">
      <h4 className="text-sm font-bold text-text-primary uppercase tracking-wider mb-4 border-b border-border-color/30 pb-2">
        Calendar Legend & Color Codes
      </h4>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {legendItems.map((item, idx) => (
          <div key={idx} className="flex items-center space-x-2 text-xs">
            <span 
              className="w-4 h-4 rounded-full shrink-0 shadow-xs" 
              style={{ 
                backgroundColor: item.color,
                border: item.border || 'none'
              }}
            />
            <span className="text-text-secondary font-medium">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
