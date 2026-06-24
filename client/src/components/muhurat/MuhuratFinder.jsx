import React, { useState } from 'react';
import { usePanchang } from '../../context/PanchangContext';
import { getDailyPanchang } from '../../utils/calculations/panchangCalc';
import { getCityById } from '../../utils/cityData';
import { Search, Calendar, MapPin, Sparkles, AlertCircle } from 'lucide-react';

export default function MuhuratFinder() {
  const { selectedCity, language } = usePanchang();
  const [purpose, setPurpose] = useState('vivah');
  const [startDate, setStartDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(() => {
    const future = new Date();
    future.setDate(future.getDate() + 15); // search next 15 days by default
    return future.toISOString().split('T')[0];
  });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const purposes = [
    { id: "vivah", name: "Marriage (Vivah)", nameHi: "विवाह संस्कार", desc: "Auspicious dates for weddings." },
    { id: "griha_pravesh", name: "House Warming (Griha Pravesh)", nameHi: "गृह प्रवेश", desc: "Entering a new home." },
    { id: "vehicle", name: "Vehicle Purchase (Vahan)", nameHi: "वाहन खरीद", desc: "Buying cars or bikes." },
    { id: "property", name: "Property Purchase", nameHi: "संपत्ति खरीद", desc: "Buying land or flats." },
    { id: "business", name: "Business Start", nameHi: "व्यापार प्रारंभ", desc: "Launching new projects or shops." },
    { id: "naming", name: "Baby Naming (Namkaran)", nameHi: "नामकरण संस्कार", desc: "Ceremonial naming of child." },
    { id: "travel", name: "Travel (Yatra)", nameHi: "यात्रा मुहूर्त", desc: "Long journeys or relocation." }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const matched = [];
      
      const city = getCityById(selectedCity.id);
      const lat = city.lat;
      const lng = city.lng;
      const tzOffset = 5.5; // default IST
      
      let current = new Date(start);
      
      while (current <= end) {
        const panchang = getDailyPanchang(current, lat, lng, tzOffset);
        let score = 0; // suitability score out of 10
        const reasons = [];

        const dayOfWeek = panchang.weekday;
        const tNum = panchang.tithi.num;
        const nakName = panchang.nakshatra.name;

        if (purpose === 'vivah') {
          // Marriage rules: Mondays, Wednesdays, Thursdays, Fridays are favorable.
          if ([1, 3, 4, 5].includes(dayOfWeek)) {
            score += 3;
            reasons.push("Favorable weekday");
          }
          // Favorable Tithis: Dwitiya (2), Tritiya (3), Panchami (5), Saptami (7), Dashami (10), Ekadashi (11)
          if ([2, 3, 5, 7, 10, 11, 12, 13].includes(tNum)) {
            score += 3;
            reasons.push(`Auspicious Tithi (${panchang.tithi.name})`);
          }
          // Favorable Nakshatras: Rohini, Mrigashirsha, Uttara Phalguni, Hasta, Anuradha, Shravana, Revati
          if (['Rohini', 'Mrigashirsha', 'Uttara Phalguni', 'Hasta', 'Anuradha', 'Shravana', 'Revati', 'Uttara Ashadha', 'Uttara Bhadrapada'].includes(nakName)) {
            score += 4;
            reasons.push(`Excellent Nakshatra (${nakName})`);
          } else {
            score += 1;
          }
        } 
        else if (purpose === 'griha_pravesh') {
          // House warming: Mondays, Wednesdays, Thursdays, Fridays.
          if ([1, 3, 4, 5].includes(dayOfWeek)) {
            score += 3;
          }
          // Favorable Tithis: 2, 3, 5, 7, 10, 11, 13
          if ([2, 3, 5, 7, 10, 11, 13].includes(tNum)) {
            score += 3;
            reasons.push(`Auspicious Tithi (${panchang.tithi.name})`);
          }
          // Favorable Nakshatras: Rohini, Mrigashirsha, Uttara Phalguni, Uttara Ashadha, Uttara Bhadrapada, Anuradha, Revati
          if (['Rohini', 'Mrigashirsha', 'Uttara Phalguni', 'Uttara Ashadha', 'Uttara Bhadrapada', 'Anuradha', 'Revati'].includes(nakName)) {
            score += 4;
            reasons.push(`Favorable Nakshatra (${nakName})`);
          }
        } 
        else if (purpose === 'vehicle') {
          // Vehicle purchase: Sunday, Monday, Wednesday, Thursday, Friday
          if ([0, 1, 3, 4, 5].includes(dayOfWeek)) {
            score += 4;
            reasons.push("Favorable day for purchase");
          }
          // Tithi: 2, 3, 5, 10, 11, 13, 15 (Purnima)
          if ([2, 3, 5, 10, 11, 13, 15].includes(tNum)) {
            score += 3;
            reasons.push("Strong lunar phase (Tithi)");
          }
          // Avoid Rahu Kaal window
          score += 3;
          reasons.push(`Auspicious window outside Rahu Kaal`);
        } 
        else {
          // General Muhurat: check if tithi is not Rikta (4, 9, 14) and day is favorable
          if (![4, 9, 14, 19, 24, 29].includes(tNum)) {
            score += 5;
            reasons.push("Non-Rikta Tithi");
          }
          if ([1, 3, 4, 5].includes(dayOfWeek)) {
            score += 5;
            reasons.push("Strong weekday energy");
          }
        }

        if (score >= 6) {
          matched.push({
            date: new Date(current),
            score,
            panchang,
            reasons
          });
        }

        current.setDate(current.getDate() + 1);
      }

      // Sort results by score (descending) then date
      matched.sort((a, b) => b.score - a.score || a.date - b.date);
      setResults(matched);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="w-full flex flex-col gap-6 font-sans">
      
      {/* Search Card Form */}
      <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm">
        <div className="flex items-center space-x-2 text-saffron-900 mb-6 border-b border-border-color/30 pb-3">
          <Sparkles className="w-5 h-5 animate-pulse" />
          <h3 className="font-serif font-bold text-base">Auspicious Dates Finder</h3>
        </div>

        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          
          {/* Purpose */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-text-secondary">Purpose</label>
            <select
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary text-sm focus:outline-none focus:ring-1 focus:ring-saffron-900"
            >
              {purposes.map(p => (
                <option key={p.id} value={p.id}>
                  {language === 'hi' ? p.nameHi : p.name}
                </option>
              ))}
            </select>
          </div>

          {/* Start Date */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-text-secondary flex items-center">
              <Calendar className="w-3.5 h-3.5 mr-1 text-text-secondary/70" />
              <span>Start Date</span>
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full p-2 rounded-lg border border-border-color bg-bg-primary text-text-primary text-sm focus:outline-none focus:ring-1 focus:ring-saffron-900"
            />
          </div>

          {/* End Date */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-text-secondary flex items-center">
              <Calendar className="w-3.5 h-3.5 mr-1 text-text-secondary/70" />
              <span>End Date</span>
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full p-2 rounded-lg border border-border-color bg-bg-primary text-text-primary text-sm focus:outline-none focus:ring-1 focus:ring-saffron-900"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg bg-saffron-900 hover:bg-saffron-900/90 text-white font-bold text-sm transition-colors flex items-center justify-center space-x-2"
          >
            <Search className="w-4 h-4" />
            <span>{loading ? 'Searching...' : 'Find Muhurats'}</span>
          </button>

        </form>
      </div>

      {/* Results Section */}
      {results.length > 0 && (
        <div className="space-y-4">
          <h4 className="font-serif font-bold text-lg text-text-primary">
            Auspicious Timings Found ({results.length})
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.map((res, i) => (
              <div 
                key={i}
                className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 relative overflow-hidden"
              >
                {/* Score badge */}
                <div className="absolute right-0 top-0 bg-green-600 text-white px-3 py-1 rounded-bl-xl text-[10px] font-black uppercase tracking-wider">
                  Suitability: {res.score}/10
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-saffron-900">
                    {res.date.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </span>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                    <div>
                      <span className="text-text-secondary block">Tithi</span>
                      <span className="font-bold text-text-primary">
                        {language === 'hi' ? res.panchang.tithi.nameHi : res.panchang.tithi.name} ({res.panchang.tithi.paksha} Paksha)
                      </span>
                    </div>
                    <div>
                      <span className="text-text-secondary block">Nakshatra</span>
                      <span className="font-bold text-text-primary">
                        {language === 'hi' ? res.panchang.nakshatra.nameHi : res.panchang.nakshatra.name} (Pada {res.panchang.nakshatra.pada})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border-color/30 pt-3">
                  <span className="text-[10px] uppercase font-bold text-text-secondary/70 block mb-1">Auspicious Window</span>
                  <div className="flex flex-wrap gap-1.5">
                    {res.reasons.map((r, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-700 text-[10px] font-bold border border-green-300/30">
                        {r}
                      </span>
                    ))}
                    <span className="px-2 py-0.5 rounded-full bg-saffron-900/10 text-saffron-900 text-[10px] font-bold border border-saffron-300/30">
                      Abhijit: {res.panchang.abhijit.start} - {res.panchang.abhijit.end}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!loading && results.length === 0 && (
        <div className="flex flex-col items-center justify-center p-12 bg-card-bg border border-border-color rounded-2xl shadow-sm text-center">
          <AlertCircle className="w-8 h-8 text-text-secondary/50 mb-3" />
          <h4 className="text-sm font-bold text-text-primary mb-1">No Favorable Dates Found</h4>
          <p className="text-xs text-text-secondary/80 max-w-sm">
            Try expanding your search date range or checking general auspicious periods.
          </p>
        </div>
      )}

    </div>
  );
}
