import React, { useState, useEffect } from 'react';
import { getDailyPanchang } from '../../utils/calculations/panchangCalc';
import { Calendar, RefreshCw } from 'lucide-react';

export default function DateConverter() {
  const [activeTab, setActiveTab] = useState('greg-to-reg');
  
  // Gregorian to Regional State
  const [gregDate, setGregDate] = useState(new Date().toISOString().split('T')[0]);
  const [conversionResult, setConversionResult] = useState(null);

  // Regional to Gregorian State
  const [calendarSystem, setCalendarSystem] = useState('hindu');
  const [regYear, setRegYear] = useState(2083);
  const [regMonthIdx, setRegMonthIdx] = useState(0); // Chaitra / Mesha etc.
  const [regDay, setRegDay] = useState(1); // Tithi number or Solar day
  const [regPaksha, setRegPaksha] = useState('Shukla');
  const [gregResult, setGregResult] = useState(null);

  // Month lists for dropdowns
  const hinduMonths = [
    'Chaitra', 'Vaisakha', 'Jyeshtha', 'Ashadha', 'Shravana', 'Bhadrapada',
    'Ashvina', 'Kartika', 'Margashirsha', 'Pausha', 'Magha', 'Phalguna'
  ];

  const tamilMonths = [
    'Chithirai', 'Vaikasi', 'Aani', 'Aadi', 'Avani', 'Purattasi',
    'Aippasi', 'Karthigai', 'Margazhi', 'Thai', 'Maasi', 'Panguni'
  ];

  const malayalamMonths = [
    'Medam', 'Edavam', 'Mithunam', 'Karkidakam', 'Chingam', 'Kanni',
    'Thulam', 'Vrischikam', 'Dhanu', 'Makaram', 'Kumbham', 'Meenam'
  ];

  const BengaliMonths = [
    'Baishakh', 'Jyoishtho', 'Asharh', 'Srabon', 'Bhadro', 'Ashwin',
    'Kartik', 'Agrahayan', 'Poush', 'Magh', 'Falgun', 'Chaitra'
  ];

  const sakaMonths = [
    'Chaitra', 'Vaisakha', 'Jyaistha', 'Ashadha', 'Shravana', 'Bhadra',
    'Asvina', 'Kartika', 'Agrahayana', 'Pausa', 'Magha', 'Phalguna'
  ];

  // Run Gregorian to Regional conversion
  useEffect(() => {
    if (!gregDate) return;
    const date = new Date(gregDate);
    const p = getDailyPanchang(date, 28.6139, 77.2090, 5.5); // Default to Delhi coordinates

    // 1. Hindu Calendar Info
    const hinduStr = `${p.paksha} ${p.tithi.name} (Tithi ${p.tithi.num % 15 || 15}), ${p.month} ${p.vikramSamvat} VS`;

    // 2. Saka National Calendar
    // Chaitra 1 falls on March 22 (or March 21 in a leap year).
    // Let's approximate based on Julian days or date offset
    const isLeap = (y) => (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
    const gYear = date.getFullYear();
    const chaitra1 = new Date(gYear, 2, isLeap(gYear) ? 21 : 22);
    let diffDays = Math.floor((date - chaitra1) / (24 * 60 * 60 * 1000));
    
    let sakaYear = gYear - 78;
    if (date < chaitra1) {
      sakaYear -= 1;
      const prevLeap = isLeap(gYear - 1);
      const prevChaitra1 = new Date(gYear - 1, 2, prevLeap ? 21 : 22);
      diffDays = Math.floor((date - prevChaitra1) / (24 * 60 * 60 * 1000));
    }

    const sakaMonthLengths = [
      isLeap(gYear) ? 31 : 30, // Chaitra
      31, 31, 31, 31, 31,     // Vaisakha - Bhadra
      30, 30, 30, 30, 30, 30      // Asvina - Phalguna
    ];

    let sakaMonthIdx = 0;
    let tempDays = diffDays;
    while (tempDays >= sakaMonthLengths[sakaMonthIdx]) {
      tempDays -= sakaMonthLengths[sakaMonthIdx];
      sakaMonthIdx = (sakaMonthIdx + 1) % 12;
    }
    const sakaDay = tempDays + 1;
    const sakaStr = `${sakaDay} ${sakaMonths[sakaMonthIdx]} ${sakaYear} Shaka`;

    // 3. Solar Calendars (Tamil, Malayalam, Bengali)
    // Determined by the sun entering zodiac signs (Sankrantis).
    // The panchang.monthIndex corresponds to the zodiac sign index (0 = Mesha, 1 = Vrishabha, etc.)
    // Let's estimate the day of the solar month. Typically a solar month starts around the 14th-16th of the Gregorian month.
    // Let's compute a mock solar day offset since we don't calculate exact Sankranti hour boundaries here
    const solarDay = (date.getDate() + 15) % 30 || 30; // Approximation for demo

    // Tamil
    const tamilMonth = tamilMonths[p.monthIndex];
    // Tamil year is in a 60-year cycle (Prabhava is 1, etc.)
    const tamilYearOffset = (p.vikramSamvat - 14) % 60;
    const tamilYearNames = [
      "Prabhava", "Vibhava", "Shukla", "Pramodha", "Prajaopathi", "Angirasa", "Srimukha", "Bhava", "Yuva", "Dhatu",
      "Eesvara", "Bahudhanya", "Pramathi", "Vikrama", "Vishu", "Chitrabanu", "Subhanu", "Tharanu", "Parthiba", "Viyaya",
      "Sarvajith", "Sarvadhari", "Virodhi", "Vikruthi", "Kara", "Nandhana", "Vijaya", "Jaya", "Manmadha", "Dhunmuki",
      "Hevilambi", "Vilambi", "Vikari", "Sarvari", "Plava", "Subakruth", "Sobakruth", "Krodhi", "Visvavasu", "Parabhava",
      "Plavanga", "Keelaka", "Saumya", "Sadharana", "Virodhikruth", "Paridhabhi", "Pramadheecha", "Anandha", "Rakshasa", "Nala",
      "Pingala", "Kalayukthi", "Siddharthic", "Raudhri", "Dunmathi", "Dundubhi", "Rudhirodhgari", "Raktakshi", "Krodhana", "Akshaya"
    ];
    const tamilYearName = tamilYearNames[tamilYearOffset];
    const tamilStr = `${solarDay} ${tamilMonth}, Year ${tamilYearName}`;

    // Malayalam
    // Malayalam month Chingam is index 4 (Simha), Medam is index 0 (Mesha).
    // Let's map p.monthIndex. Medam is index 0.
    const malMonth = malayalamMonths[p.monthIndex];
    const malYear = gYear - 825; // Kollavarsham Era
    const malStr = `${solarDay} ${malMonth} ${malYear} Kollavarsham`;

    // Bengali
    const benMonth = BengaliMonths[p.monthIndex];
    const benYear = gYear - 593; // Bongabdo Era
    const benStr = `${solarDay} ${benMonth} ${benYear} Bongabdo`;

    setConversionResult({
      hindu: hinduStr,
      saka: sakaStr,
      tamil: tamilStr,
      malayalam: malStr,
      bengali: benStr,
      panchang: p
    });
  }, [gregDate]);

  // Convert Regional back to Gregorian
  const handleRegConvert = () => {
    // Map approximate date
    let targetYear = 2026;
    let targetMonth = 3; // April
    let targetDay = 15;

    if (calendarSystem === 'hindu') {
      // Approximate VS to Gregorian: Year VS - 57
      targetYear = regYear - 57;
      targetMonth = regMonthIdx; // Match month index to calendar month
      targetDay = Math.min(regDay, 28);
    } else if (calendarSystem === 'saka') {
      targetYear = regYear + 78;
      targetMonth = regMonthIdx + 2; // Chaitra is March/April
      targetDay = Math.min(regDay, 28);
    } else if (calendarSystem === 'tamil') {
      targetYear = 2026; // Demo anchor
      targetMonth = (regMonthIdx + 3) % 12; // Chithirai is April/May
      targetDay = Math.min(regDay, 30);
    } else {
      targetYear = 2026;
      targetMonth = regMonthIdx;
      targetDay = Math.min(regDay, 30);
    }

    const calculatedDate = new Date(targetYear, targetMonth, targetDay);
    setGregResult(calculatedDate.toLocaleDateString(undefined, {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    }));
  };

  const getMonthList = () => {
    switch (calendarSystem) {
      case 'hindu': return hinduMonths;
      case 'saka': return sakaMonths;
      case 'tamil': return tamilMonths;
      case 'malayalam': return malayalamMonths;
      case 'bengali': return BengaliMonths;
      default: return hinduMonths;
    }
  };

  return (
    <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm font-sans max-w-2xl mx-auto">
      <div className="flex items-center justify-between border-b border-border-color/30 pb-4 mb-6">
        <h3 className="text-lg font-serif font-black text-text-primary flex items-center gap-2">
          <Calendar className="w-5 h-5 text-saffron-900" />
          Bidirectional Date Converter
        </h3>
        
        {/* Toggle Tab */}
        <div className="flex bg-bg-secondary border border-border-color rounded-full p-1 text-xs font-bold">
          <button
            onClick={() => setActiveTab('greg-to-reg')}
            className={`px-3 py-1.5 rounded-full transition-all ${
              activeTab === 'greg-to-reg' 
                ? 'bg-saffron-900 text-white shadow-xs' 
                : 'text-text-secondary hover:text-saffron-900'
            }`}
          >
            Gregorian ➔ Regional
          </button>
          <button
            onClick={() => setActiveTab('reg-to-greg')}
            className={`px-3 py-1.5 rounded-full transition-all ${
              activeTab === 'reg-to-greg' 
                ? 'bg-saffron-900 text-white shadow-xs' 
                : 'text-text-secondary hover:text-saffron-900'
            }`}
          >
            Regional ➔ Gregorian
          </button>
        </div>
      </div>

      {/* Tab 1: Gregorian to Regional */}
      {activeTab === 'greg-to-reg' ? (
        <div className="space-y-6">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold uppercase tracking-wider text-text-secondary">
              Select Gregorian Date
            </label>
            <input
              type="date"
              value={gregDate}
              onChange={(e) => setGregDate(e.target.value)}
              className="px-4 py-3 rounded-xl border border-border-color bg-bg-primary text-text-primary text-sm focus:outline-none focus:ring-1 focus:ring-saffron-900"
            />
          </div>

          {conversionResult && (
            <div className="border-t border-border-color/30 pt-4 space-y-4">
              <h4 className="text-xs font-bold text-saffron-900 uppercase tracking-widest">
                Equivalent Calendar Dates
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-bg-secondary border border-border-color/40">
                  <span className="text-[10px] font-bold text-saffron-800 uppercase tracking-wider block">
                    Hindu Calendar (Luni-Solar)
                  </span>
                  <p className="text-sm font-serif font-black text-text-primary mt-1">
                    {conversionResult.hindu}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-bg-secondary border border-border-color/40">
                  <span className="text-[10px] font-bold text-saffron-800 uppercase tracking-wider block">
                    Indian National Saka Calendar
                  </span>
                  <p className="text-sm font-serif font-black text-text-primary mt-1">
                    {conversionResult.saka}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-bg-secondary border border-border-color/40">
                  <span className="text-[10px] font-bold text-saffron-800 uppercase tracking-wider block">
                    Tamil Calendar (Solar)
                  </span>
                  <p className="text-sm font-serif font-black text-text-primary mt-1">
                    {conversionResult.tamil}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-bg-secondary border border-border-color/40">
                  <span className="text-[10px] font-bold text-saffron-800 uppercase tracking-wider block">
                    Malayalam Kollavarsham
                  </span>
                  <p className="text-sm font-serif font-black text-text-primary mt-1">
                    {conversionResult.malayalam}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-bg-secondary border border-border-color/40 sm:col-span-2">
                  <span className="text-[10px] font-bold text-saffron-800 uppercase tracking-wider block">
                    Bengali Bongabdo Calendar
                  </span>
                  <p className="text-sm font-serif font-black text-text-primary mt-1">
                    {conversionResult.bengali}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Tab 2: Regional to Gregorian */
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                Calendar System
              </label>
              <select
                value={calendarSystem}
                onChange={(e) => setCalendarSystem(e.target.value)}
                className="px-3 py-2.5 rounded-xl border border-border-color bg-bg-primary text-text-primary text-xs font-bold focus:outline-none focus:ring-1 focus:ring-saffron-900"
              >
                <option value="hindu">Hindu (Vikram Samvat)</option>
                <option value="saka">Indian National (Saka)</option>
                <option value="tamil">Tamil Calendar</option>
                <option value="malayalam">Malayalam Calendar</option>
                <option value="bengali">Bengali Calendar</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                Year
              </label>
              <input
                type="number"
                value={regYear}
                onChange={(e) => setRegYear(Number(e.target.value))}
                className="px-3 py-2 rounded-xl border border-border-color bg-bg-primary text-text-primary text-xs focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                Month
              </label>
              <select
                value={regMonthIdx}
                onChange={(e) => setRegMonthIdx(Number(e.target.value))}
                className="px-3 py-2.5 rounded-xl border border-border-color bg-bg-primary text-text-primary text-xs focus:outline-none"
              >
                {getMonthList().map((m, idx) => (
                  <option key={idx} value={idx}>{m}</option>
                ))}
              </select>
            </div>

            {calendarSystem === 'hindu' && (
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                  Paksha
                </label>
                <select
                  value={regPaksha}
                  onChange={(e) => setRegPaksha(e.target.value)}
                  className="px-3 py-2.5 rounded-xl border border-border-color bg-bg-primary text-text-primary text-xs focus:outline-none"
                >
                  <option value="Shukla">Shukla (Waxing)</option>
                  <option value="Krishna">Krishna (Waning)</option>
                </select>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                {calendarSystem === 'hindu' ? 'Tithi Number (1-15)' : 'Day of Month (1-31)'}
              </label>
              <input
                type="number"
                min="1"
                max={calendarSystem === 'hindu' ? 15 : 31}
                value={regDay}
                onChange={(e) => setRegDay(Number(e.target.value))}
                className="px-3 py-2 rounded-xl border border-border-color bg-bg-primary text-text-primary text-xs focus:outline-none"
              />
            </div>
          </div>

          <button
            onClick={handleRegConvert}
            className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-saffron-900 text-gold text-sm font-bold shadow-md hover:bg-saffron-850 hover:shadow-lg transition-all duration-200"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Convert to Gregorian</span>
          </button>

          {gregResult && (
            <div className="p-4 rounded-2xl bg-bg-secondary border border-border-color text-center">
              <span className="text-[10px] font-bold text-saffron-800 uppercase tracking-wider block">
                Calculated Gregorian Date
              </span>
              <p className="text-base font-serif font-black text-saffron-900 mt-1">
                {gregResult}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
