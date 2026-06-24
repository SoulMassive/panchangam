import React, { useState } from 'react';
import { usePanchang } from '../../context/PanchangContext';
import {
  getPlanetaryPositions,
  getJulianDate,
  getZodiacSign,
  normalize360,
  getAyanamsha
} from '../../utils/calculations/astroEngine';
import PlanetsLayout from '../../components/planets/PlanetsLayout';
import PlanetBadge from '../../components/planets/PlanetBadge';
import { Zap, Calendar } from 'lucide-react';

const RASHIS = [
  "Mesha","Vrishabha","Mithuna","Karka","Simha","Kanya",
  "Tula","Vrishchika","Dhanu","Makara","Kumbha","Meena"
];
const RASHIS_HI = [
  "मेष","वृषभ","मिथुन","कर्क","सिंह","कन्या",
  "तुला","वृश्चिक","धनु","मकर","कुंभ","मीन"
];

// Compute sign for a planet over the year (sample weekly)
function computeTransitsForYear(year, sidereal) {
  const transits = {};
  const planetNames = ["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn","Rahu","Ketu"];
  planetNames.forEach(p => { transits[p] = []; });

  const start = new Date(`${year}-01-01T00:00:00Z`);
  const end = new Date(`${year}-12-31T00:00:00Z`);
  
  let current = new Date(start);
  let prevSigns = {};

  while (current <= end) {
    const jd = getJulianDate(current);
    const aya = getAyanamsha(jd);
    const planets = getPlanetaryPositions(current, jd);

    planets.forEach(p => {
      let lon = p.longitude; // already nirayana
      if (!sidereal) lon = normalize360(lon + aya);
      const signIdx = Math.floor(lon / 30) % 12;

      if (prevSigns[p.nameEn] !== undefined && prevSigns[p.nameEn] !== signIdx) {
        // Sign changed!
        transits[p.nameEn].push({
          date: current.toISOString().split('T')[0],
          fromSign: prevSigns[p.nameEn],
          toSign: signIdx
        });
      }
      prevSigns[p.nameEn] = signIdx;
    });

    // Step forward: 1 day for inner planets, 3 days for outer
    current = new Date(current.getTime() + 24 * 60 * 60 * 1000);
  }

  return transits;
}

export default function PlanetTransit() {
  const { language } = usePanchang();
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [sidereal, setSidereal] = useState(true);
  const [transitData, setTransitData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [focusPlanet, setFocusPlanet] = useState('Jupiter');

  const planetOptions = ["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn","Rahu","Ketu"];

  const calculate = () => {
    setLoading(true);
    setTimeout(() => {
      const data = computeTransitsForYear(selectedYear, sidereal);
      setTransitData(data);
      setLoading(false);
    }, 100);
  };

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });

  return (
    <PlanetsLayout
      title={language === 'hi' ? 'ग्रह गोचर तालिका' : 'Planet Transit Calendar'}
      titleHindi="राशि संक्रमण"
      subtitle={language === 'hi' ? 'ग्रहों के राशि परिवर्तन की वार्षिक सूची' : 'Annual sign-by-sign transit timeline for all 9 planets'}
      description={
        language === 'hi'
          ? 'किस ग्रह ने किस तिथि पर कौन सी राशि में प्रवेश किया, इसकी संपूर्ण वार्षिक गणना।'
          : 'Accurate entry dates for each planetary sign change (Rashi Sankranti) throughout the selected year, computed using Keplerian orbital mechanics.'
      }
      selectedYear={selectedYear}
      setSelectedYear={setSelectedYear}
      sidereal={sidereal}
      setSidereal={setSidereal}
    >
      <div className="space-y-6">

        {/* Planet filter + Compute */}
        <div className="flex flex-wrap items-center gap-3 bg-card-bg border border-border-color p-4 rounded-2xl shadow-sm">
          <span className="text-xs font-bold text-text-secondary">{language === 'hi' ? 'ग्रह:' : 'Focus Planet:'}</span>
          <div className="flex flex-wrap gap-2">
            {planetOptions.map(p => (
              <button
                key={p}
                onClick={() => setFocusPlanet(p)}
                className={`px-3 py-1.5 rounded-xl text-[10px] font-black border transition-all ${
                  focusPlanet === p
                    ? 'bg-gradient-to-r from-saffron-900 to-amber-700 text-gold border-saffron-900 shadow-sm'
                    : 'bg-bg-secondary border-border-color text-text-secondary hover:text-text-primary'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <button
            onClick={calculate}
            disabled={loading}
            className="ml-auto px-5 py-2 rounded-xl bg-gradient-to-r from-saffron-900 to-amber-700 text-gold text-xs font-black shadow-sm hover:shadow-md transition-all disabled:opacity-50"
          >
            {loading ? (language === 'hi' ? 'गणना...' : 'Computing...') : (language === 'hi' ? 'गणना करें' : 'Compute')}
          </button>
        </div>

        {/* Transit Table */}
        {transitData ? (
          <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-saffron-900" />
              <h3 className="text-sm font-bold text-saffron-900 font-serif">
                {focusPlanet} — {language === 'hi' ? 'राशि गोचर' : 'Sign Transits'} ({selectedYear})
              </h3>
              <span className="ml-auto text-[10px] font-bold text-text-secondary bg-bg-secondary px-2 py-1 rounded-lg border border-border-color">
                {transitData[focusPlanet]?.length || 0} {language === 'hi' ? 'परिवर्तन' : 'changes'}
              </span>
            </div>

            {transitData[focusPlanet]?.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-saffron-900 text-white text-[10px] uppercase tracking-wider">
                      <th className="py-3 px-4 rounded-l-xl">{language === 'hi' ? 'क्र.' : '#'}</th>
                      <th className="py-3 px-4">{language === 'hi' ? 'तिथि' : 'Date'}</th>
                      <th className="py-3 px-4">{language === 'hi' ? 'पूर्व राशि' : 'From Rashi'}</th>
                      <th className="py-3 px-4 rounded-r-xl">{language === 'hi' ? 'प्रवेश राशि' : 'Entered Rashi'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-color/20">
                    {transitData[focusPlanet].map((t, idx) => (
                      <tr key={idx} className="hover:bg-bg-secondary transition-all">
                        <td className="py-3 px-4 font-mono text-[10px] text-text-secondary">{idx + 1}</td>
                        <td className="py-3 px-4 font-bold text-text-primary">{formatDate(t.date)}</td>
                        <td className="py-3 px-4 text-text-secondary font-medium">
                          {language === 'hi' ? RASHIS_HI[t.fromSign] : RASHIS[t.fromSign]}
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2.5 py-1 rounded-full bg-saffron-900/10 text-saffron-900 border border-saffron-900/20 font-black text-[10px]">
                            {language === 'hi' ? RASHIS_HI[t.toSign] : RASHIS[t.toSign]}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8 text-sm text-text-secondary/60 italic">
                {language === 'hi'
                  ? `${focusPlanet} ने ${selectedYear} में कोई राशि परिवर्तन नहीं किया।`
                  : `${focusPlanet} did not change signs in ${selectedYear}.`}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-card-bg border border-border-color rounded-3xl p-12 flex flex-col items-center justify-center space-y-4 text-center shadow-sm">
            <Calendar className="w-12 h-12 text-saffron-900/30" />
            <p className="text-sm text-text-secondary/70">
              {language === 'hi'
                ? 'वर्ष और ग्रह चुनकर "गणना करें" दबाएं।'
                : 'Select a year & planet, then press "Compute" to load transit data.'}
            </p>
          </div>
        )}
      </div>
    </PlanetsLayout>
  );
}
