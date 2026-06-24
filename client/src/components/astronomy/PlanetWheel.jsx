import React from 'react';
import { getZodiacSign } from '../../utils/calculations/astroEngine';
import { usePanchang } from '../../context/PanchangContext';

export default function PlanetWheel({ planets }) {
  const { language } = usePanchang();
  
  if (!planets || planets.length === 0) {
    return (
      <div className="w-full text-center py-6 text-xs text-text-secondary">
        Rendering planetary wheel...
      </div>
    );
  }

  const cx = 150;
  const cy = 150;
  const rOuter = 130;
  const rInner = 80;
  const rPlanets = 105;

  // 12 Sign abbreviations (English & Sanskrit)
  const signLabels = [
    { en: "Ar", hi: "मेष" }, { en: "Ta", hi: "वृषभ" }, { en: "Ge", hi: "मिथुन" },
    { en: "Cn", hi: "कर्क" }, { en: "Le", hi: "सिंह" }, { en: "Vi", hi: "कन्या" },
    { en: "Li", hi: "तुला" }, { en: "Sc", hi: "वृश्चिक" }, { en: "Sg", hi: "धनु" },
    { en: "Cp", hi: "मकर" }, { en: "Aq", hi: "कुंभ" }, { en: "Pi", hi: "मीन" }
  ];

  // Mapping from planet English name to a short 2-character code and color
  const planetDesign = {
    "Sun":     { code: "Su", color: "#FF8F00" },
    "Moon":    { code: "Mo", color: "#29B6F6" },
    "Mars":    { code: "Ma", color: "#EF5350" },
    "Mercury": { code: "Me", color: "#26A69A" },
    "Jupiter": { code: "Ju", color: "#FFCA28" },
    "Venus":   { code: "Ve", color: "#EC407A" },
    "Saturn":  { code: "Sa", color: "#AB47BC" },
    "Rahu":    { code: "Ra", color: "#78909C" },
    "Ketu":    { code: "Ke", color: "#8D6E63" }
  };

  // Convert degree to SVG Cartesian coordinates
  // Aries starts at 0 degrees. In standard charts, Aries is placed at the left (180 deg) or top (270 deg)
  // Let's place Aries (0 deg) at the right (0 deg) and proceed counter-clockwise (standard math circle direction)
  const getCoords = (degree, radius) => {
    // Subtract 180 to put Aries on the left, or 90 to put it at the bottom.
    // Let's place it standard: Aries at the right (0 degrees), running counter-clockwise.
    const angleRad = (degree * Math.PI) / 180;
    const x = cx + radius * Math.cos(angleRad);
    // Y-axis is inverted in SVG, so subtract to make it counter-clockwise
    const y = cy - radius * Math.sin(angleRad);
    return { x, y };
  };

  // Draw 12 spokes for signs
  const spokes = [];
  const labels = [];
  for (let i = 0; i < 12; i++) {
    const angle = i * 30;
    const outerPoint = getCoords(angle, rOuter);
    const innerPoint = getCoords(angle, rInner);
    
    spokes.push(
      <line
        key={`spoke-${i}`}
        x1={innerPoint.x}
        y1={innerPoint.y}
        x2={outerPoint.x}
        y2={outerPoint.y}
        stroke="var(--border-color)"
        strokeWidth="1.5"
      />
    );

    // Label coordinates (placed in the middle of each 30-degree sector, radius = 145)
    const labelAngle = angle + 15;
    const labelPos = getCoords(labelAngle, 142);
    labels.push(
      <text
        key={`label-${i}`}
        x={labelPos.x}
        y={labelPos.y}
        textAnchor="middle"
        dominantBaseline="middle"
        className="fill-text-primary text-[9px] font-sans font-bold"
      >
        {language === 'hi' ? signLabels[i].hi : signLabels[i].en}
      </text>
    );
  }

  // Draw planets on the wheel. To avoid overlapping if multiple planets are in the same degree/sign,
  // we can add a slight radial offset or angular jitter based on planet index.
  const planetMarkers = planets.map((planet, idx) => {
    const design = planetDesign[planet.nameEn] || { code: "Pl", color: "#FFD700" };
    // Jitter coordinates slightly based on index to handle conjunctions
    const angleJitter = idx * 1.5;
    const coords = getCoords(planet.longitude + angleJitter, rPlanets);
    const zodiac = getZodiacSign(planet.longitude);

    return (
      <g key={`marker-${idx}`} className="group cursor-pointer">
        <circle
          cx={coords.x}
          cy={coords.y}
          r="10"
          fill={design.color}
          className="stroke-card-bg shadow-sm"
          strokeWidth="1.5"
        />
        <text
          x={coords.x}
          y={coords.y}
          textAnchor="middle"
          dominantBaseline="middle"
          className="fill-white text-[8px] font-sans font-black pointer-events-none"
        >
          {design.code}
        </text>
        
        {/* Tooltip on hover */}
        <title>
          {planet.nameEn} ({planet.name})&#10;
          {zodiac.nameEn}: {zodiac.degree.toFixed(2)}°&#10;
          Longitude: {planet.longitude.toFixed(2)}°&#10;
          {planet.retrograde ? "Retrograde" : "Direct"}
        </title>
      </g>
    );
  });

  return (
    <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm font-sans w-full flex flex-col items-center">
      <h3 className="text-xs uppercase tracking-widest text-text-secondary/70 font-bold mb-4">
        Navagraha Transit Wheel
      </h3>

      <div className="relative w-full max-w-[280px] aspect-square">
        <svg viewBox="0 0 300 300" className="w-full h-full overflow-visible">
          {/* Background circles */}
          <circle cx={cx} cy={cy} r={rOuter} fill="none" stroke="var(--border-color)" strokeWidth="2" />
          <circle cx={cx} cy={cy} r={rInner} fill="none" stroke="var(--border-color)" strokeWidth="2" />
          
          {/* Subdivisions spokes */}
          {spokes}

          {/* Sign Sector Text Labels */}
          {labels}

          {/* Center piece */}
          <circle cx={cx} cy={cy} r="25" className="fill-saffron-900/10 stroke-saffron-900/20" strokeWidth="1" />
          <text
            x={cx}
            y={cy}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-saffron-900 font-serif font-black text-[10px]"
          >
            Veda
          </text>

          {/* Planet markers */}
          {planetMarkers}
        </svg>
      </div>
      
      <div className="flex flex-wrap justify-center gap-x-3 gap-y-1.5 mt-4 text-[10px] font-semibold text-text-secondary px-2">
        {Object.keys(planetDesign).map(p => (
          <div key={p} className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: planetDesign[p].color }}></span>
            <span>{p} ({planetDesign[p].code})</span>
          </div>
        ))}
      </div>
    </div>
  );
}
