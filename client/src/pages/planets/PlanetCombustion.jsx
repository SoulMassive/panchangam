import React, { useState, useMemo } from 'react';
import { usePanchang } from '../../context/PanchangContext';
import {
  getPlanetaryPositions,
  getJulianDate,
  getAyanamsha,
  normalize360
} from '../../utils/calculations/astroEngine';
import PlanetsLayout from '../../components/planets/PlanetsLayout';
import PlanetBadge from '../../components/planets/PlanetBadge';
import combustionOrbs from '../../data/planets/combustion_orbs.json';
import { Flame, Sun, ShieldAlert } from 'lucide-react';

const COMBUSTIBLE = ["Moon","Mars","Mercury","Jupiter","Venus","Saturn"];

function checkCombustion(date, sidereal) {
  const jd = getJulianDate(date);
  const aya = getAyanamsha(jd);
  const planets = getPlanetaryPositions(date, jd);
  const sun = planets.find(p => p.nameEn === "Sun");
  let sunLon = sun.longitude;
  if (!sidereal) sunLon = normalize360(sunLon + aya);

  return COMBUSTIBLE.map(pName => {
    const p = planets.find(pl => pl.nameEn === pName);
    if (!p) return null;
    let pLon = p.longitude;
    if (!sidereal) pLon = normalize360(pLon + aya);
    let diff = Math.abs(pLon - sunLon);
    if (diff > 180) diff = 360 - diff;
    const orb = p.retrograde ? (combustionOrbs[`${pName}Retrograde`] || combustionOrbs[pName]) : combustionOrbs[pName];
    const isCombust = diff < orb;
    const percentIn = Math.max(0, Math.min(100, ((orb - diff) / orb) * 100));
    return {
      nameEn: pName,
      separation: diff.toFixed(2),
      orb,
      isCombust,
      percentIn: percentIn.toFixed(0),
      retrograde: p.retrograde
    };
  }).filter(Boolean);
}

// Sample a date range to find Asta start/end transitions
function computeCombustionPeriods(year, sidereal) {
  const periods = {};
  COMBUSTIBLE.forEach(p => { periods[p] = []; });

  const start = new Date(`${year}-01-01T00:00:00Z`);
  const end = new Date(`${year}-12-31T00:00:00Z`);
  let current = new Date(start);

  const prevState = {};
  const periodStart = {};

  while (current <= end) {
    const jd = getJulianDate(current);
    const aya = getAyanamsha(jd);
    const planets = getPlanetaryPositions(current, jd);
    const sun = planets.find(p => p.nameEn === "Sun");
    let sunLon = sun.longitude;
    if (!sidereal) sunLon = normalize360(sunLon + aya);

    COMBUSTIBLE.forEach(pName => {
      const p = planets.find(pl => pl.nameEn === pName);
      if (!p) return;
      let pLon = p.longitude;
      if (!sidereal) pLon = normalize360(pLon + aya);
      let diff = Math.abs(pLon - sunLon);
      if (diff > 180) diff = 360 - diff;
      const orb = combustionOrbs[pName];
      const isCombust = diff < orb;

      if (isCombust && !prevState[pName]) {
        periodStart[pName] = current.toISOString().split('T')[0];
      } else if (!isCombust && prevState[pName] && periodStart[pName]) {
        periods[pName].push({ start: periodStart[pName], end: current.toISOString().split('T')[0] });
        periodStart[pName] = null;
      }
      prevState[pName] = isCombust;
    });

    current = new Date(current.getTime() + 24 * 60 * 60 * 1000);
  }

  // Close any open periods
  COMBUSTIBLE.forEach(pName => {
    if (prevState[pName] && periodStart[pName]) {
      periods[pName].push({ start: periodStart[pName], end: `${year}-12-31` });
    }
  });

  return periods;
}

export default function PlanetCombustion() {
  const { language } = usePanchang();
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [sidereal, setSidereal] = useState(true);
  const [periods, setPeriods] = useState(null);
  const [loading, setLoading] = useState(false);

  // Current combustion snapshot
  const today = new Date();
  const currentStatus = useMemo(() => checkCombustion(today, sidereal), [sidereal]);

  const compute = () => {
    setLoading(true);
    setTimeout(() => {
      const data = computeCombustionPeriods(selectedYear, sidereal);
      setPeriods(data);
      setLoading(false);
    }, 100);
  };

  const formatDate = (dateStr) =>
    new Date(dateStr + 'T00:00:00Z').toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });

  const statusColor = (pct) => {
    if (pct > 80) return 'bg-red-600/25 text-red-700 border-red-600/30';
    if (pct > 50) return 'bg-orange-500/20 text-orange-700 border-orange-500/30';
    return 'bg-bg-secondary text-text-secondary border-border-color';
  };

  return (
    <PlanetsLayout
      title={language === 'hi' ? 'ग्रह अस्त एवं उदय' : 'Planet Combustion (Asta & Uday)'}
      titleHindi="ग्रह अस्त गणना"
      subtitle={language === 'hi' ? 'सूर्य के निकट ग्रहों की अस्त अवस्था' : 'Parashari combustion orbs — when planets are swallowed by sunlight'}
      description={
        language === 'hi'
          ? 'जब कोई ग्रह सूर्य के निश्चित कोणीय दूरी (दहन कक्ष) के अंदर आ जाता है तो उसे अस्त कहते हैं। अस्त ग्रह अपना फल देने में अक्षम हो जाता है।'
          : 'A planet is combusted (Asta) when it comes within Parashari orbs of the Sun. Combust planets lose their auspicious significations and cannot fully manifest their karakatwas.'
      }
      selectedYear={selectedYear}
      setSelectedYear={setSelectedYear}
      sidereal={sidereal}
      setSidereal={setSidereal}
    >
      <div className="space-y-8">

        {/* TODAY'S SNAPSHOT */}
        <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-saffron-900" />
            {language === 'hi' ? 'आज की अस्त स्थिति' : "Today's Combustion Status"}
            <span className="ml-auto text-[10px] font-bold text-text-secondary/60">
              {today.toLocaleDateString()}
            </span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {currentStatus.map(p => (
              <div
                key={p.nameEn}
                className={`rounded-2xl border p-3 text-center space-y-2 transition-all ${
                  p.isCombust
                    ? 'border-red-500/50 bg-red-500/10 shadow-sm'
                    : 'border-border-color bg-card-bg'
                }`}
              >
                <PlanetBadge planet={p.nameEn} size="sm" />
                <div className="space-y-1">
                  <div className="text-[10px] text-text-secondary font-semibold">
                    {language === 'hi' ? 'सूर्य से दूरी' : 'Sun Distance'}
                  </div>
                  <div className="font-mono font-black text-xs text-text-primary">
                    {p.separation}°
                  </div>
                  <div className="text-[9px] text-text-secondary/60">
                    {language === 'hi' ? 'कक्ष सीमा' : 'Orb Limit'}: {p.orb}°
                  </div>
                </div>
                {p.isCombust ? (
                  <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase bg-red-600/25 text-red-700 border border-red-600/30 px-2 py-0.5 rounded-full">
                    <ShieldAlert className="w-2.5 h-2.5" />
                    {language === 'hi' ? 'अस्त' : 'Combust'}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase bg-green-500/20 text-green-700 border border-green-500/30 px-2 py-0.5 rounded-full">
                    {language === 'hi' ? 'उदय' : 'Visible'}
                  </span>
                )}
                {/* Combustion proximity bar */}
                <div className="w-full h-1.5 bg-border-color/30 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all bg-gradient-to-r from-green-500 via-orange-500 to-red-600"
                    style={{ width: `${p.percentIn}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ANNUAL COMBUSTION CALENDAR */}
        <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-saffron-900 font-serif flex items-center gap-1.5">
              <Sun className="w-4 h-4 text-saffron-900" />
              {language === 'hi' ? 'वार्षिक अस्त कालखंड' : `Annual Combustion Periods — ${selectedYear}`}
            </h3>
            <button
              onClick={compute}
              disabled={loading}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-saffron-900 to-amber-700 text-gold text-xs font-black shadow-sm hover:shadow-md transition-all disabled:opacity-50"
            >
              {loading ? '...' : (language === 'hi' ? 'गणना करें' : 'Compute')}
            </button>
          </div>

          {periods ? (
            <div className="space-y-4">
              {COMBUSTIBLE.map(pName => (
                <div key={pName} className="border border-border-color/30 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-3">
                    <PlanetBadge planet={pName} size="md" />
                    <span className="text-[10px] text-text-secondary/60 font-semibold ml-auto">
                      {periods[pName].length} {language === 'hi' ? 'कालखंड' : 'period(s)'}
                    </span>
                  </div>
                  {periods[pName].length > 0 ? (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {periods[pName].map((per, idx) => (
                        <span key={idx} className="flex items-center gap-1.5 bg-red-500/10 text-red-700 border border-red-500/30 rounded-xl px-3 py-1.5 text-[10px] font-bold">
                          <ShieldAlert className="w-3 h-3" />
                          {formatDate(per.start)} → {formatDate(per.end)}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[10px] text-text-secondary/50 italic pl-1">
                      {language === 'hi' ? 'इस वर्ष कोई अस्त काल नहीं।' : 'No combustion in this year.'}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-center text-text-secondary/60 py-8">
              {language === 'hi' ? '"गणना करें" दबाएं' : 'Press "Compute" to load annual Asta periods.'}
            </p>
          )}
        </div>

        {/* Orb Reference Table */}
        <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-saffron-900 font-serif">
            {language === 'hi' ? 'पाराशरी दहन कक्ष सारिणी' : 'Parashari Combustion Orbs Reference'}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-text-secondary bg-bg-secondary">
                  <th className="py-2 px-4 text-left rounded-l-xl">{language === 'hi' ? 'ग्रह' : 'Planet'}</th>
                  <th className="py-2 px-4 text-center">{language === 'hi' ? 'सामान्य कक्ष' : 'Normal Orb'}</th>
                  <th className="py-2 px-4 text-center rounded-r-xl">{language === 'hi' ? 'वक्री अवस्था' : 'Retrograde Orb'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-color/20">
                {COMBUSTIBLE.map(p => (
                  <tr key={p} className="hover:bg-bg-secondary transition-all">
                    <td className="py-3 px-4"><PlanetBadge planet={p} size="sm" /></td>
                    <td className="py-3 px-4 text-center font-mono font-bold text-text-primary">{combustionOrbs[p]}°</td>
                    <td className="py-3 px-4 text-center font-mono font-bold text-text-secondary">
                      {combustionOrbs[`${p}Retrograde`] ? `${combustionOrbs[`${p}Retrograde`]}°` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </PlanetsLayout>
  );
}
