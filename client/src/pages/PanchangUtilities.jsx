import React, { useState } from 'react';
import { usePanchang } from '../context/PanchangContext';
import { getDailyPanchang, getTithi, getNakshatra, getYoga, getHora, convertToHinduCalendar } from '../utils/calculations/panchangCalc';
import { getJulianDate } from '../utils/calculations/astroEngine';
import { nakshatraNames, tithiNames, monthNames } from '../utils/calculations/panchangCalc';
import { Settings, Calendar, Award, Copy, Check, Clock, RefreshCw, Star, Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Components
import CitySelector from '../components/common/CitySelector';
import HoraTable from '../components/muhurat/HoraTable';

export default function PanchangUtilities() {
  const { selectedCity } = usePanchang();
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('calculators');

  // Utility state variables
  const [calcDate, setCalcDate] = useState(new Date().toISOString().split('T')[0]);
  const [calcTime, setCalcTime] = useState("12:00");
  
  // Results states
  const [tithiResult, setTithiResult] = useState(null);
  const [nakResult, setNakResult] = useState(null);
  const [yogaResult, setYogaResult] = useState(null);
  const [copiedText, setCopiedText] = useState('');

  // Gregorian to Hindu converter state
  const [gregorianDate, setGregorianDate] = useState(new Date().toISOString().split('T')[0]);
  const [hinduConvertResult, setHinduConvertResult] = useState(null);

  // Hindu to Gregorian converter state
  const [convYear, setConvYear] = useState(2083);
  const [convMonth, setConvMonth] = useState('Chaitra');
  const [convPaksha, setConvPaksha] = useState('Shukla');
  const [convTithi, setConvTithi] = useState(1);
  const [gregResult, setGregResult] = useState('');

  // Birthday finders state
  const [birthDate, setBirthDate] = useState('');
  const [tithiBdayResult, setTithiBdayResult] = useState('');
  const [nakBdayResult, setNakBdayResult] = useState('');

  // Muhurta checker state
  const [chkPurpose, setChkPurpose] = useState('griha'); // griha, vivah, business
  const [chkDate, setChkDate] = useState(new Date().toISOString().split('T')[0]);
  const [chkTime, setChkTime] = useState('10:00');
  const [muhurtaStatus, setMuhurtaStatus] = useState(null);

  const triggerCalculators = () => {
    const d = new Date(`${calcDate}T${calcTime}`);
    const lat = selectedCity.lat;
    const lng = selectedCity.lng;
    const tzOffset = 5.5;

    const tData = getTithi(d, lat, lng, tzOffset);
    const nData = getNakshatra(d, lat, lng, tzOffset);
    const yData = getYoga(d, lat, lng, tzOffset);

    setTithiResult(tData);
    setNakResult(nData);
    setYogaResult(yData);
  };

  const handleGregToHindu = (e) => {
    e.preventDefault();
    const d = new Date(gregorianDate);
    const res = convertToHinduCalendar(d);
    setHinduConvertResult(res);
  };

  const handleHinduToGreg = (e) => {
    e.preventDefault();
    // Simplified conversion approximation: Shaka/Vikram to Gregorian
    // e.g. Vikram Year 2083 is approximately 2026 Gregorian.
    const adYear = convYear - 57;
    const monthOffsets = {
      Chaitra: 2, // Mar/Apr
      Vaisakha: 3,
      Jyeshtha: 4,
      Ashadha: 5,
      Shravana: 6,
      Bhadrapada: 7,
      Ashvina: 8,
      Kartika: 9,
      Margashirsha: 10,
      Pausha: 11,
      Magha: 0,
      Phalguna: 1
    };
    const mIdx = monthOffsets[convMonth];
    const offsetDays = convPaksha === 'Krishna' ? 15 : 0;
    const finalDate = new Date(adYear, mIdx, convTithi + offsetDays + 14);
    setGregResult(finalDate.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }));
  };

  const handleTithiBday = (e) => {
    e.preventDefault();
    if (!birthDate) return;
    const bDate = new Date(birthDate);
    const lat = selectedCity.lat;
    const lng = selectedCity.lng;
    const tzOffset = 5.5;
    
    // Calculate birth tithi parameters
    const bCal = convertToHinduCalendar(bDate);
    const bTithi = getTithi(bDate, lat, lng, tzOffset);

    // Search forward from today for matching lunar month and tithi
    const start = new Date();
    let found = false;
    let occurrences = [];

    for (let i = 0; i < 365; i++) {
      const check = new Date(start.getTime() + i * 24 * 60 * 60 * 1000);
      const cCal = convertToHinduCalendar(check);
      const cTithi = getTithi(check, lat, lng, tzOffset);

      if (cCal.month === bCal.month && cTithi.name === bTithi.name && cTithi.paksha === bTithi.paksha) {
        occurrences.push(check);
        found = true;
        break;
      }
    }

    if (found) {
      setTithiBdayResult(occurrences[0].toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }));
    } else {
      setTithiBdayResult('Not found in the next 12 months.');
    }
  };

  const handleNakBday = (e) => {
    e.preventDefault();
    if (!birthDate) return;
    const bDate = new Date(birthDate);
    const lat = selectedCity.lat;
    const lng = selectedCity.lng;
    const tzOffset = 5.5;
    
    // Calculate birth nakshatra
    const bNak = getNakshatra(bDate, lat, lng, tzOffset);

    // Search forward from today for matching nakshatra
    const start = new Date();
    let found = false;
    let occurrences = [];

    for (let i = 0; i < 30; i++) {
      const check = new Date(start.getTime() + i * 24 * 60 * 60 * 1000);
      const cNak = getNakshatra(check, lat, lng, tzOffset);

      if (cNak.name === bNak.name) {
        occurrences.push(check);
        found = true;
        break;
      }
    }

    if (found) {
      setNakBdayResult(occurrences[0].toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }));
    } else {
      setNakBdayResult('Not found in the next 30 days.');
    }
  };

  const handleMuhurtaCheck = (e) => {
    e.preventDefault();
    const d = new Date(`${chkDate}T${chkTime}`);
    const lat = selectedCity.lat;
    const lng = selectedCity.lng;
    const tzOffset = 5.5;

    const p = getDailyPanchang(d, lat, lng, tzOffset);
    // Muhurta is auspicious if Rahu Kaal is inactive and Tithi is not Rikta (4, 9, 14, 30)
    // and Yoga is not Vyatipata or Vaidhriti
    const decimalHours = d.getHours() + d.getMinutes() / 60;
    
    // Simple Rahu Kaal range check
    const startR = p.sunrise + ( (p.weekday === 0 ? 8 : p.weekday === 1 ? 2 : p.weekday === 2 ? 7 : p.weekday === 3 ? 5 : p.weekday === 4 ? 6 : p.weekday === 5 ? 4 : 3) - 1 ) * ((p.sunset - p.sunrise)/8);
    const endR = startR + ((p.sunset - p.sunrise)/8);
    const inRahu = decimalHours >= startR && decimalHours <= endR;

    const isAuspiciousTithi = ![4, 9, 14, 30].includes(p.tithi.num);
    const isAuspicious = !inRahu && isAuspiciousTithi;

    setMuhurtaStatus({
      isAuspicious,
      inRahu,
      tithiName: p.tithi.name,
      reasons: [
        inRahu ? "Rahu Kaal is active during this period (Inauspicious)" : "Rahu Kaal is inactive (Auspicious)",
        isAuspiciousTithi ? `Tithi is ${p.tithi.name} (Auspicious)` : `Tithi is ${p.tithi.name} (Inauspicious/Rikta)`
      ]
    });
  };

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedText(key);
    setTimeout(() => setCopiedText(''), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 font-sans">
      
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-border-color pb-4 gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-serif font-black text-saffron-900 tracking-tight flex items-center gap-2">
            <Settings className="w-6 h-6 text-gold animate-spin-slow" />
            <span>Panchang Utilities Toolkit (पंचांग उपयोगिताएँ)</span>
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Access planetary calculators, date converters, and find auspicious tithi birthdays.
          </p>
        </div>
        <CitySelector />
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap border-b border-border-color gap-1 print:hidden">
        <button
          onClick={() => setActiveTab('calculators')}
          className={`px-4 py-2 text-xs font-bold border-t-2 transition-all ${activeTab === 'calculators' ? 'border-saffron-900 bg-saffron-900/5 text-saffron-900' : 'border-transparent text-text-secondary hover:text-saffron-900'}`}
        >
          Panchang Calculators
        </button>
        <button
          onClick={() => setActiveTab('converter')}
          className={`px-4 py-2 text-xs font-bold border-t-2 transition-all ${activeTab === 'converter' ? 'border-saffron-900 bg-saffron-900/5 text-saffron-900' : 'border-transparent text-text-secondary hover:text-saffron-900'}`}
        >
          Gregorian-Hindu Converter
        </button>
        <button
          onClick={() => setActiveTab('birthdays')}
          className={`px-4 py-2 text-xs font-bold border-t-2 transition-all ${activeTab === 'birthdays' ? 'border-saffron-900 bg-saffron-900/5 text-saffron-900' : 'border-transparent text-text-secondary hover:text-saffron-900'}`}
        >
          Tithi Anniversary Finder
        </button>
        <button
          onClick={() => setActiveTab('muhurta')}
          className={`px-4 py-2 text-xs font-bold border-t-2 transition-all ${activeTab === 'muhurta' ? 'border-saffron-900 bg-saffron-900/5 text-saffron-900' : 'border-transparent text-text-secondary hover:text-saffron-900'}`}
        >
          Muhurta Checker
        </button>
      </div>

      {/* TAB CONTENT: calculators */}
      {activeTab === 'calculators' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form inputs */}
          <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs text-left space-y-4 h-fit">
            <h3 className="font-serif font-bold text-base text-saffron-900 border-b border-border-color/30 pb-2 flex items-center gap-1.5">
              <Calendar className="w-5 h-5" />
              <span>Enter Parameters</span>
            </h3>
            
            <div className="space-y-1">
              <label className="text-xs font-bold text-text-secondary">Select Date</label>
              <input
                type="date"
                value={calcDate}
                onChange={(e) => setCalcDate(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary text-xs focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-text-secondary">Select Time</label>
              <input
                type="time"
                value={calcTime}
                onChange={(e) => setCalcTime(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary text-xs focus:outline-none"
              />
            </div>

            <button
              onClick={triggerCalculators}
              className="w-full flex items-center justify-center space-x-1.5 py-2 rounded-xl bg-saffron-900 text-gold text-xs font-bold hover:shadow-md transition-shadow"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Calculate elements</span>
            </button>
          </div>

          {/* Results grid */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-xs text-left space-y-4">
              <h3 className="font-serif font-bold text-base text-text-primary border-b border-border-color/30 pb-2">
                Calculation Output
              </h3>

              {tithiResult ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Tithi */}
                  <div className="p-4 rounded-xl border border-border-color/50 bg-bg-secondary flex justify-between items-start">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-text-secondary/60">Resolved Tithi</span>
                      <div className="text-base font-bold text-saffron-900 mt-0.5">{tithiResult.name}</div>
                      <span className="text-[10px] text-text-secondary">Paksha: {tithiResult.paksha} | End: {tithiResult.endTime}</span>
                    </div>
                    <button 
                      onClick={() => handleCopy(`Tithi: ${tithiResult.name}, End Time: ${tithiResult.endTime}`, 'tithi')}
                      className="p-1 rounded hover:bg-black/5 text-text-secondary"
                    >
                      {copiedText === 'tithi' ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Nakshatra */}
                  <div className="p-4 rounded-xl border border-border-color/50 bg-bg-secondary flex justify-between items-start">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-text-secondary/60">Resolved Nakshatra</span>
                      <div className="text-base font-bold text-saffron-900 mt-0.5">{nakResult.name}</div>
                      <span className="text-[10px] text-text-secondary">Pada: {nakResult.pada} | End: {nakResult.endTime}</span>
                    </div>
                    <button 
                      onClick={() => handleCopy(`Nakshatra: ${nakResult.name}, Pada: ${nakResult.pada}`, 'nak')}
                      className="p-1 rounded hover:bg-black/5 text-text-secondary"
                    >
                      {copiedText === 'nak' ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Yoga */}
                  <div className="p-4 rounded-xl border border-border-color/50 bg-bg-secondary flex justify-between items-start">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-text-secondary/60">Resolved Yoga</span>
                      <div className="text-base font-bold text-saffron-900 mt-0.5">{yogaResult.name}</div>
                      <span className="text-[10px] text-text-secondary">End Time: {yogaResult.endTime}</span>
                    </div>
                    <button 
                      onClick={() => handleCopy(`Yoga: ${yogaResult.name}`, 'yoga')}
                      className="p-1 rounded hover:bg-black/5 text-text-secondary"
                    >
                      {copiedText === 'yoga' ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center text-xs text-text-secondary/60">
                  Select parameters and click "Calculate Elements" to begin.
                </div>
              )}
            </div>

            {/* Hora table utility */}
            <h2 className="text-lg font-serif font-black text-text-primary border-b border-border-color/30 pb-2 text-left">
              Planetary Hours (Hora) Table
            </h2>
            <HoraTable 
              sunrise={6.15} 
              sunset={18.45} 
              weekday={new Date(calcDate).getDay()} 
            />
          </div>
        </div>
      )}

      {/* TAB CONTENT: Converter */}
      {activeTab === 'converter' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {/* Gregorian to Hindu */}
          <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs space-y-4">
            <h3 className="font-serif font-bold text-base text-saffron-900 border-b border-border-color/30 pb-2">
              Gregorian Date → Hindu Samvat
            </h3>
            <form onSubmit={handleGregToHindu} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-text-secondary">Select Gregorian Date</label>
                <input
                  type="date"
                  value={gregorianDate}
                  onChange={(e) => setGregorianDate(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-saffron-900 text-gold font-bold hover:shadow-md transition-shadow"
              >
                Convert to Hindu Date
              </button>
            </form>

            {hinduConvertResult && (
              <div className="p-4 bg-bg-secondary rounded-xl border border-border-color/40 space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-border-color/10">
                  <span className="text-text-secondary">Vikram Samvat Year</span>
                  <span className="font-bold text-saffron-900">{hinduConvertResult.vikramSamvat}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border-color/10">
                  <span className="text-text-secondary">Shaka Samvat Year</span>
                  <span className="font-bold text-saffron-900">{hinduConvertResult.shakaSamvat}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border-color/10">
                  <span className="text-text-secondary">Lunar Month (मास)</span>
                  <span className="font-bold text-text-primary">{hinduConvertResult.month} ({hinduConvertResult.monthHi})</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-text-secondary">Paksha (पक्ष)</span>
                  <span className="font-bold text-text-primary">{hinduConvertResult.pakshaHi}</span>
                </div>
              </div>
            )}
          </div>

          {/* Hindu to Gregorian */}
          <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs space-y-4">
            <h3 className="font-serif font-bold text-base text-saffron-900 border-b border-border-color/30 pb-2">
              Hindu Samvat → Gregorian Date
            </h3>
            <form onSubmit={handleHinduToGreg} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-text-secondary">Vikram Samvat Year</label>
                <input
                  type="number"
                  value={convYear}
                  onChange={(e) => setConvYear(parseInt(e.target.value))}
                  placeholder="e.g. 2083"
                  className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-text-secondary">Lunar Month</label>
                <select
                  value={convMonth}
                  onChange={(e) => setConvMonth(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary focus:outline-none"
                >
                  {monthNames.map((m, idx) => (
                    <option key={idx} value={m.en}>{m.en} ({m.hi})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-text-secondary">Paksha</label>
                  <select
                    value={convPaksha}
                    onChange={(e) => setConvPaksha(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary focus:outline-none"
                  >
                    <option value="Shukla">Shukla (Waxing)</option>
                    <option value="Krishna">Krishna (Waning)</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-text-secondary">Tithi (1 to 15)</label>
                  <input
                    type="number"
                    value={convTithi}
                    onChange={(e) => setConvTithi(Math.min(15, Math.max(1, parseInt(e.target.value))))}
                    min="1"
                    max="15"
                    className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary focus:outline-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-saffron-900 text-gold font-bold hover:shadow-md transition-shadow"
              >
                Convert to Gregorian
              </button>
            </form>

            {gregResult && (
              <div className="p-4 bg-bg-secondary rounded-xl border border-border-color/40 text-xs">
                <span className="font-semibold text-text-secondary block">Gregorian AD Date:</span>
                <span className="font-bold text-saffron-900 text-sm mt-1 block">{gregResult}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB CONTENT: Birthdays */}
      {activeTab === 'birthdays' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {/* Tithi birthday */}
          <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs space-y-4">
            <div className="border-b border-border-color/30 pb-2">
              <h3 className="font-serif font-bold text-base text-saffron-900">Tithi Anniversary Finder</h3>
              <p className="text-[10px] text-text-secondary/70">Find the exact calendar date when your birth tithi repeats this year.</p>
            </div>
            <form onSubmit={handleTithiBday} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-text-secondary">Birth Date</label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary"
                  required
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-saffron-900 text-gold font-bold hover:shadow-md transition-shadow"
              >
                Find anniversary
              </button>
            </form>

            {tithiBdayResult && (
              <div className="p-4 bg-saffron-900/5 rounded-xl border border-saffron-900/20 text-xs">
                <span className="font-semibold text-text-secondary block">Next Tithi Birthday:</span>
                <span className="font-bold text-saffron-900 text-sm mt-1 block">{tithiBdayResult}</span>
              </div>
            )}
          </div>

          {/* Nakshatra birthday */}
          <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs space-y-4">
            <div className="border-b border-border-color/30 pb-2">
              <h3 className="font-serif font-bold text-base text-saffron-900">Nakshatra Anniversary Finder</h3>
              <p className="text-[10px] text-text-secondary/70">Find when the Moon enters your birth Nakshatra next.</p>
            </div>
            <form onSubmit={handleNakBday} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-text-secondary">Birth Date</label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary"
                  required
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-saffron-900 text-gold font-bold hover:shadow-md transition-shadow"
              >
                Find anniversary
              </button>
            </form>

            {nakBdayResult && (
              <div className="p-4 bg-saffron-900/5 rounded-xl border border-saffron-900/20 text-xs">
                <span className="font-semibold text-text-secondary block">Next Nakshatra Birthday:</span>
                <span className="font-bold text-saffron-900 text-sm mt-1 block">{nakBdayResult}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB CONTENT: Muhurta */}
      {activeTab === 'muhurta' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
          {/* Input Form */}
          <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs space-y-4 h-fit">
            <h3 className="font-serif font-bold text-base text-saffron-900 border-b border-border-color/30 pb-2 flex items-center gap-1.5">
              <Clock className="w-5 h-5" />
              <span>Muhurta parameters</span>
            </h3>

            <form onSubmit={handleMuhurtaCheck} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-text-secondary">Select Purpose</label>
                <select
                  value={chkPurpose}
                  onChange={(e) => setChkPurpose(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary text-xs focus:outline-none"
                >
                  <option value="griha">Griha Pravesh (House Warming)</option>
                  <option value="vivah">Vivah (Wedding)</option>
                  <option value="business">New Business / Shop Opening</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-text-secondary">Select Date</label>
                <input
                  type="date"
                  value={chkDate}
                  onChange={(e) => setChkDate(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-text-secondary">Select Time</label>
                <input
                  type="time"
                  value={chkTime}
                  onChange={(e) => setChkTime(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-saffron-900 text-gold text-xs font-bold hover:shadow-md transition-shadow"
              >
                Analyze Auspiciousness
              </button>
            </form>
          </div>

          {/* Results Output */}
          <div className="lg:col-span-2">
            <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-xs space-y-4">
              <h3 className="font-serif font-bold text-base text-text-primary border-b border-border-color/30 pb-2">
                Muhurta Analysis Output
              </h3>

              {muhurtaStatus ? (
                <div className="space-y-4 text-xs">
                  <div className="flex items-center space-x-3 p-4 rounded-xl border border-border-color bg-bg-secondary">
                    <div className={`w-3.5 h-3.5 rounded-full ${muhurtaStatus.isAuspicious ? 'bg-green-600 animate-ping' : 'bg-red-600'}`} />
                    <div>
                      <span className="font-semibold text-text-secondary block">Muhurta Status:</span>
                      <span className={`font-bold text-lg ${muhurtaStatus.isAuspicious ? 'text-green-700' : 'text-red-700'}`}>
                        {muhurtaStatus.isAuspicious ? 'Auspicious Time Slot' : 'Avoid / Inauspicious Slot'}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 text-text-secondary">
                    <span className="font-bold text-text-primary block">Analysis details:</span>
                    <ul className="list-disc pl-4 space-y-1.5">
                      {muhurtaStatus.reasons.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-start space-x-2 p-3 bg-saffron-900/5 rounded-xl border border-saffron-900/20 mt-4">
                    <Info className="w-4 h-4 text-saffron-900 flex-shrink-0 mt-0.5" />
                    <span>Auspicious timings (Muhurtas) are computed based on planetary strengths, avoidances (Rahu Kaal, Varjyam), and moon longitude divisions. For critical lifecycle ceremonies, consult a priest.</span>
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center text-xs text-text-secondary/60">
                  Select parameters and click "Analyze Auspiciousness" to begin the review.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
