import React, { useState } from 'react';
import { usePanchang } from '../../context/PanchangContext';
import {
  getPlanetaryPositions,
  getJulianDate,
  getAyanamsha,
  normalize360
} from '../../utils/calculations/astroEngine';
import PlanetsLayout from '../../components/planets/PlanetsLayout';
import PlanetBadge from '../../components/planets/PlanetBadge';
import { Orbit, AlignLeft, RotateCcw } from 'lucide-react';

const RETROGRADE_PLANETS = ["Mars","Mercury","Jupiter","Venus","Saturn","Rahu","Ketu"];

function computeRetrogradePeriods(year, sidereal) {
  const periods = {};
  RETROGRADE_PLANETS.forEach(p => { periods[p] = []; });

  const start = new Date(`${year}-01-01T00:00:00Z`);
  const end = new Date(`${year}-12-31T23:59:59Z`);
  let current = new Date(start);

  const prevState = {};
  const periodStart = {};

  // Sample every 12 hours for finer granularity on fast planets like Mercury
  while (current <= end) {
    const jd = getJulianDate(current);
    const planets = getPlanetaryPositions(current, jd);

    RETROGRADE_PLANETS.forEach(pName => {
      const p = planets.find(pl => pl.nameEn === pName);
      if (!p) return;

      const isRetro = p.retrograde;
      if (isRetro && !prevState[pName]) {
        periodStart[pName] = current.toISOString().split('T')[0];
      } else if (!isRetro && prevState[pName] && periodStart[pName]) {
        periods[pName].push({ start: periodStart[pName], end: current.toISOString().split('T')[0] });
        periodStart[pName] = null;
      }
      prevState[pName] = isRetro;
    });

    // 12-hour steps
    current = new Date(current.getTime() + 12 * 60 * 60 * 1000);
  }

  RETROGRADE_PLANETS.forEach(pName => {
    if (prevState[pName] && periodStart[pName]) {
      periods[pName].push({ start: periodStart[pName], end: `${year}-12-31` });
    }
  });

  return periods;
}

// Compute current retrograde state
function getCurrentRetroState(sidereal) {
  const today = new Date();
  const jd = getJulianDate(today);
  const planets = getPlanetaryPositions(today, jd);

  return RETROGRADE_PLANETS.map(pName => {
    const p = planets.find(pl => pl.nameEn === pName);
    return p ? { nameEn: pName, retrograde: p.retrograde, longitude: p.longitude } : null;
  }).filter(Boolean);
}

export default function PlanetRetrograde() {
  const { language } = usePanchang();
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [sidereal, setSidereal] = useState(true);
  const [periods, setPeriods] = useState(null);
  const [loading, setLoading] = useState(false);

  const currentState = getCurrentRetroState(sidereal);

  const compute = () => {
    setLoading(true);
    setTimeout(() => {
      const data = computeRetrogradePeriods(selectedYear, sidereal);
      setPeriods(data);
      setLoading(false);
    }, 100);
  };

  const formatDate = (dateStr) =>
    new Date(dateStr + 'T00:00:00Z').toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });

  const durationDays = (start, end) => {
    const s = new Date(start + 'T00:00:00Z');
    const e = new Date(end + 'T00:00:00Z');
    return Math.round((e - s) / (1000 * 60 * 60 * 24));
  };

  return (
    <PlanetsLayout
      title={language === 'hi' ? 'ग्रह वक्री एवं मार्गी' : 'Planet Retrograde & Direct Motion'}
      titleHindi="वक्री ग्रह गणना"
      subtitle={language === 'hi' ? 'उल्टी गति में ग्रहों के काल खंड' : 'Accurate Retrograde and Direct station windows for all planets'}
      description={
        language === 'hi'
          ? 'जब कोई ग्रह पृथ्वी के सापेक्ष उल्टी दिशा में चलता प्रतीत होता है, उसे वक्री कहते हैं। ऐसे काल में उस ग्रह से संबंधित कार्यों में विघ्न और पुनर्विचार की स्थिति आती है।'
          : 'A planet appears retrograde when Earth overtakes it in orbital speed. During these periods, the planet\'s significations undergo delay, review, or reversal.'
      }
      selectedYear={selectedYear}
      setSelectedYear={setSelectedYear}
      sidereal={sidereal}
      setSidereal={setSidereal}
    >
      <div className="space-y-8">

        {/* Current Retrograde Dashboard */}
        <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif flex items-center gap-1.5">
            <RotateCcw className="w-4 h-4 text-saffron-900" />
            {language === 'hi' ? 'आज की वक्री/मार्गी स्थिति' : "Today's Retrograde Status"}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
            {currentState.map(p => (
              <div
                key={p.nameEn}
                className={`rounded-2xl border p-3 text-center space-y-2 ${
                  p.retrograde
                    ? 'border-orange-500/50 bg-orange-500/10 shadow-sm'
                    : 'border-green-500/30 bg-green-500/5'
                }`}
              >
                <PlanetBadge planet={p.nameEn} size="sm" />
                {p.retrograde ? (
                  <div className="space-y-1">
                    <span className="inline-flex items-center justify-center gap-1 text-[9px] font-black uppercase text-orange-700 border border-orange-500/30 bg-orange-500/20 px-2 py-0.5 rounded-full w-full">
                      <RotateCcw className="w-2.5 h-2.5" />
                      {language === 'hi' ? 'वक्री' : 'Vakri'}
                    </span>
                  </div>
                ) : (
                  <span className="inline-flex items-center justify-center gap-1 text-[9px] font-black uppercase text-green-700 border border-green-500/30 bg-green-500/20 px-2 py-0.5 rounded-full w-full">
                    {language === 'hi' ? 'मार्गी' : 'Direct'}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Annual retrograde periods */}
        <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h3 className="text-sm font-bold text-saffron-900 font-serif flex items-center gap-1.5">
              <Orbit className="w-4 h-4 text-saffron-900" />
              {language === 'hi' ? `${selectedYear} — वक्री कालखंड सूची` : `${selectedYear} Retrograde Windows`}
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
              {RETROGRADE_PLANETS.map(pName => {
                const pPeriods = periods[pName] || [];
                return (
                  <div key={pName} className="border border-border-color/30 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <PlanetBadge planet={pName} size="md" />
                      <span className="text-[10px] text-text-secondary font-semibold ml-auto">
                        {pPeriods.length} {language === 'hi' ? 'वक्री काल' : 'retrograde period(s)'}
                      </span>
                    </div>
                    {pPeriods.length > 0 ? (
                      <div className="space-y-2">
                        {pPeriods.map((per, idx) => {
                          const days = durationDays(per.start, per.end);
                          return (
                            <div key={idx} className="flex items-center gap-3 bg-orange-500/10 border border-orange-500/20 rounded-xl px-4 py-2.5 text-xs">
                              <RotateCcw className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                              <div className="flex flex-wrap items-center gap-2 flex-1">
                                <span className="font-bold text-text-primary">{formatDate(per.start)}</span>
                                <span className="text-text-secondary">→</span>
                                <span className="font-bold text-text-primary">{formatDate(per.end)}</span>
                                <span className="ml-auto text-[10px] bg-orange-600/20 text-orange-700 px-2 py-0.5 rounded-full font-black border border-orange-600/20">
                                  {days} {language === 'hi' ? 'दिन' : 'days'}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="text-[10px] text-text-secondary/50 italic pl-1">
                        {language === 'hi' ? 'इस वर्ष कोई वक्री काल नहीं।' : 'No retrograde period in this year.'}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8 text-sm text-text-secondary/60">
              {language === 'hi' ? '"गणना करें" दबाएं' : 'Press "Compute" to load retrograde periods.'}
            </div>
          )}
        </div>

        {/* Quick Info Card */}
        <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 dark:from-amber-950/30 dark:via-orange-950/20 dark:to-amber-900/30 border border-amber-200 dark:border-amber-800/40 rounded-3xl p-6 shadow-sm">
          <h3 className="text-sm font-bold text-saffron-900 mb-3 font-serif">
            {language === 'hi' ? 'वक्री ग्रह — महत्वपूर्ण तथ्य' : 'Retrograde Motion — Key Facts'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-text-secondary leading-relaxed">
            <div className="space-y-1">
              <p className="font-bold text-saffron-900">{language === 'hi' ? '• बुध (Mercury)' : '• Mercury'}</p>
              <p>{language === 'hi' ? 'वर्ष में लगभग ३ बार वक्री होता है, प्रत्येक बार लगभग ३ सप्ताह।' : 'Retrograde ~3 times/year, ~3 weeks each. Affects communication, contracts, and travel.'}</p>
            </div>
            <div className="space-y-1">
              <p className="font-bold text-saffron-900">{language === 'hi' ? '• शनि (Saturn)' : '• Saturn'}</p>
              <p>{language === 'hi' ? 'वर्ष में लगभग ४.५ माह वक्री रहता है। कर्म और अनुशासन की पुनःसमीक्षा।' : 'Retrograde ~4.5 months/year. Period of reviewing karma, discipline, and long-term plans.'}</p>
            </div>
            <div className="space-y-1">
              <p className="font-bold text-saffron-900">{language === 'hi' ? '• राहु-केतु (Rahu-Ketu)' : '• Rahu & Ketu'}</p>
              <p>{language === 'hi' ? 'सदैव वक्री गति में रहते हैं। लगभग १.५ वर्ष में एक राशि पार करते हैं।' : 'Always retrograde. Move backward ~1.5 years per sign, covering the zodiac in 18 years.'}</p>
            </div>
            <div className="space-y-1">
              <p className="font-bold text-saffron-900">{language === 'hi' ? '• मंगल (Mars)' : '• Mars'}</p>
              <p>{language === 'hi' ? 'लगभग हर २ वर्ष में एक बार वक्री होता है, प्रत्येक बार ५-७ सप्ताह।' : 'Retrograde once every ~2 years for 5-7 weeks. Affects drive, energy, and conflicts.'}</p>
            </div>
          </div>
        </div>

      </div>
    </PlanetsLayout>
  );
}
