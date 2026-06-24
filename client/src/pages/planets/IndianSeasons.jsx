import React, { useMemo } from 'react';
import { usePanchang } from '../../context/PanchangContext';
import {
  getPlanetaryPositions,
  getJulianDate,
  getSunLongitude,
  getCenturies,
  normalize360
} from '../../utils/calculations/astroEngine';
import rituData from '../../data/planets/ritu_data.json';
import PlanetsLayout from '../../components/planets/PlanetsLayout';
import RituCard from '../../components/planets/RituCard';
import { Sun, Leaf } from 'lucide-react';

// Ritu colors
const RITU_COLORS = {
  vasanta:  { stroke: '#ff69b4', fill: '#ffe4ec', emoji: '🌸' },
  grishma:  { stroke: '#ff8c00', fill: '#fff3d9', emoji: '☀️' },
  varsha:   { stroke: '#4169e1', fill: '#dce8ff', emoji: '🌧️' },
  sharad:   { stroke: '#8b4513', fill: '#f5deb3', emoji: '🍂' },
  hemanta:  { stroke: '#4682b4', fill: '#d0e8f5', emoji: '❄️' },
  shishira: { stroke: '#708090', fill: '#eef2f5', emoji: '☃️' }
};

// Draw seasons wheel SVG
function RituWheel({ activeSunLon }) {
  const cx = 200, cy = 200, r = 140, innerR = 60;
  const segments = rituData.ritus;
  const total = 360;

  return (
    <svg viewBox="0 0 400 400" className="w-full max-w-sm mx-auto">
      {/* Background */}
      <circle cx={cx} cy={cy} r={r + 20} fill="#0f172a" opacity="0.05" />

      {segments.map((ritu, idx) => {
        const startAngle = (ritu.sunLongitudeStart - 90) * (Math.PI / 180);
        const endAngle = (ritu.sunLongitudeEnd - 90) * (Math.PI / 180);
        const midAngle = (startAngle + endAngle) / 2;

        const x1 = cx + r * Math.cos(startAngle);
        const y1 = cy + r * Math.sin(startAngle);
        const x2 = cx + r * Math.cos(endAngle);
        const y2 = cy + r * Math.sin(endAngle);
        const xi1 = cx + innerR * Math.cos(startAngle);
        const yi1 = cy + innerR * Math.sin(startAngle);
        const xi2 = cx + innerR * Math.cos(endAngle);
        const yi2 = cy + innerR * Math.sin(endAngle);

        const colors = RITU_COLORS[ritu.id] || RITU_COLORS.vasanta;
        const textX = cx + (r + innerR) / 2 * Math.cos(midAngle);
        const textY = cy + (r + innerR) / 2 * Math.sin(midAngle);

        // Is this the active ritu?
        const lon = ((activeSunLon % 360) + 360) % 360;
        const isActive = lon >= ritu.sunLongitudeStart && lon < ritu.sunLongitudeEnd;

        return (
          <g key={ritu.id}>
            <path
              d={`M ${xi1} ${yi1} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} L ${xi2} ${yi2} A ${innerR} ${innerR} 0 0 0 ${xi1} ${yi1} Z`}
              fill={colors.fill}
              stroke={isActive ? colors.stroke : '#ccc'}
              strokeWidth={isActive ? '3' : '1.5'}
              opacity={isActive ? 1 : 0.75}
            />
            <text
              x={textX}
              y={textY - 6}
              textAnchor="middle"
              fontSize={isActive ? '11' : '9'}
              fontWeight={isActive ? 'bold' : 'normal'}
              fill={isActive ? colors.stroke : '#666'}
              fontFamily="serif"
            >
              {ritu.english}
            </text>
            <text
              x={textX}
              y={textY + 8}
              textAnchor="middle"
              fontSize="10"
              fill={isActive ? colors.stroke : '#888'}
            >
              {RITU_COLORS[ritu.id].emoji}
            </text>
          </g>
        );
      })}

      {/* Sun position indicator */}
      {(() => {
        const sunAngle = ((activeSunLon % 360) - 90) * (Math.PI / 180);
        const sx = cx + (innerR + 20) * Math.cos(sunAngle);
        const sy = cy + (innerR + 20) * Math.sin(sunAngle);
        return (
          <circle cx={sx} cy={sy} r="8" fill="#FF8C00" stroke="white" strokeWidth="2" />
        );
      })()}

      {/* Center label */}
      <circle cx={cx} cy={cy} r={innerR - 4} fill="white" stroke="#e5e7eb" strokeWidth="1.5" />
      <text x={cx} y={cy - 8} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#9f2800" fontFamily="serif">
        ऋतु चक्र
      </text>
      <text x={cx} y={cy + 8} textAnchor="middle" fontSize="9" fill="#666">
        Season Wheel
      </text>
    </svg>
  );
}

export default function IndianSeasons() {
  const { language } = usePanchang();

  // Get current tropical sun longitude
  const now = new Date();
  const jd = getJulianDate(now);
  const t = getCenturies(jd);
  const { lon: sunLonTropical } = getSunLongitude(t);

  // Current Ritu
  const activeRitu = rituData.ritus.find(r =>
    sunLonTropical >= r.sunLongitudeStart && sunLonTropical < r.sunLongitudeEnd
  );

  return (
    <PlanetsLayout
      title={language === 'hi' ? 'भारतीय ऋतु चक्र' : 'Indian Seasonal Calendar (Ritu)'}
      titleHindi="षड् ऋतु विवरण"
      subtitle={language === 'hi' ? 'सूर्य की सायण गति पर आधारित ६ हिन्दू ऋतुएँ' : 'Six Hindu Ritus (seasons) based on tropical solar longitude'}
      description={
        language === 'hi'
          ? 'भारतीय पंचांग में ६ ऋतुएँ होती हैं जो सूर्य के सायण देशांतर पर आधारित हैं। प्रत्येक ऋतु लगभग दो वैदिक मासों (२ × ३० अंश सौर) की होती है।'
          : 'The Hindu calendar recognizes 6 Ritus spanning ~60° of tropical solar longitude each. Each Ritu is associated with 2 Vedic months, a presiding deity, and characteristic weather patterns.'
      }
    >
      <div className="space-y-8">

        {/* Active Ritu Highlight */}
        {activeRitu && (
          <div className="bg-gradient-to-r from-amber-700 via-orange-700 to-amber-800 text-white rounded-3xl p-6 space-y-2 shadow-xl">
            <div className="flex items-center gap-2">
              <Sun className="w-5 h-5 text-amber-300 animate-spin-slow" />
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-300">
                {language === 'hi' ? 'वर्तमान ऋतु' : 'Current Season'}
              </span>
            </div>
            <h2 className="text-2xl font-serif font-black flex items-center gap-2">
              {RITU_COLORS[activeRitu.id]?.emoji} {language === 'hi' ? activeRitu.hindi : activeRitu.english}
            </h2>
            <p className="text-sm text-amber-200">
              {language === 'hi' ? activeRitu.sanskrit : activeRitu.hindi} | {language === 'hi' ? 'अधिष्ठाता देवता' : 'Deity'}: {activeRitu.deity}
            </p>
            <p className="text-xs text-amber-100/80">
              {language === 'hi' ? 'वर्तमान सौर देशांतर' : 'Current Solar Longitude'}: {sunLonTropical.toFixed(2)}°
              ({language === 'hi' ? 'सायण' : 'Tropical'})
            </p>
          </div>
        )}

        {/* Wheel + Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Wheel */}
          <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-saffron-900 font-serif flex items-center gap-1.5">
              <Leaf className="w-4 h-4 text-saffron-900" />
              {language === 'hi' ? 'ऋतु चक्र चित्र' : 'Ritu Season Wheel'}
            </h3>
            <RituWheel activeSunLon={sunLonTropical} />
            <p className="text-[10px] text-text-secondary/60 text-center">
              {language === 'hi'
                ? '🔴 बिंदु — वर्तमान सूर्य स्थिति (सायण)'
                : '🔴 Dot = Current Sun position (Tropical)'}
            </p>
          </div>

          {/* Current Sun Stats */}
          <div className="space-y-4">
            <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-3 text-xs">
              <h3 className="text-sm font-bold text-saffron-900 font-serif border-b border-border-color/20 pb-2">
                {language === 'hi' ? 'सूर्य स्थिति एवं ऋतु तथ्य' : 'Solar Position & Ritu Facts'}
              </h3>
              {[
                { en: 'Current Date', hi: 'वर्तमान तिथि', val: now.toLocaleDateString() },
                { en: 'Tropical Sun Longitude', hi: 'सायण सूर्य देशांतर', val: `${sunLonTropical.toFixed(2)}°`, mono: true },
                { en: 'Active Ritu', hi: 'वर्तमान ऋतु', val: activeRitu ? `${activeRitu.english} (${activeRitu.sanskrit})` : '—', bold: true },
                { en: 'Vedic Months', hi: 'वैदिक मास', val: activeRitu?.months?.join(' & ') || '—' },
                { en: 'Gregorian Period', hi: 'ग्रेगोरियन अवधि', val: activeRitu?.gregorianApprox || '—' },
                { en: 'Presiding Deity', hi: 'अधिष्ठाता देवता', val: activeRitu?.deity || '—', saffron: true }
              ].map((row, idx) => (
                <div key={idx} className="flex justify-between border-b border-border-color/20 pb-2">
                  <span className="font-semibold text-text-secondary">{language === 'hi' ? row.hi : row.en}</span>
                  <span className={`font-bold text-text-primary ${row.mono ? 'font-mono' : ''} ${row.saffron ? 'text-saffron-900 font-serif' : ''}`}>
                    {row.val}
                  </span>
                </div>
              ))}
            </div>

            <div className="bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-800/30 rounded-2xl p-4 text-xs text-text-secondary leading-relaxed space-y-1">
              <p className="font-bold text-saffron-900 text-sm font-serif">
                {language === 'hi' ? 'षड्ऋतु — वैदिक ज्ञान' : 'Shadrutu — Vedic Knowledge'}
              </p>
              <p>
                {language === 'hi'
                  ? 'वेदों में ऋतुओं का उल्लेख सृष्टि के नियमन में होता है। प्रत्येक ऋतु में विशेष आहार, आचार और पूजा विधि बताई गई है।'
                  : 'Ancient Vedic texts describe the Shadrutu (six seasons) as governing the rhythm of creation. Each season prescribes specific diet, lifestyle, and worship practices.'}
              </p>
            </div>
          </div>
        </div>

        {/* All 6 Ritu Cards */}
        <div>
          <h3 className="text-sm font-bold text-saffron-900 font-serif mb-4 flex items-center gap-1.5">
            <Leaf className="w-4 h-4 text-saffron-900" />
            {language === 'hi' ? 'सम्पूर्ण षड्ऋतु विवरण' : 'All Six Hindu Seasons (Shadrutu)'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pt-2">
            {rituData.ritus.map(ritu => {
              const lon = ((sunLonTropical % 360) + 360) % 360;
              const isActive = lon >= ritu.sunLongitudeStart && lon < ritu.sunLongitudeEnd;
              return (
                <RituCard key={ritu.id} ritu={ritu} isActive={isActive} />
              );
            })}
          </div>
        </div>

      </div>
    </PlanetsLayout>
  );
}
