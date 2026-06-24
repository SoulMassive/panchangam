import React, { useState, useEffect } from 'react';
import { usePanchang } from '../../context/PanchangContext';
import { 
  getPlanetaryPositions, 
  getJulianDate, 
  getCenturies, 
  getAyanamsha, 
  getZodiacSign,
  getObliquity,
  d2r,
  r2d,
  normalize360 
} from '../../utils/calculations/astroEngine';
import PlanetsLayout from '../../components/planets/PlanetsLayout';
import StatusBadge from '../../components/planets/StatusBadge';
import PlanetBadge from '../../components/planets/PlanetBadge';
import { Sparkles, Eye, ShieldAlert, Zap, Moon } from 'lucide-react';
import planetAttributes from '../../data/planets/planet_attributes.json';

// Constants
const RASHIS = [
  { name: "Mesha", nameHi: "मेष", ruler: "Mars" },
  { name: "Vrishabha", nameHi: "वृषभ", ruler: "Venus" },
  { name: "Mithuna", nameHi: "मिथुन", ruler: "Mercury" },
  { name: "Karka", nameHi: "कर्क", ruler: "Moon" },
  { name: "Simha", nameHi: "सिंह", ruler: "Sun" },
  { name: "Kanya", nameHi: "कन्या", ruler: "Mercury" },
  { name: "Tula", nameHi: "तुला", ruler: "Venus" },
  { name: "Vrishchika", nameHi: "वृश्चिक", ruler: "Mars" },
  { name: "Dhanu", nameHi: "धनु", ruler: "Jupiter" },
  { name: "Makara", nameHi: "मकर", ruler: "Saturn" },
  { name: "Kumbha", nameHi: "कुंभ", ruler: "Saturn" },
  { name: "Meena", nameHi: "मीन", ruler: "Jupiter" }
];

const NAKSHATRAS = [
  { name: "Ashwini", ruler: "Ketu" }, { name: "Bharani", ruler: "Venus" }, { name: "Krittika", ruler: "Sun" },
  { name: "Rohini", ruler: "Moon" }, { name: "Mrigashirsha", ruler: "Mars" }, { name: "Ardra", ruler: "Rahu" },
  { name: "Punarvasu", ruler: "Jupiter" }, { name: "Pushya", ruler: "Saturn" }, { name: "Ashlesha", ruler: "Mercury" },
  { name: "Magha", ruler: "Ketu" }, { name: "Purva Phalguni", ruler: "Venus" }, { name: "Uttara Phalguni", ruler: "Sun" },
  { name: "Hasta", ruler: "Moon" }, { name: "Chitra", ruler: "Mars" }, { name: "Swati", ruler: "Rahu" },
  { name: "Vishakha", ruler: "Jupiter" }, { name: "Anuradha", ruler: "Saturn" }, { name: "Jyeshtha", ruler: "Mercury" },
  { name: "Mula", ruler: "Ketu" }, { name: "Purva Ashadha", ruler: "Venus" }, { name: "Uttara Ashadha", ruler: "Sun" },
  { name: "Shravana", ruler: "Moon" }, { name: "Dhanishta", ruler: "Mars" }, { name: "Shatabhisha", ruler: "Rahu" },
  { name: "Purva Bhadrapada", ruler: "Jupiter" }, { name: "Uttara Bhadrapada", ruler: "Saturn" }, { name: "Revati", ruler: "Mercury" }
];

export default function PlanetaryPositions() {
  const { selectedCity, language } = usePanchang();
  
  // States
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState(new Date().toTimeString().split(' ')[0].substring(0, 5));
  const [sidereal, setSidereal] = useState(true);
  const [chartStyle, setChartStyle] = useState('north'); // 'north' or 'south'
  const [calculatedData, setCalculatedData] = useState(null);

  // Trigger calculation when inputs or location changes
  useEffect(() => {
    calculatePositions();
  }, [date, time, selectedCity, sidereal]);

  const calculatePositions = () => {
    try {
      const lat = selectedCity?.lat ?? 28.6139;
      const lng = selectedCity?.lng ?? 77.2090;
      const tzOffset = 5.5; // Indian Standard Time default

      const [year, month, day] = date.split('-').map(Number);
      const [hours, minutes] = time.split(':').map(Number);

      const localTime = new Date(year, month - 1, day, hours, minutes);
      const utcTime = new Date(localTime.getTime() - tzOffset * 60 * 60 * 1000);

      const jd = getJulianDate(utcTime);
      const t = getCenturies(jd);
      const ayanamsha = getAyanamsha(jd);

      // Obliquity & Sidereal Time
      const eps = getObliquity(t);
      const epsRad = d2r(eps);
      const jd0 = Math.floor(jd - 0.5) + 0.5;
      const t0 = (jd0 - 2451545.0) / 36525.0;
      let gst = 280.46061837 + 360.98564736629 * (jd - 2451545.0) + 389.84413 * t0 * t0;
      gst = gst % 360;
      const lst = normalize360(gst + lng);
      const lstRad = d2r(lst);

      // Lagna calculation
      const latRad = d2r(lat);
      const ascRad = Math.atan2(
        Math.cos(lstRad),
        - (Math.sin(lstRad) * Math.cos(epsRad) + Math.tan(latRad) * Math.sin(epsRad))
      );
      let ascSayana = r2d(ascRad);
      if (ascSayana < 0) ascSayana += 360;

      // Final calculations (Tropical vs Sidereal)
      const correction = sidereal ? ayanamsha : 0;
      const lagnaLon = normalize360(ascSayana - correction);
      
      const rawPlanets = getPlanetaryPositions(utcTime, jd);
      const sun = rawPlanets.find(p => p.nameEn === "Sun");

      // Calculate details for each planet
      const planetsList = rawPlanets.map(p => {
        // Adjust for sidereal or tropical
        let lon = p.longitude; // standard raw from astroEngine is Nirayana (sidereal)
        if (!sidereal) {
          // If tropical, add Ayanamsha back
          lon = normalize360(lon + ayanamsha);
        }

        const signIdx = Math.floor(lon / 30) % 12;
        const degInSign = lon % 30;
        const nakIdx = Math.floor(lon / (360 / 27)) % 27;
        const pada = Math.floor((lon % (360 / 27)) / (360 / 108)) + 1;

        // Retrograde speed calculation (difference over 1 hour)
        const jdDiff = 1 / 24;
        const rawPlanetsNext = getPlanetaryPositions(new Date(utcTime.getTime() + 60 * 60 * 1000), jd + jdDiff);
        const pNext = rawPlanetsNext.find(pn => pn.nameEn === p.nameEn);
        let nextLon = pNext ? pNext.longitude : lon;
        if (!sidereal) {
          const ayNext = getAyanamsha(jd + jdDiff);
          nextLon = normalize360(nextLon + ayNext);
        }
        let speed = (nextLon - lon) * 24; // Daily speed
        if (speed > 180) speed -= 360;
        if (speed < -180) speed += 360;

        const isRetro = p.nameEn === "Rahu" || p.nameEn === "Ketu" ? true : speed < 0;

        // Combustion (Sun distance)
        let isCombust = false;
        if (p.nameEn !== "Sun" && p.nameEn !== "Rahu" && p.nameEn !== "Ketu") {
          let sunLonVal = sun.longitude;
          if (!sidereal) sunLonVal = normalize360(sunLonVal + ayanamsha);
          let diff = Math.abs(lon - sunLonVal);
          if (diff > 180) diff = 360 - diff;
          const limit = {
            "Moon": 12, "Mars": 17, "Mercury": 14, "Jupiter": 11, "Venus": 10, "Saturn": 15
          }[p.nameEn] || 15;
          isCombust = diff < limit;
        }

        // Dignity (Exaltation/Debilitation/Own)
        let dignity = "Neutral";
        const dignityTable = {
          "Sun": { exalt: 0, debilit: 6, own: [4] },
          "Moon": { exalt: 1, debilit: 7, own: [3] },
          "Mars": { exalt: 9, debilit: 3, own: [0, 7] },
          "Mercury": { exalt: 5, debilit: 11, own: [2, 5] },
          "Jupiter": { exalt: 3, debilit: 9, own: [8, 11] },
          "Venus": { exalt: 11, debilit: 5, own: [1, 6] },
          "Saturn": { exalt: 6, debilit: 0, own: [9, 10] }
        };
        const rule = dignityTable[p.nameEn];
        if (rule) {
          if (signIdx === rule.exalt) dignity = "Exalted";
          else if (signIdx === rule.debilit) dignity = "Debilitated";
          else if (rule.own.includes(signIdx)) dignity = "Own Sign";
        }

        return {
          ...p,
          longitude: lon,
          signIdx,
          signName: RASHIS[signIdx].name,
          signNameHi: RASHIS[signIdx].nameHi,
          degree: degInSign,
          nakshatraName: NAKSHATRAS[nakIdx].name,
          pada,
          speed,
          retrograde: isRetro,
          combust: isCombust,
          dignity
        };
      });

      // Add Lagna details
      const lagnaSignIdx = Math.floor(lagnaLon / 30) % 12;
      const lagnaDeg = lagnaLon % 30;
      const lagnaNakIdx = Math.floor(lagnaLon / (360 / 27)) % 27;
      const lagnaPada = Math.floor((lagnaLon % (360 / 27)) / (360 / 108)) + 1;

      const lagnaDetails = {
        name: "Lagna",
        nameEn: "Lagna",
        longitude: lagnaLon,
        signIdx: lagnaSignIdx,
        signName: RASHIS[lagnaSignIdx].name,
        signNameHi: RASHIS[lagnaSignIdx].nameHi,
        degree: lagnaDeg,
        nakshatraName: NAKSHATRAS[lagnaNakIdx].name,
        pada: lagnaPada,
        speed: 360, // approximate 360 degrees per day
        retrograde: false,
        combust: false,
        dignity: "Neutral"
      };

      // Aspect calculations (Mutual aspects)
      const aspectList = [];
      const activeBodies = [...planetsList, lagnaDetails];
      for (let i = 0; i < activeBodies.length; i++) {
        for (let j = i + 1; j < activeBodies.length; j++) {
          const b1 = activeBodies[i];
          const b2 = activeBodies[j];
          let diff = Math.abs(b1.longitude - b2.longitude);
          if (diff > 180) diff = 360 - diff;
          
          let aspectType = null;
          if (diff < 6) aspectType = language === 'hi' ? 'युति (Conjunction)' : 'Conjunction (0°)';
          else if (Math.abs(diff - 60) < 6) aspectType = language === 'hi' ? 'षष्टक (Sextile)' : 'Sextile (60°)';
          else if (Math.abs(diff - 90) < 6) aspectType = language === 'hi' ? 'केन्द्र (Square)' : 'Square (90°)';
          else if (Math.abs(diff - 120) < 6) aspectType = language === 'hi' ? 'त्रिकोण (Trine)' : 'Trine (120°)';
          else if (Math.abs(diff - 180) < 6) aspectType = language === 'hi' ? 'दृष्टि / समसप्तक (Opposition)' : 'Opposition (180°)';

          if (aspectType) {
            aspectList.push({
              body1: b1,
              body2: b2,
              separation: diff,
              type: aspectType
            });
          }
        }
      }

      // Houses distribution starting from Lagna for Kundali
      const houses = Array.from({ length: 12 }, () => []);
      planetsList.forEach(p => {
        const houseIdx = (p.signIdx - lagnaSignIdx + 12) % 12;
        houses[houseIdx].push(p.nameEn.substring(0, 2));
      });

      setCalculatedData({
        lagna: lagnaDetails,
        planets: planetsList,
        aspects: aspectList,
        chart: { houses, firstSign: lagnaSignIdx }
      });
    } catch (e) {
      console.error("Calculation Error:", e);
    }
  };

  // Helper formatting functions
  const formatDegrees = (deg) => {
    const d = Math.floor(deg);
    const m = Math.floor((deg - d) * 60);
    return `${d}° ${m}'`;
  };

  // Chart Rendering Helpers
  const renderNorthIndianChart = (chart) => {
    if (!chart) return null;
    const { houses, firstSign } = chart;
    return (
      <svg viewBox="0 0 200 200" className="w-full h-full stroke-amber-900 dark:stroke-orange-500" fill="none">
        <rect x="0" y="0" width="200" height="200" strokeWidth="2" />
        <line x1="0" y1="0" x2="200" y2="200" strokeWidth="1.5" />
        <line x1="0" y1="200" x2="200" y2="0" strokeWidth="1.5" />
        <polygon points="100,0 200,100 100,200 0,100" strokeWidth="1.5" />
        
        {/* House Sign Index Labels */}
        <text x="100" y="76" textAnchor="middle" className="fill-amber-900 dark:fill-orange-400 text-[9px] font-bold">{(firstSign + 1)}</text>
        <text x="100" y="60" textAnchor="middle" className="fill-saffron-900 dark:fill-gold text-[7px] font-bold">{houses[0].join(' ')}</text>
        
        <text x="65" y="45" textAnchor="middle" className="fill-amber-900 dark:fill-orange-400 text-[9px] font-bold">{((firstSign + 1) % 12) + 1}</text>
        <text x="50" y="35" textAnchor="middle" className="fill-saffron-900 dark:fill-gold text-[7px] font-bold">{houses[1].join(' ')}</text>
        
        <text x="45" y="65" textAnchor="middle" className="fill-amber-900 dark:fill-orange-400 text-[9px] font-bold">{((firstSign + 2) % 12) + 1}</text>
        <text x="35" y="52" textAnchor="middle" className="fill-saffron-900 dark:fill-gold text-[7px] font-bold">{houses[2].join(' ')}</text>
        
        <text x="75" y="100" textAnchor="middle" className="fill-amber-900 dark:fill-orange-400 text-[9px] font-bold">{((firstSign + 3) % 12) + 1}</text>
        <text x="60" y="100" textAnchor="middle" className="fill-saffron-900 dark:fill-gold text-[7px] font-bold">{houses[3].join(' ')}</text>
        
        <text x="45" y="135" textAnchor="middle" className="fill-amber-900 dark:fill-orange-400 text-[9px] font-bold">{((firstSign + 4) % 12) + 1}</text>
        <text x="35" y="148" textAnchor="middle" className="fill-saffron-900 dark:fill-gold text-[7px] font-bold">{houses[4].join(' ')}</text>
        
        <text x="65" y="155" textAnchor="middle" className="fill-amber-900 dark:fill-orange-400 text-[9px] font-bold">{((firstSign + 5) % 12) + 1}</text>
        <text x="50" y="165" textAnchor="middle" className="fill-saffron-900 dark:fill-gold text-[7px] font-bold">{houses[5].join(' ')}</text>
        
        <text x="100" y="125" textAnchor="middle" className="fill-amber-900 dark:fill-orange-400 text-[9px] font-bold">{((firstSign + 6) % 12) + 1}</text>
        <text x="100" y="140" textAnchor="middle" className="fill-saffron-900 dark:fill-gold text-[7px] font-bold">{houses[6].join(' ')}</text>
        
        <text x="135" y="155" textAnchor="middle" className="fill-amber-900 dark:fill-orange-400 text-[9px] font-bold">{((firstSign + 7) % 12) + 1}</text>
        <text x="150" y="165" textAnchor="middle" className="fill-saffron-900 dark:fill-gold text-[7px] font-bold">{houses[7].join(' ')}</text>
        
        <text x="155" y="135" textAnchor="middle" className="fill-amber-900 dark:fill-orange-400 text-[9px] font-bold">{((firstSign + 8) % 12) + 1}</text>
        <text x="165" y="148" textAnchor="middle" className="fill-saffron-900 dark:fill-gold text-[7px] font-bold">{houses[8].join(' ')}</text>
        
        <text x="125" y="100" textAnchor="middle" className="fill-amber-900 dark:fill-orange-400 text-[9px] font-bold">{((firstSign + 9) % 12) + 1}</text>
        <text x="140" y="100" textAnchor="middle" className="fill-saffron-900 dark:fill-gold text-[7px] font-bold">{houses[9].join(' ')}</text>
        
        <text x="155" y="65" textAnchor="middle" className="fill-amber-900 dark:fill-orange-400 text-[9px] font-bold">{((firstSign + 10) % 12) + 1}</text>
        <text x="165" y="52" textAnchor="middle" className="fill-saffron-900 dark:fill-gold text-[7px] font-bold">{houses[10].join(' ')}</text>
        
        <text x="135" y="45" textAnchor="middle" className="fill-amber-900 dark:fill-orange-400 text-[9px] font-bold">{((firstSign + 11) % 12) + 1}</text>
        <text x="150" y="35" textAnchor="middle" className="fill-saffron-900 dark:fill-gold text-[7px] font-bold">{houses[11].join(' ')}</text>
      </svg>
    );
  };

  const renderSouthIndianChart = (chart) => {
    if (!chart) return null;
    const { houses, firstSign } = chart;
    const gridPositions = [
      { sign: 0, x: 1, y: 0, label: 'Mesha' },
      { sign: 1, x: 2, y: 0, label: 'Vrishabha' },
      { sign: 2, x: 3, y: 0, label: 'Mithuna' },
      { sign: 3, x: 3, y: 1, label: 'Karka' },
      { sign: 4, x: 3, y: 2, label: 'Simha' },
      { sign: 5, x: 3, y: 3, label: 'Kanya' },
      { sign: 6, x: 2, y: 3, label: 'Tula' },
      { sign: 7, x: 1, y: 3, label: 'Vrishchika' },
      { sign: 8, x: 0, y: 3, label: 'Dhanu' },
      { sign: 9, x: 0, y: 2, label: 'Makara' },
      { sign: 10, x: 0, y: 1, label: 'Kumbha' },
      { sign: 11, x: 0, y: 0, label: 'Meena' }
    ];

    return (
      <svg viewBox="0 0 400 400" className="w-full h-full stroke-amber-900 dark:stroke-orange-500" fill="none">
        <rect x="0" y="0" width="400" height="400" strokeWidth="2" />
        <line x1="100" y1="0" x2="100" y2="400" strokeWidth="1.5" />
        <line x1="200" y1="0" x2="200" y2="400" strokeWidth="1.5" />
        <line x1="300" y1="0" x2="300" y2="400" strokeWidth="1.5" />
        
        <line x1="0" y1="100" x2="400" y2="100" strokeWidth="1.5" />
        <line x1="0" y1="200" x2="400" y2="200" strokeWidth="1.5" />
        <line x1="0" y1="300" x2="400" y2="300" strokeWidth="1.5" />

        <text x="200" y="195" textAnchor="middle" className="fill-amber-900 dark:fill-orange-400 text-xs font-bold font-serif">
          {language === 'hi' ? 'दक्षिण भारतीय चक्र' : 'South Indian Style'}
        </text>
        <text x="200" y="215" textAnchor="middle" className="fill-text-secondary/60 text-[10px]">
          Clockwise Sign Grid
        </text>

        {gridPositions.map(pos => {
          const isLagna = pos.sign === firstSign;
          const px = pos.x * 100 + 50;
          const py = pos.y * 100 + 50;
          return (
            <g key={pos.sign}>
              {isLagna && (
                <line 
                  x1={pos.x * 100} 
                  y1={pos.y * 100} 
                  x2={(pos.x + 1) * 100} 
                  y2={(pos.y + 1) * 100} 
                  className="stroke-saffron-900" 
                  strokeWidth="1"
                  strokeDasharray="4"
                />
              )}
              <text x={pos.x * 100 + 8} y={pos.y * 100 + 16} className="fill-amber-900 dark:fill-orange-400 text-[8px] font-bold">
                {pos.label}
              </text>
              {isLagna && (
                <text x={pos.x * 100 + 8} y={pos.y * 100 + 28} className="fill-saffron-900 dark:fill-gold text-[8px] font-black uppercase">
                  [ASC]
                </text>
              )}
              <text x={px} y={py + 10} textAnchor="middle" className="fill-saffron-900 dark:fill-gold text-[11px] font-bold tracking-wider">
                {houses[pos.sign] ? houses[pos.sign].join(' ') : ''}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  const getDignityBadge = (dignity) => {
    if (dignity === 'Exalted') {
      return (
        <span className="px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-700 font-bold border border-yellow-500/30 text-[10px]">
          {language === 'hi' ? 'उच्च' : 'Exalted'}
        </span>
      );
    }
    if (dignity === 'Debilitated') {
      return (
        <span className="px-2 py-0.5 rounded-full bg-gray-500/20 text-gray-600 font-bold border border-gray-500/30 text-[10px]">
          {language === 'hi' ? 'नीच' : 'Debilitated'}
        </span>
      );
    }
    if (dignity === 'Own Sign') {
      return (
        <span className="px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-700 font-bold border border-teal-500/30 text-[10px]">
          {language === 'hi' ? 'स्वराशि' : 'Own Sign'}
        </span>
      );
    }
    return <span className="text-text-secondary/60 text-[10px] font-bold">{language === 'hi' ? 'सम' : 'Neutral'}</span>;
  };

  const getStatusBadge = (p) => {
    if (p.nameEn === 'Lagna') return null;
    const statusBadges = [];
    
    if (p.retrograde) {
      statusBadges.push(
        <span key="r" className="px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-700 font-bold border border-orange-500/30 text-[9px] uppercase">
          {language === 'hi' ? 'वक्री' : 'Vakri'}
        </span>
      );
    } else {
      statusBadges.push(
        <span key="m" className="px-2 py-0.5 rounded-full bg-green-500/20 text-green-700 font-bold border border-green-500/30 text-[9px] uppercase">
          {language === 'hi' ? 'मार्गी' : 'Margi'}
        </span>
      );
    }
    
    if (p.combust) {
      statusBadges.push(
        <span key="c" className="px-2 py-0.5 rounded-full bg-red-600/25 text-red-700 font-bold border border-red-600/40 text-[9px] uppercase">
          {language === 'hi' ? 'अस्त' : 'Asta'}
        </span>
      );
    } else if (p.nameEn !== 'Sun' && p.nameEn !== 'Rahu' && p.nameEn !== 'Ketu') {
      statusBadges.push(
        <span key="u" className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-700 font-bold border border-blue-500/30 text-[9px] uppercase">
          {language === 'hi' ? 'उदय' : 'Uday'}
        </span>
      );
    }

    return (
      <div className="flex flex-wrap gap-1 justify-center">
        {statusBadges}
      </div>
    );
  };

  const allEntries = calculatedData 
    ? [calculatedData.lagna, ...calculatedData.planets]
    : [];

  return (
    <PlanetsLayout
      title={language === 'hi' ? 'ग्रहों की स्थिति' : 'Planetary Positions'}
      titleHindi="ग्रह स्पष्ट गणना"
      subtitle={language === 'hi' ? 'समस्त ९ ग्रहों तथा लग्न भाव की खगोलीय स्थिति' : 'Sidereal and Tropical placement of 9 planets + Lagna'}
      description={
        language === 'hi'
          ? 'दिए गए समय और स्थान के लिए सुक्ष्म गणना। इसमें प्रत्येक ग्रह की राशि, अंश, नक्षत्र, पद, गति एवं अस्त/वक्री अवस्था दी गई है।'
          : 'Detailed calculations for the selected date, time, and coordinates. Includes planet-specific longitudes, Speed variations, Nakshatra subdivisions, combustion offsets, and exaltation flags.'
      }
      sidereal={sidereal}
      setSidereal={setSidereal}
    >
      <div className="space-y-8">
        
        {/* Sub-selectors (Date, Time, Chart style) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-card-bg border border-border-color p-5 rounded-2xl shadow-sm">
          <div className="flex flex-col space-y-1">
            <label className="text-xs font-bold text-text-secondary">{language === 'hi' ? 'दिनांक' : 'Date'}</label>
            <input 
              type="date" 
              value={date} 
              onChange={(e) => setDate(e.target.value)}
              className="bg-bg-secondary border border-border-color rounded-xl px-3 py-2 text-xs text-text-primary focus:outline-none"
            />
          </div>
          <div className="flex flex-col space-y-1">
            <label className="text-xs font-bold text-text-secondary">{language === 'hi' ? 'समय' : 'Time'}</label>
            <input 
              type="time" 
              value={time} 
              onChange={(e) => setTime(e.target.value)}
              className="bg-bg-secondary border border-border-color rounded-xl px-3 py-2 text-xs text-text-primary focus:outline-none"
            />
          </div>
          <div className="flex flex-col space-y-1">
            <label className="text-xs font-bold text-text-secondary">{language === 'hi' ? 'कुण्डली चक्र शैली' : 'Chart Style'}</label>
            <div className="flex items-center space-x-2 h-full">
              <button 
                onClick={() => setChartStyle('north')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                  chartStyle === 'north'
                    ? 'bg-gradient-to-r from-saffron-900 to-amber-700 text-gold border-saffron-900 shadow-sm'
                    : 'bg-bg-secondary border-border-color text-text-secondary hover:text-text-primary'
                }`}
              >
                {language === 'hi' ? 'उत्तर भारतीय' : 'North Indian'}
              </button>
              <button 
                onClick={() => setChartStyle('south')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                  chartStyle === 'south'
                    ? 'bg-gradient-to-r from-saffron-900 to-amber-700 text-gold border-saffron-900 shadow-sm'
                    : 'bg-bg-secondary border-border-color text-text-secondary hover:text-text-primary'
                }`}
              >
                {language === 'hi' ? 'दक्षिण भारतीय' : 'South Indian'}
              </button>
            </div>
          </div>
        </div>

        {/* Output Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Chart Display */}
          <div className="lg:col-span-1 bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm flex flex-col items-center space-y-4">
            <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 w-full font-serif flex items-center gap-1.5 justify-center">
              <Sparkles className="w-4 h-4 text-saffron-900" />
              {language === 'hi' ? 'वर्तमान आकाश कुण्डली' : 'Current Sky Kundali'}
            </h3>
            
            <div className="w-full max-w-[280px] aspect-square relative bg-[#FFFDF9] border border-amber-900/30 rounded-xl p-1 shadow-inner flex items-center justify-center">
              {calculatedData && chartStyle === 'north' && renderNorthIndianChart(calculatedData.chart)}
              {calculatedData && chartStyle === 'south' && renderSouthIndianChart(calculatedData.chart)}
            </div>

            <p className="text-[10px] text-text-secondary/60 text-center leading-relaxed">
              {language === 'hi' 
                ? 'यह कुण्डली वर्तमान ग्रहों की राशि स्थिति को दर्शाती है। यह जन्म-समय की कुण्डली नहीं है।'
                : 'This chart renders current planetary coordinates in real-time. It represents the astronomical state of the sky.'}
            </p>
          </div>

          {/* Table Display */}
          <div className="lg:col-span-2 bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-saffron-900" />
              {language === 'hi' ? 'ग्रह स्पष्ट स्थिति' : 'Planetary Positions & Details'}
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-saffron-900 text-white font-bold uppercase tracking-wider text-[10px] border-b border-border-color/40">
                    <th className="py-3 px-3 rounded-l-xl">{language === 'hi' ? 'ग्रह' : 'Planet'}</th>
                    <th className="py-3 px-3">{language === 'hi' ? 'राशि' : 'Rashi'}</th>
                    <th className="py-3 px-3">{language === 'hi' ? 'अंश' : 'Degrees'}</th>
                    <th className="py-3 px-3">{language === 'hi' ? 'नक्षत्र' : 'Nakshatra'}</th>
                    <th className="py-3 px-3 text-center">{language === 'hi' ? 'पद' : 'Pada'}</th>
                    <th className="py-3 px-3 text-right">{language === 'hi' ? 'दैनिक गति' : 'Speed/Day'}</th>
                    <th className="py-3 px-3 text-center rounded-r-xl">{language === 'hi' ? 'अवस्था' : 'Status'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-color/20 text-text-primary">
                  {allEntries.map((p, idx) => {
                    const attr = planetAttributes.planets.find(pa => pa.id === p.nameEn.toLowerCase()) || {};
                    return (
                      <tr key={idx} className="hover:bg-bg-secondary transition-all odd:bg-amber-50/10 even:bg-white">
                        <td className="py-3 px-3 font-bold text-saffron-900 flex items-center space-x-1.5">
                          <PlanetBadge planet={p.nameEn} size="sm" />
                        </td>
                        <td className="py-3 px-3 font-medium">
                          {language === 'hi' ? p.signNameHi : p.signName}
                        </td>
                        <td className="py-3 px-3 font-mono text-[10px]">
                          {formatDegrees(p.degree)}
                        </td>
                        <td className="py-3 px-3">
                          {p.nakshatraName}
                        </td>
                        <td className="py-3 px-3 font-bold font-mono text-center">
                          {p.pada}
                        </td>
                        <td className="py-3 px-3 text-right font-mono text-[10px] font-bold text-text-secondary">
                          {p.speed.toFixed(4)}°
                        </td>
                        <td className="py-3 px-3">
                          <div className="flex flex-col gap-1 items-center">
                            {getStatusBadge(p)}
                            {p.nameEn !== 'Lagna' && getDignityBadge(p.dignity)}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Aspects Section */}
        {calculatedData && calculatedData.aspects.length > 0 && (
          <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-saffron-900" />
              {language === 'hi' ? 'ग्रहों के पारस्परिक दृष्टि संबंध' : 'Mutual Planetary Aspects'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {calculatedData.aspects.map((asp, idx) => (
                <div key={idx} className="bg-bg-secondary/40 border border-border-color/30 rounded-2xl p-4 flex flex-col justify-between space-y-2 hover:shadow-md transition-all">
                  <div className="flex justify-between items-center">
                    <PlanetBadge planet={asp.body1.nameEn} size="sm" />
                    <span className="text-xs font-bold text-text-secondary">↔</span>
                    <PlanetBadge planet={asp.body2.nameEn} size="sm" />
                  </div>
                  <div className="flex justify-between items-center pt-1 border-t border-border-color/10 text-xs">
                    <span className="font-semibold text-text-secondary">{asp.type}</span>
                    <span className="font-mono text-[10px] bg-bg-secondary px-2 py-0.5 rounded-lg border border-border-color/50">
                      {asp.separation.toFixed(2)}°
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </PlanetsLayout>
  );
}
