import React, { useState, useEffect } from 'react';
import { usePanchang } from '../context/PanchangContext';
import { getDailyPanchang } from '../utils/calculations/panchangCalc';
import { getChandrabalam, getNakshatra } from '../utils/calculations/panchang';
import { nakshatraNames } from '../utils/calculations/panchangCalc';
import { Compass, CheckCircle, AlertTriangle, HelpCircle, Calendar, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Components
import CitySelector from '../components/common/CitySelector';
import DateNavigator from '../components/panchang/DateNavigator';
import PanchangShareBar from '../components/panchang/PanchangShareBar';

const taraMeanings = [
  { name: "Janma (1)", nameHi: "जन्म", description: "Represents body, physical health, and self. Generally neutral, but avoid high physical strains.", isAuspicious: false, color: "text-amber-600 bg-amber-50 border-amber-200" },
  { name: "Sampat (2)", nameHi: "सम्पत", description: "Represents wealth, prosperity, and financial gain. Highly auspicious for trade and business.", isAuspicious: true, color: "text-green-600 bg-green-50 border-green-200" },
  { name: "Vipat (3)", nameHi: "विपत", description: "Represents accidents, losses, and unexpected hurdles. Highly inauspicious; avoid starting major actions.", isAuspicious: false, color: "text-red-600 bg-red-50 border-red-200" },
  { name: "Kshema (4)", nameHi: "क्षेम", description: "Represents protection, well-being, and safe travels. Very auspicious for starting journeys and family events.", isAuspicious: true, color: "text-green-600 bg-green-50 border-green-200" },
  { name: "Pratyak (5)", nameHi: "प्रत्यक", description: "Represents delays, disputes, and opposition. Inauspicious; try to avoid new legal filings or arguments.", isAuspicious: false, color: "text-red-600 bg-red-50 border-red-200" },
  { name: "Sadhana (6)", nameHi: "साधना", description: "Represents execution, achievements, and spiritual gains. Auspicious for studies, meditation, and planning.", isAuspicious: true, color: "text-green-600 bg-green-50 border-green-200" },
  { name: "Naidhana (7)", nameHi: "निधन", description: "Represents terminal blocks, extreme losses, and critical situations. Most inauspicious; strictly avoid starting new projects.", isAuspicious: false, color: "text-red-650 bg-red-50 border-red-250" },
  { name: "Mitra (8)", nameHi: "मित्र", description: "Represents friendship, alliances, and happy relations. Auspicious for meeting new clients or socializing.", isAuspicious: true, color: "text-green-600 bg-green-50 border-green-200" },
  { name: "Parama Mitra (9)", nameHi: "परम मित्र", description: "Represents deep connection, great alliances, and ultimate success. Extremely auspicious for agreements.", isAuspicious: true, color: "text-green-600 bg-green-50 border-green-200" }
];

export default function Chandrabalam() {
  const { selectedCity } = usePanchang();
  const [date, setDate] = useState(new Date());
  const [birthNak, setBirthNak] = useState(1); // Default Ashwini
  const [todayNakInfo, setTodayNakInfo] = useState(null);
  const [currentResult, setCurrentResult] = useState(null);
  const [forecast, setForecast] = useState([]);

  useEffect(() => {
    // Calculate today's Moon Nakshatra
    const lat = selectedCity.lat;
    const lng = selectedCity.lng;
    const tzOffset = 5.5; // IST
    const pData = getDailyPanchang(date, lat, lng, tzOffset);

    const moonPlanet = pData.planets.find(p => p.nameEn === "Moon");
    const moonLon = moonPlanet ? moonPlanet.longitude : 0;
    const moonNakData = getNakshatra(moonLon);
    setTodayNakInfo(moonNakData);

    // Calculate Chandrabalam & Tarabalam for selected birth nakshatra
    const res = getChandrabalam(birthNak, moonNakData.number);
    setCurrentResult(res);

    // Calculate 7-day forecast
    const list = [];
    for (let i = 0; i < 7; i++) {
      const fDate = new Date(date);
      fDate.setDate(fDate.getDate() + i);
      const fpData = getDailyPanchang(fDate, lat, lng, tzOffset);
      const fMoonPlanet = fpData.planets.find(p => p.nameEn === "Moon");
      const fMoonLon = fMoonPlanet ? fMoonPlanet.longitude : 0;
      const fMoonNak = getNakshatra(fMoonLon);
      const fRes = getChandrabalam(birthNak, fMoonNak.number);

      list.push({
        date: fDate,
        nakshatraName: fMoonNak.name,
        nakshatraNameHi: fMoonNak.nameHi,
        taraName: fRes.taraName,
        taraNameHi: fRes.taraNameHi,
        isAuspicious: fRes.isAuspicious,
        isChandraAuspicious: fRes.isChandraAuspicious
      });
    }
    setForecast(list);
  }, [date, selectedCity, birthNak]);

  if (!todayNakInfo || !currentResult) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 font-sans">
      
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-border-color pb-4 gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-serif font-black text-saffron-900 tracking-tight flex items-center gap-2">
            <Compass className="w-6 h-6 text-gold animate-spin-slow" />
            <span>Chandrabalam & Tarabalam (चंद्रबल और ताराबल)</span>
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Determine daily star strength and lunar compatibility based on your birth star.
          </p>
        </div>
        <CitySelector />
      </div>

      <DateNavigator date={date} onChange={setDate} />
      <PanchangShareBar title="Chandrabalam & Tarabalam" date={date} />

      {/* Inputs and Main Results */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Input form and meanings */}
        <div className="space-y-6">
          <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs text-left space-y-4">
            <h3 className="font-serif font-bold text-base text-saffron-900 border-b border-border-color/30 pb-2">
              Select Birth Nakshatra
            </h3>
            
            <div className="space-y-1.5 text-xs">
              <label className="font-bold text-text-secondary">Your Birth Nakshatra (जन्म नक्षत्र)</label>
              <select
                value={birthNak}
                onChange={(e) => setBirthNak(parseInt(e.target.value))}
                className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary text-sm focus:outline-none"
              >
                {nakshatraNames.map((nak, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1}. {nak.en} ({nak.hi})
                  </option>
                ))}
              </select>
            </div>
            
            <div className="text-[10px] text-text-secondary/60 leading-relaxed bg-bg-secondary p-2.5 rounded-lg border border-border-color/30 flex items-start gap-2">
              <HelpCircle className="w-4 h-4 text-saffron-900 flex-shrink-0 mt-0.5" />
              <span>Tarabalam calculations determine the daily cosmic energy matching your birth star (1-9 cycle). Chandrabalam determines Moon sign compatibility.</span>
            </div>
          </div>

          {/* Today's Moon Nakshatra Info */}
          <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs text-left space-y-3">
            <h3 className="font-serif font-bold text-base text-text-primary border-b border-border-color/30 pb-2">
              Today's Celestial Position
            </h3>
            <div className="text-xs space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-text-secondary/70">Moon Nakshatra (चंद्र नक्षत्र)</span>
                <span className="font-bold text-text-primary">{todayNakInfo.name} ({todayNakInfo.nameHi})</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary/70">Pada (पद)</span>
                <span className="font-bold text-text-primary">{todayNakInfo.pada}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary/70">Deity (देवता)</span>
                <span className="font-bold text-text-primary">{todayNakInfo.deity}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary/70">Symbol (प्रतीक)</span>
                <span className="font-bold text-text-primary">{todayNakInfo.symbol}</span>
              </div>
            </div>
          </div>
        </div>

        {/* MIDDLE COLUMN: Today's Tarabalam & Chandrabalam Result */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-xs text-left grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Tarabalam Card */}
            <div className="space-y-4 border-b md:border-b-0 md:border-r border-border-color/40 pb-6 md:pb-0 md:pr-6">
              <span className="text-[10px] uppercase font-bold tracking-wider text-text-secondary/60">Today's Tarabalam (ताराबल)</span>
              <div className="flex items-center space-x-2 mt-1">
                <h2 className={`text-2xl font-black font-serif ${currentResult.isAuspicious ? 'text-green-700' : 'text-red-700'}`}>
                  {currentResult.taraName} ({currentResult.taraNameHi})
                </h2>
                {currentResult.isAuspicious ? (
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                ) : (
                  <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0" />
                )}
              </div>
              <p className="text-xs text-text-secondary leading-relaxed bg-bg-secondary p-3 rounded-xl border border-border-color/30">
                {taraMeanings[currentResult.taraNum - 1].description}
              </p>
              <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase ${currentResult.isAuspicious ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {currentResult.isAuspicious ? 'Auspicious / शुभ' : 'Inauspicious / अशुभ'}
              </span>
            </div>

            {/* Chandrabalam Card */}
            <div className="space-y-4 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-text-secondary/60">Today's Chandrabalam (चंद्रबल)</span>
                <div className="flex items-center space-x-2 mt-1">
                  <h2 className={`text-2xl font-black font-serif ${currentResult.isChandraAuspicious ? 'text-green-700' : 'text-orange-700'}`}>
                    {currentResult.isChandraAuspicious ? 'Auspicious / शुभ' : 'Weak / मध्यम बल'}
                  </h2>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed mt-2">
                  The Moon is in the <span className="font-bold text-saffron-900">{currentResult.rashiDiff}th</span> house relative to your Janma Rashi. 
                  {currentResult.isChandraAuspicious ? ' This provides solid mental strength and clear guidance.' : ' Moon strength is reduced; avoid major decisions.'}
                </p>
              </div>
              <div>
                <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase ${currentResult.isChandraAuspicious ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-850'}`}>
                  {currentResult.isChandraAuspicious ? 'Auspicious / अनुकूल' : 'Slightly Inauspicious / प्रतिकूल'}
                </span>
              </div>
            </div>

          </div>

          {/* 7-Day Weekly Chandrabalam Forecast */}
          <h2 className="text-lg font-serif font-black text-text-primary border-b border-border-color/30 pb-2 text-left">
            7-Day Weekly Forecast
          </h2>
          <div className="bg-card-bg border border-border-color rounded-2xl shadow-xs overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-bg-secondary border-b border-border-color text-[10px] uppercase font-bold tracking-wider text-text-secondary">
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Moon Nakshatra</th>
                  <th className="px-4 py-3">Tarabalam</th>
                  <th className="px-4 py-3">Chandrabalam</th>
                  <th className="px-4 py-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-color/30 text-xs">
                {forecast.map((f, i) => (
                  <tr key={i} className="hover:bg-saffron-900/5 transition-colors">
                    <td className="px-4 py-3 font-semibold text-text-primary">
                      {f.date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', weekday: 'short' })}
                    </td>
                    <td className="px-4 py-3 text-text-secondary">
                      {f.nakshatraName} ({f.nakshatraNameHi})
                    </td>
                    <td className={`px-4 py-3 font-bold ${f.isAuspicious ? 'text-green-700' : 'text-red-700'}`}>
                      {f.taraName} ({f.taraNameHi})
                    </td>
                    <td className={`px-4 py-3 font-bold ${f.isChandraAuspicious ? 'text-green-700' : 'text-orange-700'}`}>
                      {f.isChandraAuspicious ? 'Auspicious' : 'Weak'}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase ${f.isAuspicious && f.isChandraAuspicious ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {f.isAuspicious && f.isChandraAuspicious ? 'Highly Good' : 'Avoid Major Tasks'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

      </div>

    </div>
  );
}
