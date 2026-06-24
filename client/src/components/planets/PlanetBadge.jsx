import React from 'react';
import planetAttributes from '../../data/planets/planet_attributes.json';

export default function PlanetBadge({ planet, size = 'md' }) {
  const planetId = typeof planet === 'string' ? planet.toLowerCase() : planet?.id?.toLowerCase();
  
  const attr = planetAttributes.planets.find(p => p.id === planetId) || {
    id: planetId,
    sanskrit: planet?.sanskrit || planet?.name || 'ग्रह',
    english: planet?.english || planet?.nameEn || 'Planet',
    symbol: '☉',
    color: '#9F2800'
  };

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 space-x-1',
    md: 'text-xs px-3 py-1 space-x-1.5',
    lg: 'text-sm px-4 py-2 space-x-2'
  }[size];

  return (
    <span
      className={`inline-flex items-center rounded-full font-bold border transition-all ${sizeClasses}`}
      style={{
        backgroundColor: `${attr.color}15`,
        borderColor: `${attr.color}35`,
        color: attr.color
      }}
    >
      <span className="font-mono">{attr.symbol}</span>
      <span className="font-devanagari font-black">{attr.sanskrit}</span>
      <span className="opacity-70 text-[9px] font-sans font-semibold">({attr.english})</span>
    </span>
  );
}
