import React, { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { usePanchang } from '../context/PanchangContext';
import { getDailyPanchang, formatDecimalHours, monthNames } from '../utils/calculations/panchangCalc';
import { 
  getChoghadiyaSlots, 
  getHoraSlots, 
  getInauspiciousSlots, 
  getAbhijitMuhuratTimes, 
  getBrahmaMuhuratTimes, 
  getPanchakaDetails, 
  getLagnaTable, 
  getGowriPanchangam, 
  getJainPachchakkhan, 
  getAuspiciousYogas, 
  calculateMuhuratScore,
  getScoreBadgeColor
} from '../utils/calculations/muhurat';
import { cities, searchCities } from '../utils/cityData';

// Shared Components
import ChoghadiyaStrip from '../components/muhurat/ChoghadiyaStrip';
import TimingBar from '../components/muhurat/TimingBar';
import CountdownTimer from '../components/muhurat/CountdownTimer';
import MuhuratResultCard from '../components/muhurat/MuhuratResultCard';
import MuhuratSearchForm from '../components/muhurat/MuhuratSearchForm';
import PurposeSelector from '../components/muhurat/PurposeSelector';
import WeeklyMuhuratTable from '../components/muhurat/WeeklyMuhuratTable';

import { 
  Search, MapPin, Globe, Sparkles, BookOpen, Clock, Printer, 
  Heart, Home as HomeIcon, Key, Car, Briefcase, GraduationCap, 
  Plane, Activity, AlertTriangle, CheckCircle2, Zap, ArrowRight, 
  ChevronDown, ChevronUp 
} from 'lucide-react';

export default function MuhuratPages() {
  const { muhuratType: paramType } = useParams();
  const location = useLocation();
  const { selectedCity, setSelectedCity, language, setLanguage } = usePanchang();
  
  // Resolve active Muhurat Type
  const getActiveType = () => {
    if (paramType) return paramType;
    const path = location.pathname;
    if (path.includes('choghadiya')) return 'choghadiya';
    if (path.includes('hora')) return 'hora';
    if (path.includes('vivah')) return 'vivah';
    if (path.includes('griha-pravesh')) return 'griha-pravesh';
    return 'choghadiya';
  };

  const muhuratType = getActiveType();

  // Date and view states
  const [date, setDate] = useState(new Date());
  const [dateStr, setDateStr] = useState(new Date().toISOString().split('T')[0]);
  const [weeklyView, setWeeklyView] = useState(false);

  // Search results state
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searchSubmitted, setSearchSubmitted] = useState(false);
  const [searchPurpose, setSearchPurpose] = useState('marriage');

  // Panchang calculations for active date
  const [panchang, setPanchang] = useState(null);

  // City Search dropdown state
  const [cityQuery, setCityQuery] = useState('');
  const [cityResults, setCityResults] = useState([]);
  const [showCityDrop, setShowCityDrop] = useState(false);

  useEffect(() => {
    let activeDate = new Date(dateStr);
    if (isNaN(activeDate.getTime())) {
      activeDate = new Date();
    }
    setDate(activeDate);
    const lat = selectedCity?.lat ?? 28.6139;
    const lng = selectedCity?.lng ?? 77.2090;
    const data = getDailyPanchang(activeDate, lat, lng, 5.5);
    setPanchang(data);
  }, [dateStr, selectedCity]);

  if (!panchang) {
    return (
      <div className="w-full text-center py-12 font-sans text-xs font-bold animate-pulse text-saffron-900">
        Aligning Planetary Orbits...
      </div>
    );
  }

  const handleCitySearch = (e) => {
    const val = e.target.value;
    setCityQuery(val);
    if (val.trim()) {
      setCityResults(searchCities(val));
      setShowCityDrop(true);
    } else {
      setCityResults([]);
      setShowCityDrop(false);
    }
  };

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setCityQuery('');
    setShowCityDrop(false);
  };

  const handleSearchSubmit = (params) => {
    setSearching(true);
    setSearchSubmitted(true);
    
    // Simulate high-precision database search over date range
    setTimeout(() => {
      const list = [];
      const start = new Date(params.fromDate);
      const span = Math.floor((params.toDate - params.fromDate) / (24 * 60 * 60 * 1000));
      
      for (let i = 0; i <= Math.min(span, 30); i++) {
        const d = new Date(start);
        d.setDate(d.getDate() + i);
        const p = getDailyPanchang(d, params.city.lat, params.city.lng, 5.5);

        // Filter exclusions
        if (params.excludeKharmas && (p.monthIndex === 8 || p.monthIndex === 11)) {
          continue; // skip Kharmas
        }

        // Calculate score
        const score = calculateMuhuratScore({
          tithi: p.tithi.num,
          nakshatra: p.nakshatra.name,
          lagna: "Taurus", // Mocked active lagna
          yoga: p.yoga.name,
          weekday: p.weekday,
          hasRahuKaal: false,
          hasBhadra: p.karana.name.includes("Bhadra")
        });

        let purposeText = searchPurpose.toUpperCase().replace('_', ' ');

        list.push({
          date: d,
          tithi: `${p.tithi.name} (${p.tithi.paksha})`,
          nakshatra: p.nakshatra.name,
          lagna: "Taurus (Fixed)",
          startTime: formatDecimalHours(p.sunrise + 1.5),
          endTime: formatDecimalHours(p.sunrise + 3.5),
          duration: "2h 00m",
          score,
          purpose: purposeText,
          reason: `Formed during auspicious ${p.nakshatra.name} nakshatra and positive ${p.tithi.name} tithi. Highly favorable for launching or registrations.`,
          avoidPeriods: [
            `Rahu Kaal: ${formatDecimalHours(p.sunrise + 4.5)} to ${formatDecimalHours(p.sunrise + 6.0)}`
          ]
        });
      }

      setSearchResults(list.sort((a,b) => b.score - a.score));
      setSearching(false);
    }, 1000);
  };

  const getMuhuratTitle = () => {
    const titles = {
      choghadiya: 'Choghadiya Muhurat Table',
      hora: 'Shubha Hora (Planetary Hours)',
      vivah: 'Marriage (Vivah) Muhurat Finder',
      'griha-pravesh': 'Griha Pravesh Muhurat Finder',
      'property-purchase': 'Property Purchase Muhurat',
      'vehicle-purchase': 'Vehicle Purchase Muhurat',
      'lagna-table': 'Daily Lagna Ascendant Table',
      'gowri-panchangam': 'Gowri Panchangam Table',
      'jain-pachchakkhan': 'Jain Pachchakkhan Vow Timings',
      'rahu-kala': 'Rahu Kala, Yamaganda & Gulika',
      'auspicious-yoga': 'Auspicious Planetary Yogas',
      'panchaka-rahita': 'Panchaka Rahita & Warnings',
      'abhijit-muhurat': 'Abhijit Muhurat Timings',
      'do-ghati-muhurat': 'Do Ghati Auspicious Muhurats',
      'shubha-dates': 'Shubha Dates Master Finder'
    };
    return titles[muhuratType] || 'Planetary Muhurat';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6 font-sans">
      
      {/* 1. Header Hero Panel */}
      <div className="bg-gradient-to-r from-saffron-900 to-amber-800 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-widest text-gold font-bold bg-white/10 px-3 py-1 rounded-full">
            Muhurat Engine
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-gold leading-tight">
            {getMuhuratTitle()}
          </h1>
          <p className="text-xs text-cream-200/90 max-w-2xl">
            Calculated for {selectedCity?.name || "New Delhi"}, {selectedCity?.country || "India"} on {date.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Global settings */}
        <div className="flex items-center gap-3 shrink-0 print:hidden">
          <button
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition-all"
          >
            <Globe className="w-4 h-4 text-gold" />
            <span>{language === 'en' ? 'हिन्दी में' : 'English'}</span>
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-gold text-saffron-950 hover:bg-gold/90 text-xs font-bold transition-all shadow-md"
          >
            <Printer className="w-4 h-4" />
            <span>Print Page</span>
          </button>
        </div>
      </div>

      {/* 2. Compact Active Choghadiya Strip */}
      <ChoghadiyaStrip />

      {/* 3. Date and City Control Bar */}
      <div className="bg-card-bg border border-border-color rounded-3xl p-4 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 print:hidden text-xs">
        
        {/* City Input Selector */}
        <div className="flex items-center space-x-3 w-full md:w-auto relative">
          <div className="p-2 rounded-xl bg-saffron-900/10 text-saffron-900">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="flex flex-col flex-1 md:flex-initial">
            <span className="text-[9px] uppercase font-bold text-text-secondary">Location</span>
            <input
              type="text"
              placeholder={`${selectedCity?.name || "New Delhi"}, ${selectedCity?.country || "India"}`}
              value={cityQuery}
              onChange={handleCitySearch}
              className="bg-transparent font-bold text-text-primary focus:outline-none placeholder:text-text-primary"
            />

            {showCityDrop && cityResults.length > 0 && (
              <div className="absolute top-12 left-0 w-64 bg-card-bg border border-border-color rounded-2xl shadow-xl z-50 p-2 space-y-1">
                {cityResults.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => handleCitySelect(c)}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-saffron-900/10 rounded-xl transition-colors font-medium text-text-primary flex justify-between"
                  >
                    <span>{c.name}, {c.state}</span>
                    <span className="text-[10px] text-text-secondary/70">{c.country}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Date Selector input */}
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <div className="p-2 rounded-xl bg-saffron-900/10 text-saffron-900">
            <Clock className="w-4 h-4" />
          </div>
          <div className="flex flex-col w-full md:w-auto">
            <span className="text-[9px] uppercase font-bold text-text-secondary">Select Date</span>
            <input
              type="date"
              value={dateStr}
              onChange={(e) => setDateStr(e.target.value)}
              className="bg-transparent font-bold text-text-primary focus:outline-none"
            />
          </div>
        </div>

        {/* Weekly View toggle if applicable */}
        {['choghadiya', 'hora', 'rahu-kala'].includes(muhuratType) && (
          <div className="flex bg-bg-secondary border border-border-color rounded-full p-1 text-xs font-bold">
            <button
              onClick={() => setWeeklyView(false)}
              className={`px-4 py-1.5 rounded-full transition-all ${!weeklyView ? 'bg-saffron-900 text-white shadow-xs' : 'text-text-secondary'}`}
            >
              Daily View
            </button>
            <button
              onClick={() => setWeeklyView(true)}
              className={`px-4 py-1.5 rounded-full transition-all ${weeklyView ? 'bg-saffron-900 text-white shadow-xs' : 'text-text-secondary'}`}
            >
              Weekly Forecast
            </button>
          </div>
        )}
      </div>

      {/* 4. Render Active Muhurat Tab Layouts */}
      <div className="space-y-6">
        
        {/* Weekly View Override */}
        {weeklyView && ['choghadiya', 'hora', 'rahu-kala'].includes(muhuratType) ? (
          <WeeklyMuhuratTable 
            date={date} 
            type={muhuratType === 'rahu-kala' ? 'rahu' : muhuratType} 
            language={language} 
          />
        ) : (
          <>
            {/* 1. CHOGHADIYA VIEW */}
            {muhuratType === 'choghadiya' && (
              <div className="space-y-6">
                <ChoghadiyaView sunrise={panchang.sunrise} sunset={panchang.sunset} weekday={panchang.weekday} language={language} />
              </div>
            )}

            {/* 2. SHUBHA HORA VIEW */}
            {muhuratType === 'hora' && (
              <HoraView sunrise={panchang.sunrise} sunset={panchang.sunset} weekday={panchang.weekday} language={language} />
            )}

            {/* 3. WEDDING / GRIHA / PROPERTY / VEHICLE SEARCH PAGES */}
            {['vivah', 'griha-pravesh', 'property-purchase', 'vehicle-purchase', 'shubha-dates'].includes(muhuratType) && (
              <div className="space-y-6">
                {muhuratType === 'shubha-dates' && (
                  <PurposeSelector selectedPurpose={searchPurpose} onSelect={setSearchPurpose} />
                )}

                <MuhuratSearchForm 
                  purpose={muhuratType === 'shubha-dates' ? searchPurpose.replace('_', ' ') : getMuhuratTitle()} 
                  onSubmit={handleSearchSubmit} 
                  loading={searching} 
                />

                {searchSubmitted && (
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-text-primary">
                      {searchResults.length} Auspicious Dates Found
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {searchResults.map((r, idx) => (
                        <MuhuratResultCard key={idx} {...r} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 4. LAGNA TABLE VIEW */}
            {muhuratType === 'lagna-table' && (
              <LagnaView date={date} lat={selectedCity?.lat ?? 28.6139} lng={selectedCity?.lng ?? 77.2090} tzOffset={5.5} language={language} />
            )}

            {/* 5. GOWRI PANCHANGAM VIEW */}
            {muhuratType === 'gowri-panchangam' && (
              <GowriView sunrise={panchang.sunrise} sunset={panchang.sunset} weekday={panchang.weekday} language={language} />
            )}

            {/* 6. JAIN PACHCHAKKHAN */}
            {muhuratType === 'jain-pachchakkhan' && (
              <JainView sunrise={panchang.sunrise} sunset={panchang.sunset} language={language} />
            )}

            {/* 7. RAHU KALA DETAILS PAGE */}
            {muhuratType === 'rahu-kala' && (
              <RahuKalaView sunrise={panchang.sunrise} sunset={panchang.sunset} weekday={panchang.weekday} language={language} />
            )}

            {/* 8. AUSPICIOUS PLANETARY YOGAS */}
            {muhuratType === 'auspicious-yoga' && (
              <AuspiciousYogasView date={date} panchang={panchang} language={language} />
            )}

            {/* 9. PANCHAKA RAHITA */}
            {muhuratType === 'panchaka-rahita' && (
              <PanchakaView date={date} language={language} />
            )}

            {/* 10. ABHIJIT MUHURAT */}
            {muhuratType === 'abhijit-muhurat' && (
              <AbhijitView sunrise={panchang.sunrise} sunset={panchang.sunset} weekday={panchang.weekday} language={language} />
            )}

            {/* 11. DO GHATI MUHURAT */}
            {muhuratType === 'do-ghati-muhurat' && (
              <DoGhatiView sunrise={panchang.sunrise} sunset={panchang.sunset} language={language} />
            )}
          </>
        )}

      </div>

      {/* 5. Footer: System Explanation & FAQ Section */}
      <div className="bg-card-bg border border-border-color rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="border-b border-border-color/30 pb-4">
          <h3 className="text-lg font-serif font-black text-text-primary">
            Auspicious Muhurat Guidelines
          </h3>
          <p className="text-xs text-text-secondary mt-1">
            Understanding electional astrology rules for successfully executing events.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-text-secondary leading-relaxed">
          <div className="space-y-3">
            <h4 className="font-serif font-black text-sm text-saffron-900 flex items-center gap-1.5">
              <BookOpen className="w-4.5 h-4.5" />
              Significance of Muhurat
            </h4>
            <p>
              Muhurat is the electional branch of Vedic Astrology (Muhurtha Shastra) that locates the most favorable alignment 
              of cosmic forces at a particular moment. Executing actions during an auspicious Muhurat aligns the individual 
              vibrations with solar, lunar, and planetary wavelengths, maximizing success and minimizing hurdles.
            </p>
            <p>
              While daily Muhurats like Abhijit and Choghadiya are great for immediate day-to-day decisions, macro-events 
              like weddings (Vivah) and entering new homes (Griha Pravesh) require meticulous calculations evaluating the 
              absence of astrological doshas (Bhadra, Kharmas, Adhik Maas, and eclipse cycles).
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-serif font-black text-sm text-saffron-900 flex items-center gap-1.5">
              <AlertTriangle className="w-4.5 h-4.5" />
              Dos and Don'ts
            </h4>
            <p>
              <strong>Do:</strong> Use Abhijit Muhurat for starting general business deals, purchases, and signing contracts.
              Worship Lord Ganesha before commencing any Muhurat ritual.
            </p>
            <p>
              <strong>Don't:</strong> Commencing any new financial transaction, signing registries, or buying assets during active
              Rahu Kaal windows is strictly forbidden. Wednesdays are not recommended for Abhijit Muhurat.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

// ============================================================================
// SUB-PAGE RENDER PLOTS
// ============================================================================

// 1. Choghadiya View
function ChoghadiyaView({ sunrise, sunset, weekday, language }) {
  const slots = getChoghadiyaSlots(sunrise, sunset, weekday);
  
  return (
    <div className="space-y-6">
      <TimingBar slots={slots.day} title="Day Choghadiya Timeline" labelField="name" language={language} />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Day Table */}
        <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm">
          <h3 className="font-serif font-black text-sm text-saffron-900 border-b border-border-color/30 pb-3 mb-4 flex items-center gap-2">
            <Zap className="w-4.5 h-4.5" />
            Day Choghadiya (Sunrise to Sunset)
          </h3>
          <div className="space-y-2">
            {slots.day.map((s, idx) => (
              <div key={idx} className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${s.color}`}>
                <div className="flex flex-col">
                  <span className="text-xs font-black">{language === 'hi' ? s.nameHi : s.name}</span>
                  <span className="text-[10px] opacity-80 tabular-nums">
                    {formatDecimalHours(s.start)} - {formatDecimalHours(s.end)} ({s.planet})
                  </span>
                </div>
                <span className="text-[8px] font-black px-2 py-0.5 rounded-full uppercase bg-black/5">
                  {s.type === 'Good' ? 'Auspicious' : s.type === 'Neutral' ? 'Neutral' : 'Avoid'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Night Table */}
        <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm">
          <h3 className="font-serif font-black text-sm text-blue-800 border-b border-border-color/30 pb-3 mb-4 flex items-center gap-2">
            <Clock className="w-4.5 h-4.5" />
            Night Choghadiya (Sunset to Next Sunrise)
          </h3>
          <div className="space-y-2">
            {slots.night.map((s, idx) => (
              <div key={idx} className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${s.color}`}>
                <div className="flex flex-col">
                  <span className="text-xs font-black">{language === 'hi' ? s.nameHi : s.name}</span>
                  <span className="text-[10px] opacity-80 tabular-nums">
                    {formatDecimalHours(s.start)} - {formatDecimalHours(s.end)} ({s.planet})
                  </span>
                </div>
                <span className="text-[8px] font-black px-2 py-0.5 rounded-full uppercase bg-black/5">
                  {s.type === 'Good' ? 'Auspicious' : s.type === 'Neutral' ? 'Neutral' : 'Avoid'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. Hora View
function HoraView({ sunrise, sunset, weekday, language }) {
  const slots = getHoraSlots(sunrise, sunset, weekday);

  const getPlanetBadgeColor = (planet) => {
    const p = planet.toLowerCase();
    if (p.includes('jupiter')) return 'bg-yellow-500/10 text-yellow-800 border-yellow-300';
    if (p.includes('venus')) return 'bg-pink-500/10 text-pink-800 border-pink-300';
    if (p.includes('mercury')) return 'bg-teal-500/10 text-teal-800 border-teal-300';
    if (p.includes('moon')) return 'bg-blue-500/10 text-blue-800 border-blue-300';
    if (p.includes('sun')) return 'bg-amber-500/10 text-amber-800 border-amber-300';
    return 'bg-neutral-500/10 text-neutral-800 border-neutral-300'; // Mars/Saturn
  };

  const renderHoraTable = (horas, title) => (
    <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
      <h3 className="font-serif font-black text-sm text-text-primary border-b border-border-color/30 pb-3">
        {title}
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="text-text-secondary/70 uppercase tracking-wider border-b border-border-color">
              <th className="p-3">Hour</th>
              <th className="p-3">Time Slot</th>
              <th className="p-3">Planet Lord</th>
              <th className="p-3">Best Activities</th>
            </tr>
          </thead>
          <tbody>
            {horas.map((h, idx) => (
              <tr key={idx} className="hover:bg-bg-secondary/40 transition-colors">
                <td className="p-3 font-bold">Hour {h.hour}</td>
                <td className="p-3 font-mono tabular-nums">{formatDecimalHours(h.start)} - {formatDecimalHours(h.end)}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${getPlanetBadgeColor(h.planet)}`}>
                    {language === 'hi' ? h.planetHi : h.planet}
                  </span>
                </td>
                <td className="p-3 text-text-secondary">{h.goodFor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      {renderHoraTable(slots.day, "Day Planetary Horas")}
      {renderHoraTable(slots.night, "Night Planetary Horas")}
    </div>
  );
}

// 4. Lagna View
function LagnaView({ date, lat, lng, tzOffset, language }) {
  const lagnas = getLagnaTable(date, lat, lng, tzOffset);

  return (
    <div className="bg-card-bg border border-border-color rounded-3xl p-5 sm:p-6 shadow-sm space-y-6">
      <div className="border-b border-border-color/30 pb-3 flex justify-between items-center">
        <h3 className="font-serif font-black text-sm text-text-primary flex items-center gap-2">
          <BookOpen className="w-4.5 h-4.5 text-saffron-900" />
          Rising Lagna (Ascendant) Windows
        </h3>
        <span className="text-[10px] bg-saffron-900/10 text-saffron-900 px-3 py-1 rounded-full font-bold">
          Calculates approx every 2 hours
        </span>
      </div>

      <div className="overflow-x-auto border border-border-color rounded-2xl">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-bg-secondary text-text-secondary/70 uppercase font-bold">
              <th className="p-3">Sign Symbol</th>
              <th className="p-3">Ascendant Sign (Sanskrit)</th>
              <th className="p-3">Time Slot</th>
              <th className="p-3">Sign Element / Nature</th>
            </tr>
          </thead>
          <tbody>
            {lagnas.map((l, idx) => (
              <tr key={idx} className="hover:bg-bg-secondary/40 transition-colors">
                <td className="p-3 text-lg font-bold">{l.symbol}</td>
                <td className="p-3 font-serif font-black">{language === 'hi' ? l.hi : `${l.sa} (${l.en})`}</td>
                <td className="p-3 font-mono tabular-nums">{formatDecimalHours(l.start)} - {formatDecimalHours(l.end)}</td>
                <td className="p-3 text-text-secondary font-medium">{l.element} Element / {l.nature} sign</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 5. Gowri Panchangam View
function GowriView({ sunrise, sunset, weekday, language }) {
  const slots = getGowriPanchangam(sunrise, sunset, weekday);

  return (
    <div className="bg-card-bg border border-border-color rounded-3xl p-5 sm:p-6 shadow-sm space-y-6">
      <TimingBar slots={slots} title="Gowri Panchangam Timeline" labelField="name" language={language} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {slots.map((s, idx) => (
          <div key={idx} className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 ${s.color}`}>
            <div className="space-y-1 text-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider block opacity-75">Slot {idx + 1}</span>
              <h4 className="font-serif font-black text-sm">{language === 'hi' ? s.name : `${s.name} (${s.ta})`}</h4>
              <p className="text-[10px] opacity-90">{formatDecimalHours(s.start)} - {formatDecimalHours(s.end)}</p>
            </div>
            <span className="bg-black/5 font-black uppercase text-[8px] tracking-widest px-2 py-0.5 rounded self-start">
              {s.quality}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// 6. Jain Pachchakkhan View
function JainView({ sunrise, sunset, language }) {
  const vows = getJainPachchakkhan(sunrise, sunset);

  return (
    <div className="bg-card-bg border border-border-color rounded-3xl p-5 sm:p-6 shadow-sm space-y-6">
      <div className="border-b border-border-color/30 pb-3">
        <h3 className="font-serif font-black text-sm text-text-primary">
          Jain Pachchakkhan Pratikraman Vow Windows
        </h3>
        <p className="text-[10px] text-text-secondary">
          Daily resolution timings adjusted precisely based on local sunrise and sunset coordinates.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {vows.map((v, idx) => (
          <div key={idx} className="p-4 rounded-2xl bg-bg-secondary border border-border-color/30 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-serif font-black text-sm text-saffron-900">{v.type}</span>
              <span className="bg-saffron-50 px-2 py-0.5 rounded text-[9px] uppercase font-bold text-text-secondary">{v.timing}</span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">{v.vow}</p>
            <div className="pt-2 border-t border-border-color/20 text-[9px] font-mono font-bold text-text-primary tabular-nums">
              🕒 Window: {formatDecimalHours(v.start)} - {formatDecimalHours(v.end)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 7. Rahu Kala View
function RahuKalaView({ sunrise, sunset, weekday, language }) {
  const slots = getInauspiciousSlots(sunrise, sunset, weekday);

  const activeTime = new Date().getHours() + new Date().getMinutes() / 60;
  const isRahuActive = activeTime >= slots.rahu.start && activeTime < slots.rahu.end;

  return (
    <div className="space-y-6">
      {/* Active Warning Banner */}
      {isRahuActive && (
        <div className="p-4 bg-red-600 text-white rounded-2xl flex items-center gap-3 animate-pulse shadow-md font-bold text-xs">
          <AlertTriangle className="w-5 h-5" />
          <span>Warning: Rahu Kala is currently active. Avoid commencing any auspicious work.</span>
        </div>
      )}

      {/* Main Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
        
        {/* Rahu Kala */}
        <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-3">
          <span className="bg-red-500/10 text-red-650 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">Inauspicious</span>
          <h3 className="font-serif font-black text-sm text-text-primary">Rahu Kala</h3>
          <p className="text-text-secondary leading-relaxed">
            Period ruled by Rahu. Considered highly unfavorable for all starts, registrations, and signings.
          </p>
          <div className="pt-3 border-t border-border-color/20 flex justify-between items-center">
            <span className="font-bold text-red-650 font-mono text-xs">{formatDecimalHours(slots.rahu.start)} - {formatDecimalHours(slots.rahu.end)}</span>
            <CountdownTimer targetTime={slots.rahu.start} label="Starts in" />
          </div>
        </div>

        {/* Yamaganda */}
        <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-3">
          <span className="bg-red-500/10 text-red-650 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">Inauspicious</span>
          <h3 className="font-serif font-black text-sm text-text-primary">Yamaganda Kaal</h3>
          <p className="text-text-secondary leading-relaxed">
            Period ruled by Yama (Ketu). Actions taken during this block are believed to face ultimate failure.
          </p>
          <div className="pt-3 border-t border-border-color/20 flex justify-between items-center">
            <span className="font-bold text-red-650 font-mono text-xs">{formatDecimalHours(slots.yamaganda.start)} - {formatDecimalHours(slots.yamaganda.end)}</span>
            <CountdownTimer targetTime={slots.yamaganda.start} label="Starts in" />
          </div>
        </div>

        {/* Gulika */}
        <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-3">
          <span className="bg-amber-500/10 text-amber-800 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">Neutral/Delay</span>
          <h3 className="font-serif font-black text-sm text-text-primary">Gulika Kaal</h3>
          <p className="text-text-secondary leading-relaxed">
            Period ruled by Shani. Believed to delay results of actions. Favorable only for long-term investments.
          </p>
          <div className="pt-3 border-t border-border-color/20 flex justify-between items-center">
            <span className="font-bold text-amber-800 font-mono text-xs">{formatDecimalHours(slots.gulika.start)} - {formatDecimalHours(slots.gulika.end)}</span>
            <CountdownTimer targetTime={slots.gulika.start} label="Starts in" />
          </div>
        </div>

      </div>
    </div>
  );
}

// 8. Auspicious Yogas View
function AuspiciousYogasView({ date, panchang, language }) {
  const yogas = getAuspiciousYogas(date, panchang.tithi.name, panchang.nakshatra.name);

  return (
    <div className="bg-card-bg border border-border-color rounded-3xl p-5 sm:p-6 shadow-sm space-y-6">
      <div className="border-b border-border-color/30 pb-3 flex justify-between items-center">
        <h3 className="font-serif font-black text-sm text-text-primary">
          Auspicious Yogas Active Today
        </h3>
        <span className="text-[10px] bg-emerald-600/10 text-emerald-800 px-3 py-1 rounded-full font-bold">
          Calculates combinational alignments
        </span>
      </div>

      {yogas.length === 0 ? (
        <div className="text-center py-6 text-xs text-text-secondary italic">
          No special combinational yogas (Amrit/Sarvartha) active on this day.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {yogas.map((y, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-bg-secondary border border-border-color/30 space-y-2 border-l-4 border-l-emerald-600">
              <h4 className="font-serif font-black text-sm text-emerald-850">{language === 'hi' ? y.nameHi : y.name}</h4>
              <p className="text-xs text-text-secondary leading-relaxed">{y.significance}</p>
              <div className="pt-2 border-t border-border-color/20 text-[9px] font-bold text-saffron-900 uppercase">
                ✨ Best For: {y.bestFor}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// 9. Panchaka View
function PanchakaView({ date, language }) {
  const p = getPanchakaDetails(date);

  return (
    <div className="bg-card-bg border border-border-color rounded-3xl p-5 sm:p-6 shadow-sm space-y-6">
      {p.active ? (
        <div className="p-4 bg-red-650 text-white rounded-2xl flex items-center gap-3 animate-pulse shadow-md font-bold text-xs">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <div>
            <strong className="block font-black text-sm">Panchaka is Currently Active ({language === 'hi' ? p.typeHi : p.type})</strong>
            <p className="text-[10px] mt-0.5 opacity-90">{p.risk}</p>
          </div>
        </div>
      ) : (
        <div className="p-4 bg-emerald-650 text-white rounded-2xl flex items-center gap-3 shadow-md font-bold text-xs">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <div>
            <strong className="block font-black text-sm">No Active Panchaka Dosha</strong>
            <p className="text-[10px] mt-0.5 opacity-90">Moon is in a safe sidereal zodiac zone. Standard activities are favorable.</p>
          </div>
        </div>
      )}

      {/* Avoid instructions */}
      <div className="p-4 rounded-2xl bg-bg-secondary border border-border-color text-xs space-y-2 text-text-secondary">
        <h4 className="font-bold text-text-primary uppercase tracking-wider">What to avoid during Panchaka:</h4>
        <ul className="list-disc pl-4 space-y-1">
          <li>Starting journeys in the southern direction.</li>
          <li>Buying, manufacturing, or repairing beds and mattresses.</li>
          <li>Constructing or repairing roofs (house ceilings).</li>
          <li>Gathering fuel, firewood, or flammable materials.</li>
          <li>Performing last rites (funerals) without special purification offerings.</li>
        </ul>
      </div>
    </div>
  );
}

// 10. Abhijit View
function AbhijitView({ sunrise, sunset, weekday, language }) {
  const times = getAbhijitMuhuratTimes(sunrise, sunset);
  const isWednesday = weekday === 3;

  return (
    <div className="bg-card-bg border border-border-color rounded-3xl p-5 sm:p-6 shadow-sm space-y-6">
      
      {isWednesday && (
        <div className="p-4 bg-orange-600 text-white rounded-2xl flex items-center gap-3 shadow-md font-bold text-xs">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <div>
            <strong className="block font-black text-sm">Wednesday Warning</strong>
            <p className="text-[10px] mt-0.5 opacity-90">Abhijit Muhurat is not recommended on Wednesdays due to conflicts with the ruling Nakshatra.</p>
          </div>
        </div>
      )}

      <div className="p-6 rounded-3xl bg-bg-secondary border border-border-color text-center space-y-3">
        <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-[9px] uppercase font-bold tracking-widest">Auspicious Midday Window</span>
        <h3 className="font-serif font-black text-lg text-text-primary">Today's Abhijit Muhurat</h3>
        <p className="text-xl font-bold font-mono text-saffron-900 tabular-nums">
          {formatDecimalHours(times.start)} - {formatDecimalHours(times.end)}
        </p>
        <p className="text-xs text-text-secondary">
          Duration: 48 minutes (midday solar noon junction)
        </p>
      </div>
    </div>
  );
}

// 11. Do Ghati View
function DoGhatiView({ sunrise, sunset, language }) {
  const abhijit = getAbhijitMuhuratTimes(sunrise, sunset);
  const brahma = getBrahmaMuhuratTimes(sunrise);

  const slots = [
    { name: "Brahma Muhurat", timing: `${formatDecimalHours(brahma.start)} - ${formatDecimalHours(brahma.end)}`, significance: "Study, meditation, chanting, waking up.", quality: "Excellent" },
    { name: "Abhijit Muhurat", timing: `${formatDecimalHours(abhijit.start)} - ${formatDecimalHours(abhijit.end)}`, significance: "All important beginnings, transactions, travelling.", quality: "Good" },
    { name: "Vijaya Muhurat", timing: `${formatDecimalHours(sunset - 1.0)} - ${formatDecimalHours(sunset - 0.2)}`, significance: "Conquering competition, starting lawsuits, travel.", quality: "Good" },
    { name: "Godhuli Muhurat", timing: `${formatDecimalHours(sunset - 0.2)} - ${formatDecimalHours(sunset + 0.2)}`, significance: "Favorable for weddings and prayers in specific regions.", quality: "Average" },
    { name: "Nishita Kaal", timing: `${formatDecimalHours(sunrise + 18.0)} - ${formatDecimalHours(sunrise + 18.8)}`, significance: "Spiritual meditation, midnight prayers, Shiva worship.", quality: "Spiritual" }
  ];

  return (
    <div className="bg-card-bg border border-border-color rounded-3xl p-5 sm:p-6 shadow-sm space-y-6">
      <div className="border-b border-border-color/30 pb-3">
        <h3 className="font-serif font-black text-sm text-text-primary">
          Do Ghati (48-Minute) Timings
        </h3>
        <p className="text-[10px] text-text-secondary">
          Highly specialized daily time windows spanning exactly 2 Ghatis (48 minutes) each.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {slots.map((s, idx) => (
          <div key={idx} className="p-4 rounded-2xl bg-bg-secondary border border-border-color/30 space-y-2">
            <div className="flex justify-between items-center text-xs font-serif font-black">
              <span className="text-saffron-900">{s.name}</span>
              <span className="text-[9px] font-sans font-bold bg-saffron-50 px-2 py-0.5 rounded uppercase tracking-wider">{s.quality}</span>
            </div>
            <p className="text-xs text-text-secondary">{s.significance}</p>
            <div className="pt-2 border-t border-border-color/20 text-[10px] font-bold font-mono text-text-primary tabular-nums">
              🕒 Active: {s.timing}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
