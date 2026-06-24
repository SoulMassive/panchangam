import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { usePanchang } from '../context/PanchangContext';
import { 
  ALL_FESTIVALS, 
  getFestivalsForYear, 
  getUpcomingFestivals 
} from '../utils/data/festivalDB';
import { ALL_DEITIES } from '../utils/data/deityDB';
import { 
  Search, 
  Filter, 
  Sparkles, 
  Calendar, 
  BookOpen, 
  Clock, 
  ArrowRight, 
  ListOrdered, 
  MapPin, 
  UserCheck, 
  CheckSquare, 
  Compass, 
  Activity,
  Heart,
  TrendingUp,
  Printer,
  ChevronDown
} from 'lucide-react';
import { FestivalCard } from '../components/festivals/FestivalCard';
import DeityCard from '../components/festivals/DeityCard';
import PilgrimMap from '../components/festivals/PilgrimMap';
import PujaVidhi from '../components/festivals/PujaVidhi';
import CountdownBadge from '../components/festivals/CountdownBadge';

export default function FestivalsPage() {
  const { festivalType = 'hindu' } = useParams();
  const { language, selectedCity } = usePanchang();
  const navigate = useNavigate();

  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [searchQuery, setSearchQuery] = useState('');
  const [monthFilter, setMonthFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date'); // date, name, popularity

  // State for specific page features
  const [activePuja, setActivePuja] = useState('ganesh');
  const [tamilScriptToggle, setTamilScriptToggle] = useState(false);

  // Sync route param with tab selection
  const tabs = [
    { id: 'top-10', label: 'Top 10 Festivals', labelHi: 'शीर्ष 10 त्योहार' },
    { id: 'hindu', label: 'Hindu Festivals', labelHi: 'हिन्दू त्योहार' },
    { id: 'tamil', label: 'Tamil Festivals', labelHi: 'तमिल त्योहार' },
    { id: 'malayalam', label: 'Malayalam Festivals', labelHi: 'मलयालम त्योहार' },
    { id: 'sankranti', label: 'Sankranti transits', labelHi: 'संक्रांति त्योहार' },
    { id: 'dashavatara', label: 'Dashavatara', labelHi: 'दशावतार' },
    { id: 'navdurga', label: 'Navdurga', labelHi: 'नवदुर्गा' },
    { id: 'puja-vidhi', label: 'Puja Vidhi', labelHi: 'पूजा विधि' },
    { id: 'hindu-deities', label: 'Hindu Deities', labelHi: 'हिन्दू देवी-देवता' },
    { id: 'regional-deities', label: 'Regional Deities', labelHi: 'क्षेत्रीय देवी-देवता' },
    { id: 'gurus-saints', label: 'Gurus & Saints', labelHi: 'गुरु और संत' },
    { id: 'pilgrim-places', label: 'Pilgrimage Places', labelHi: 'तीर्थ स्थल' },
    { id: 'vishnu-avatara', label: '24 Vishnu Avatars', labelHi: '24 विष्णु अवतार' },
  ];

  // Helper to resolve dates for the current year
  const getCalculatedFestivals = () => {
    const list = getFestivalsForYear(selectedYear, selectedCity.lat, selectedCity.lng);
    return list.map(f => {
      // Find days remaining from today
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const fDate = new Date(f.date);
      fDate.setHours(0, 0, 0, 0);
      const diffTime = fDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return {
        ...f,
        daysRemaining: diffDays >= 0 ? diffDays : null
      };
    });
  };

  const currentYearFestivals = getCalculatedFestivals();

  // Dynamic filter lists
  const monthsList = [
    { value: 'all', label: 'All Months' },
    { value: 0, label: 'January' },
    { value: 1, label: 'February' },
    { value: 2, label: 'March' },
    { value: 3, label: 'April' },
    { value: 4, label: 'May' },
    { value: 5, label: 'June' },
    { value: 6, label: 'July' },
    { value: 7, label: 'August' },
    { value: 8, label: 'September' },
    { value: 9, label: 'October' },
    { value: 10, label: 'November' },
    { value: 11, label: 'December' },
  ];

  // =========================================================================
  // VIEW RENDERING LOGIC
  // =========================================================================

  const renderTop10View = () => {
    // 10 most celebrated: diwali, holi, shardiya_navratri, ganesh_chaturthi, krishna_janmashtami, maha_shivratri, ram_navami, durga_puja, makar_sankranti, rath_yatra
    const top10Ids = [
      'diwali', 'holi', 'shardiya_navratri', 'ganesh_chaturthi', 
      'krishna_janmashtami', 'maha_shivratri', 'ram_navami', 
      'durga_puja', 'makar_sankranti', 'rath_yatra'
    ];

    let list = top10Ids.map((id, index) => {
      const fest = currentYearFestivals.find(f => f.id === id);
      return fest ? { ...fest, rank: index + 1 } : null;
    }).filter(Boolean);

    // Apply Filters
    if (monthFilter !== 'all') {
      list = list.filter(f => f.date && f.date.getMonth() === parseInt(monthFilter));
    }
    if (regionFilter !== 'all') {
      list = list.filter(f => f.region === 'all' || f.region.toLowerCase().includes(regionFilter.toLowerCase()));
    }

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-br from-[#FFF8E1] to-[#FFF3E0] border border-[#FFD54F]/30 p-5 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-serif font-black text-base text-amber-900 flex items-center gap-1.5">
              <ListOrdered className="w-5 h-5 text-amber-700" />
              Ranked Top 10 Sacred Hindu Festivals
            </h3>
            <p className="text-[11px] text-amber-800">
              The ten most celebrated national and regional festivals computed dynamically for year {selectedYear}.
            </p>
          </div>
          {/* Year selector */}
          <select 
            value={selectedYear} 
            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
            className="px-3 py-1.5 rounded-xl border border-border-color bg-white text-text-primary text-xs font-bold focus:outline-none"
          >
            {[2024, 2025, 2026, 2027, 2028, 2029, 2030].map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 items-center">
          <select 
            value={monthFilter} 
            onChange={(e) => setMonthFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-border-color bg-card-bg text-text-primary text-xs font-semibold focus:outline-none"
          >
            {monthsList.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
          </select>

          <select 
            value={regionFilter} 
            onChange={(e) => setRegionFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-border-color bg-card-bg text-text-primary text-xs font-semibold focus:outline-none"
          >
            <option value="all">All Regions</option>
            <option value="North">North India</option>
            <option value="South">South India</option>
            <option value="East">East India</option>
          </select>
        </div>

        {/* List of cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {list.map((fest) => (
            <div key={fest.id} className="relative">
              {/* Rank Badge */}
              <span className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-saffron-900 text-gold font-black flex items-center justify-center shadow-lg border border-gold z-20 text-xs">
                #{fest.rank}
              </span>
              <FestivalCard
                id={fest.id}
                name={fest.name}
                nameHi={fest.nameHi}
                date={fest.date}
                tithi={fest.dateRule?.tithi ? `${fest.dateRule.paksha} Paksha, Tithi ${fest.dateRule.tithi}` : "Solar Transit"}
                description={fest.significance}
                category={fest.category}
                daysRemaining={fest.daysRemaining}
                onClick={() => navigate(`/festivals/hindu/${fest.id}`)}
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderCompleteAtoZView = () => {
    let list = [...currentYearFestivals];

    // Search filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      list = list.filter(f => 
        f.name.toLowerCase().includes(q) || 
        f.nameHi.includes(q) || 
        (f.alternateNames && f.alternateNames.some(alt => alt.toLowerCase().includes(q)))
      );
    }

    // Month filter
    if (monthFilter !== 'all') {
      list = list.filter(f => f.date && f.date.getMonth() === parseInt(monthFilter));
    }

    // Category Type filter
    if (typeFilter !== 'all') {
      list = list.filter(f => f.category === typeFilter);
    }

    // Region filter
    if (regionFilter !== 'all') {
      list = list.filter(f => f.region === 'all' || f.region.toLowerCase().includes(regionFilter.toLowerCase()));
    }

    // Sorting
    if (sortBy === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'date') {
      list.sort((a, b) => new Date(a.date) - new Date(b.date));
    }

    return (
      <div className="space-y-6">
        {/* Search & Filter Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border-color/30 pb-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-text-secondary/50" />
            <input
              type="text"
              placeholder="Search complete A-Z database..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-border-color bg-card-bg text-text-primary text-xs focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select 
              value={monthFilter} 
              onChange={(e) => setMonthFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-xl border border-border-color bg-card-bg text-text-primary text-xs focus:outline-none"
            >
              {monthsList.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
            </select>

            <select 
              value={typeFilter} 
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-xl border border-border-color bg-card-bg text-text-primary text-xs focus:outline-none"
            >
              <option value="all">All Types</option>
              <option value="major">Major Festivals</option>
              <option value="regional">Regional Festivals</option>
              <option value="vrat">Vrats / Fasts</option>
              <option value="sankranti">Sankranti transits</option>
            </select>

            <select 
              value={regionFilter} 
              onChange={(e) => setRegionFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-xl border border-border-color bg-card-bg text-text-primary text-xs focus:outline-none"
            >
              <option value="all">All Regions</option>
              <option value="North">North India</option>
              <option value="South">South India</option>
              <option value="East">East India</option>
            </select>

            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="px-2.5 py-1.5 rounded-xl border border-border-color bg-card-bg text-text-primary text-xs font-semibold focus:outline-none"
            >
              <option value="date">Sort: Date</option>
              <option value="name">Sort: Alphabetical</option>
            </select>
          </div>
        </div>

        {/* Master Database Table */}
        <div className="overflow-x-auto bg-card-bg border border-border-color rounded-2xl shadow-sm">
          <table className="w-full text-left text-xs divide-y divide-border-color/30">
            <thead className="bg-bg-secondary font-bold text-text-secondary">
              <tr>
                <th className="p-4">Festival Name</th>
                <th className="p-4">Date ({selectedYear})</th>
                <th className="p-4">Tithi / Transit Rule</th>
                <th className="p-4">Region</th>
                <th className="p-4">Type</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-color/20 text-text-primary">
              {list.map((fest, idx) => {
                const dateStr = fest.date
                  ? fest.date.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', { day: 'numeric', month: 'short', weekday: 'short' })
                  : "Solar Calculations";
                return (
                  <tr key={idx} className="hover:bg-bg-secondary/40 transition-colors">
                    <td className="p-4 font-bold text-saffron-900">
                      {language === 'hi' ? fest.nameHi : fest.name}
                      {fest.alternateNames && fest.alternateNames.length > 0 && (
                        <span className="block text-[10px] text-text-secondary/50 font-normal italic">
                          ({fest.alternateNames[0]})
                        </span>
                      )}
                    </td>
                    <td className="p-4 font-mono">{dateStr}</td>
                    <td className="p-4">
                      {fest.dateRule?.type === 'tithi'
                        ? `${fest.dateRule.month} ${fest.dateRule.paksha} Paksha Tithi ${fest.dateRule.tithi}`
                        : "Solar Transit"}
                    </td>
                    <td className="p-4 uppercase text-[10px] font-semibold">{fest.region}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${
                        fest.category === 'major' ? 'bg-orange-500/10 text-orange-700' :
                        fest.category === 'vrat' ? 'bg-blue-500/10 text-blue-700' :
                        fest.category === 'ekadashi' ? 'bg-green-500/10 text-green-700' :
                        'bg-purple-500/10 text-purple-700'
                      }`}>
                        {fest.category}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <Link 
                        to={`/festivals/hindu/${fest.id}`} 
                        className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-saffron-900 hover:underline"
                      >
                        Details
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderTamilCalendarView = () => {
    // Tamil specific filter: ids matching tamil list, or region = South
    const tamilFests = currentYearFestivals.filter(f => 
      f.id.includes('pongal') || 
      f.id === 'tamil_new_year' ||
      f.id === 'aadi_perukku' ||
      f.id === 'aadi_pooram' ||
      f.id === 'thaipusam' ||
      f.id === 'panguni_uthiram' ||
      f.id === 'chithirai_festival' ||
      f.id === 'karthigai_deepam' ||
      f.id === 'skanda_sashti'
    );

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-[#4A148C] to-[#7B1FA2] text-white p-6 rounded-3xl shadow-md space-y-3">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <h2 className="text-xl font-serif font-black">Tamil Festival Calendar (தமிழ் விழாக்கள்)</h2>
              <p className="text-xs text-white/80">Traditional solar calendar transitions and major temple festivals in Tamil Nadu.</p>
            </div>
            <button 
              onClick={() => setTamilScriptToggle(!tamilScriptToggle)}
              className="px-3 py-1 bg-white/20 hover:bg-white/30 rounded-xl text-xs font-bold transition-all"
            >
              Toggle Tamil Script
            </button>
          </div>
        </div>

        {/* 4 Days of Pongal special card */}
        <div className="border border-border-color bg-card-bg rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="text-base font-serif font-black text-saffron-900 border-b border-border-color/30 pb-2">
            The 4 Days of Pongal (தைப்பொங்கல்)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { day: 'Day 1: Bhogi', desc: 'Discarding old belongings, cleaning homes, lighting bonfires.', id: 'bhogi_pongal' },
              { day: 'Day 2: Thai Pongal', desc: 'Harvest worship to Surya, outdoor milk-boiling in clay pots.', id: 'thai_pongal' },
              { day: 'Day 3: Mattu Pongal', desc: 'Gratitude to cattle, horn painting, traditional Jallikattu.', id: 'mattu_pongal' },
              { day: 'Day 4: Kanum Pongal', desc: 'Family unions, sisters praying for brothers, outings.', id: 'kanum_pongal' }
            ].map((p, i) => {
              const matching = currentYearFestivals.find(f => f.id === p.id);
              const dateStr = matching?.date
                ? matching.date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' })
                : "Jan 13-16";
              return (
                <div key={i} className="p-4 rounded-2xl bg-bg-secondary border border-border-color/50 space-y-2">
                  <span className="text-[10px] font-black text-purple-700 bg-purple-700/10 px-2 py-0.5 rounded">
                    {dateStr}
                  </span>
                  <h4 className="font-bold text-xs text-text-primary">{p.day}</h4>
                  <p className="text-[10px] text-text-secondary leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Grid of Tamil Festivals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tamilFests.map(fest => (
            <FestivalCard
              key={fest.id}
              id={fest.id}
              name={tamilScriptToggle && fest.id === 'tamil_new_year' ? 'தமிழ்ப்புத்தாண்டு' : fest.name}
              nameHi={fest.nameHi}
              date={fest.date}
              description={fest.significance}
              category={fest.category}
              daysRemaining={fest.daysRemaining}
              onClick={() => navigate(`/festivals/hindu/${fest.id}`)}
            />
          ))}
        </div>
      </div>
    );
  };

  const renderMalayalamCalendarView = () => {
    const malFests = currentYearFestivals.filter(f => 
      f.id === 'onam' || 
      f.id === 'vishu' ||
      f.id === 'thiruvathira' ||
      f.id === 'thrissur_pooram' ||
      f.id === 'attukal_pongala'
    );

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-[#1B5E20] to-[#33691E] text-white p-6 rounded-3xl shadow-md space-y-3">
          <h2 className="text-xl font-serif font-black">Kerala Malayalam Calendar (കേരള ഉത്സവങ്ങൾ)</h2>
          <p className="text-xs text-white/80">Harvest festivals, boat races, and spectacular caparisoned elephant processions in Kerala.</p>
        </div>

        {/* 10 Days of Onam special block */}
        <div className="border border-border-color bg-card-bg rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="text-base font-serif font-black text-saffron-900 border-b border-border-color/30 pb-2">
            The 10 Days of Onam harvest festival (തിരുവോണം)
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
            {[
              { day: 'Day 1: Atham', desc: 'Pookalam begins' },
              { day: 'Day 2: Chithira', desc: 'Home cleaning' },
              { day: 'Day 3: Chodhi', desc: 'Gift shopping' },
              { day: 'Day 4: Vishakam', desc: 'Harvest market' },
              { day: 'Day 5: Anizham', desc: 'Boat race trials' },
              { day: 'Day 6: Thriketa', desc: 'Family meets' },
              { day: 'Day 7: Moolam', desc: 'Small Sadya feasts' },
              { day: 'Day 8: Pooradam', desc: 'Clay pyramid idols' },
              { day: 'Day 9: Uthradom', desc: 'First Onam prep' },
              { day: 'Day 10: Thiruvonam', desc: 'Grand Feast & Dances' },
            ].map((o, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-bg-secondary border border-border-color/40 space-y-1">
                <span className="text-[9px] font-black text-green-700 block">Day {idx + 1}</span>
                <strong className="text-[11px] block text-text-primary">{o.day.split(': ')[1]}</strong>
                <p className="text-[10px] text-text-secondary/80 leading-tight">{o.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* List of Kerala festivals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {malFests.map(fest => (
            <FestivalCard
              key={fest.id}
              id={fest.id}
              name={fest.name}
              nameHi={fest.nameHi}
              date={fest.date}
              description={fest.significance}
              category={fest.category}
              daysRemaining={fest.daysRemaining}
              onClick={() => navigate(`/festivals/hindu/${fest.id}`)}
            />
          ))}
        </div>
      </div>
    );
  };

  const renderSankrantiView = () => {
    const sankrantis = currentYearFestivals.filter(f => f.category === 'sankranti');

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-amber-600 to-orange-700 text-white p-6 rounded-3xl shadow-md space-y-3">
          <h2 className="text-xl font-serif font-black">Sun Sankranti Calendar (12 सूर्य संक्रांति)</h2>
          <p className="text-xs text-white/80">
            Auspicious solar transitions marking the Sun entering a new zodiac sign monthly.
          </p>
        </div>

        {/* Kharmas Warning Banner */}
        <div className="bg-red-500/5 border border-red-500/20 rounded-3xl p-5 text-xs text-text-primary space-y-2">
          <h4 className="font-bold text-red-700 uppercase tracking-wider flex items-center gap-1.5">
            ⚠️ Kharmas/Dhanurmas warning
          </h4>
          <p className="leading-relaxed">
            During Meena Sankranti and Dhanu Sankranti transitions, the Sun enters Pisces and Sagittarius. These periods are astrologically considered inauspicious for major events like marriages, housewarming (Griha Pravesh), or starting new businesses.
          </p>
        </div>

        {/* List of Sankrantis */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sankrantis.map(s => {
            const dateStr = s.date
              ? s.date.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })
              : "";
            return (
              <div 
                key={s.id} 
                className="bg-card-bg border border-border-color rounded-3xl p-5 shadow-xs flex flex-col justify-between h-52 hover:shadow-md transition-shadow relative overflow-hidden"
              >
                <div className="space-y-2">
                  <span className="text-[9px] font-black uppercase text-orange-700 bg-orange-700/10 px-2.5 py-0.5 rounded border border-orange-500/20">
                    Solar Transit
                  </span>
                  <h4 className="text-base font-serif font-black text-saffron-900">{s.name}</h4>
                  <p className="text-[10px] text-text-secondary leading-normal">{s.significance}</p>
                </div>

                <div className="border-t border-border-color/20 pt-3 mt-3 space-y-1.5">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-text-secondary">Transit Date:</span>
                    <strong className="text-text-primary">{dateStr}</strong>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-text-secondary">Punya Kaal:</span>
                    <span className="font-mono font-semibold text-green-700">Auspicious Baths</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderDashavataraView = () => {
    // 10 principal avatars
    const avatars = [
      { id: 'matsya', name: '1. Matsya (Fish)', story: 'Saved Vedas from demon Shankhasura, warned Manu of the great flood.', temple: 'Matsya Temple, Nagalapuram (AP)', symbol: 'Salvation, preservation of knowledge', fest: 'matsya_jayanti' },
      { id: 'kurma', name: '2. Kurma (Tortoise)', story: 'Supported Mount Mandara during Samudra Manthan (Churning of the Ocean).', temple: 'Kurma Temple, Srikakulam (AP)', symbol: 'Stability, patience, balance', fest: 'kurma_jayanti' },
      { id: 'varaha', name: '3. Varaha (Boar)', story: 'Rescued Mother Earth (Bhudevi) from demon Hiranyaksha from cosmic ocean.', temple: 'Srimushnam Temple (TN)', symbol: 'Righteous struggle, extraction', fest: 'varaha_jayanti' },
      { id: 'narasimha', name: '4. Narasimha (Man-Lion)', story: 'Protected devotee Prahlad, killed demon Hiranyakashipu at dusk in a doorway.', temple: 'Ahobilam Temple (AP)', symbol: 'Omipresence, protective wrath', fest: 'narasimha_jayanti' },
      { id: 'vamana', name: '5. Vamana (Dwarf)', story: 'Subdued King Mahabali with three steps, pushing him to netherworld.', temple: 'Vamana Temple, Thrikkakara (Kerala)', symbol: 'Humility conquers ego', fest: 'vamana_jayanti' },
      { id: 'parashurama', name: '6. Parashurama (Warrior Sage)', story: 'Brahmin warrior who eliminated corrupt Kshatriya kings 21 times.', temple: 'Parashurama Temple, Chiplun (MH)', symbol: 'Justice, righteous karma', fest: 'parashurama_jayanti' },
      { id: 'rama', name: '7. Rama (Ideal Prince)', story: 'Rescued Sita, defeated demon Ravana to establish Ramrajya.', temple: 'Ayodhya Ram Mandir (UP)', symbol: 'Duty, morality (Dharma)', fest: 'ram_navami' },
      { id: 'krishna', name: '8. Krishna (Divine Cowherd)', story: 'Destroyed Kansa, guided Pandavas, delivered Bhagavad Gita.', temple: 'Vrindavan / Dwarka', symbol: 'Divine love, cosmic wisdom', fest: 'krishna_janmashtami' },
      { id: 'buddha', name: '9. Buddha (Enlightened Sage)', story: 'Vishnu incarnated to teach non-violence (Ahimsa) and reform society.', temple: 'Bodh Gaya (Bihar)', symbol: 'Compassion, spiritual awakening', fest: 'buddha_purnima' },
      { id: 'kalki', name: '10. Kalki (Future Warrior)', story: 'Will appear at end of Kali Yuga riding white horse to restore Dharma.', temple: 'Sambhal (UP) - Prophesied birth', symbol: 'Cyclical time, ultimate restoration', fest: 'kalki_jayanti' }
    ];

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-amber-900 to-orange-900 text-white p-6 rounded-3xl shadow-md space-y-3 text-center">
          <h2 className="text-xl font-serif font-black">The Ten principal Avatars of Lord Vishnu (दशावतार)</h2>
          <p className="text-xs text-white/80">
            A chronological timeline of Vishnu's incarnations appearing to restore Dharma on Earth.
          </p>
        </div>

        {/* Sequential Timeline Visualization */}
        <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar scroll-smooth">
          {avatars.map((av, idx) => (
            <div key={idx} className="flex-none w-52 bg-card-bg border border-border-color rounded-2xl p-4 shadow-xs text-xs space-y-2">
              <span className="w-5 h-5 rounded-full bg-saffron-900 text-gold font-bold flex items-center justify-center text-[10px]">
                {idx + 1}
              </span>
              <h4 className="font-bold text-saffron-900">{av.name.split('. ')[1]}</h4>
              <p className="text-[10px] text-text-secondary line-clamp-3">{av.story}</p>
            </div>
          ))}
        </div>

        {/* Detailed Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {avatars.map(av => (
            <div 
              key={av.id} 
              className="bg-card-bg border border-border-color rounded-3xl p-5 shadow-xs flex flex-col justify-between gap-4"
            >
              <div className="space-y-3 text-xs">
                <h4 className="text-base font-serif font-black text-saffron-900">{av.name}</h4>
                <p className="text-text-primary leading-relaxed">{av.story}</p>
                
                <div className="grid grid-cols-2 gap-2 text-[10px] bg-bg-secondary p-3 rounded-xl">
                  <div>
                    <span className="font-semibold text-saffron-950">Symbolizes:</span>
                    <p className="text-text-secondary">{av.symbol}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-saffron-950">Key Temple:</span>
                    <p className="text-text-secondary">{av.temple}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-border-color/20 pt-3 flex items-center justify-between text-[10px]">
                <Link to={`/festivals/hindu/${av.fest}`} className="font-black uppercase text-saffron-900 hover:underline">
                  View Festival Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderNavdurgaView = () => {
    const goddesses = [
      { day: 1, name: 'Shailputri', meaning: 'Daughter of Mountains', mount: 'Bull (Nandi)', weapon: 'Trident, Lotus', color: 'Yellow / Red', chakra: 'Muladhara (Root)', bhog: 'Cow\'s ghee', mantra: 'ॐ देवी शैलपुत्र्यै नमः' },
      { day: 2, name: 'Brahmacharini', meaning: 'Practicer of Austerities', mount: 'On foot', weapon: 'Rudraksha mala, Kamandalu', color: 'White / Green', chakra: 'Svadhishthana (Sacral)', bhog: 'Sugar & Fruits', mantra: 'ॐ देवी ब्रह्मचारिण्यै नमः' },
      { day: 3, name: 'Chandraghanta', meaning: 'Half-moon forehead bell', mount: 'Tiger', weapon: '10 weapons', color: 'Grey / Orange', chakra: 'Manipura (Solar Plexus)', bhog: 'Milk sweets', mantra: 'ॐ देवी चन्द्रघण्टायै नमः' },
      { day: 4, name: 'Kushmanda', meaning: 'Creator of cosmic smile', mount: 'Lion', weapon: '8 weapons, rosary, pot', color: 'Orange', chakra: 'Anahata (Heart)', bhog: 'Malpua', mantra: 'ॐ देवी कूष्माण्डायै नमः' },
      { day: 5, name: 'Skandamata', meaning: 'Mother of Skanda (Murugan)', mount: 'Lion', weapon: 'Lotus flower, baby Skanda', color: 'White / Yellow', chakra: 'Vishuddha (Throat)', bhog: 'Banana', mantra: 'ॐ देवी स्कन्दमातायै नमः' },
      { day: 6, name: 'Katyayani', meaning: 'Sage Katyayana\'s daughter', mount: 'Lion', weapon: 'Sword, shield, lotus', color: 'Red', chakra: 'Ajna (Third Eye)', bhog: 'Honey', mantra: 'ॐ देवी कात्यायन्यै नमः' },
      { day: 7, name: 'Kalaratri', meaning: 'Dark destroyer of evil', mount: 'Donkey', weapon: 'Cleaver, iron hook', color: 'Blue / Black', chakra: 'Sahasrara (Crown)', bhog: 'Jaggery', mantra: 'ॐ देवी कालरात्र्यै नमः' },
      { day: 8, name: 'Mahagauri', meaning: 'Extremely radiant white', mount: 'White Bull', weapon: 'Trident, Damru', color: 'White / Pink', chakra: 'Soma Chakra', bhog: 'Coconut', mantra: 'ॐ देवी महागौर्यै नमः' },
      { day: 9, name: 'Siddhidatri', meaning: 'Giver of supernatural powers', mount: 'Lotus / Lion', weapon: 'Mace, discus, conch, lotus', color: 'Purple / Light Blue', chakra: 'Nirvana Chakra', bhog: 'Sesame seeds', mantra: 'ॐ देवी सिद्धिदात्र्यै नमः' }
    ];

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-red-800 to-rose-900 text-white p-6 rounded-3xl shadow-md space-y-3">
          <h2 className="text-xl font-serif font-black">Navdurga — Nine Forms of Goddess Durga (नवदुर्गा)</h2>
          <p className="text-xs text-white/80">
            Worshipped sequentially during the nine nights of Navratri. Each form governs a specific chakra and bhog.
          </p>
        </div>

        {/* Bonus Charts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Colors Chart */}
          <div className="bg-card-bg border border-border-color rounded-3xl p-5 shadow-xs space-y-3 text-xs">
            <h4 className="font-bold text-rose-800 uppercase tracking-wider border-b border-border-color/30 pb-2">
              Navratri 9 Colors Chart
            </h4>
            <div className="space-y-1.5 text-[11px]">
              {goddesses.map(g => (
                <div key={g.day} className="flex justify-between items-center">
                  <span className="text-text-secondary">Day {g.day} ({g.name}):</span>
                  <span className="font-bold text-rose-900">{g.color}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Fasting Foods */}
          <div className="bg-card-bg border border-border-color rounded-3xl p-5 shadow-xs space-y-3 text-xs">
            <h4 className="font-bold text-rose-800 uppercase tracking-wider border-b border-border-color/30 pb-2">
              Fasting Foods Guidelines
            </h4>
            <ul className="list-disc pl-4 space-y-1 text-[11px] text-text-secondary">
              <li>Allowed: Buckwheat (Kuttu), Water chestnut (Singhara) flour, Sago (Sabudana).</li>
              <li>Consumable: Milk, curd, paneer, potatoes, sweet potato, fruits, peanuts.</li>
              <li>Strictly avoid: Table salt (use Sendha salt), grains, onions, garlic, non-veg.</li>
            </ul>
          </div>

          {/* Puja Guide */}
          <div className="bg-card-bg border border-border-color rounded-3xl p-5 shadow-xs space-y-3 text-xs">
            <h4 className="font-bold text-rose-800 uppercase tracking-wider border-b border-border-color/30 pb-2">
              Ghatasthapana & Kanya Puja
            </h4>
            <p className="text-[11px] text-text-secondary leading-relaxed">
              Ghatasthapana is done during Prathama tithi of Navratri by installing a clay pot sown with barley. Kanya Puja is performed on Ashtami or Navami by worshipping 9 young pre-pubescent girls as forms of Durga.
            </p>
          </div>
        </div>

        {/* Goddess List */}
        <div className="space-y-4">
          {goddesses.map(g => (
            <div 
              key={g.day}
              style={{ '--day-color': '#C2185B' }}
              className="navdurga-day-card border border-border-color rounded-3xl p-5 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-6 transition-transform hover:-translate-y-0.5 duration-200"
            >
              <div className="space-y-3 text-xs flex-1">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-rose-800 text-white font-black flex items-center justify-center text-[10px]">
                    {g.day}
                  </span>
                  <h4 className="text-base font-serif font-black text-rose-800">
                    Goddess {g.name}
                  </h4>
                  <span className="text-[10px] text-text-secondary/70 italic">({g.meaning})</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[10px] bg-white/50 p-3 rounded-2xl border border-border-color/20">
                  <div>
                    <span className="font-bold text-rose-900 block">Mount:</span>
                    <span className="text-text-secondary">{g.mount}</span>
                  </div>
                  <div>
                    <span className="font-bold text-rose-900 block">Weapons:</span>
                    <span className="text-text-secondary">{g.weapon}</span>
                  </div>
                  <div>
                    <span className="font-bold text-rose-900 block">Governs Chakra:</span>
                    <span className="text-text-secondary font-semibold">{g.chakra}</span>
                  </div>
                  <div>
                    <span className="font-bold text-rose-900 block">Bhog Offering:</span>
                    <span className="text-text-secondary font-semibold text-amber-800">{g.bhog}</span>
                  </div>
                </div>
              </div>

              {/* Mantra block */}
              <div className="md:w-64 bg-rose-800/5 p-4 rounded-2xl border border-rose-300/10 text-center space-y-1">
                <span className="text-[8.5px] uppercase font-black text-rose-800 tracking-wider">Primary Mantra</span>
                <p className="font-serif text-xs font-bold text-rose-800 italic">"{g.mantra}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderPujaVidhiView = () => {
    const pujas = {
      ganesh: {
        name: 'Lord Ganesha Puja',
        items: ['Ganesha Idol', 'Red hibiscus flowers', '21 blades of Durva grass', 'Modaks', 'Sindoor', 'Sandalwood paste'],
        mantras: ['Om Gam Ganapataye Namah', 'Vakratunda Mahakaya Suryakoti Samaprabha'],
        steps: [
          { title: 'Sankalpa (Vow)', description: 'Take water in palm, pray to Ganesha, state intention and date of puja.' },
          { title: 'Dhyana (Meditation)', description: 'Meditate upon Lord Ganesha, requesting his presence.' },
          { title: 'Avahana (Invocation)', description: 'Invoke life in the idol by chanting mantras and welcoming him.' },
          { title: 'Shodashopachar Offerings', description: 'Offer 16 services including water to wash feet, clothing, sandalwood, flowers, dhoop, deep, modaks naivedya, and tamboola.' },
          { title: 'Aarti', description: 'Wave camphor light and sing "Jai Ganesh Jai Ganesh Deva".' }
        ]
      },
      lakshmi: {
        name: 'Goddess Lakshmi Puja (Diwali)',
        items: ['Lakshmi-Ganesha idol', 'Silver coins', 'Earthen diyas', 'Lotus flowers', 'Rice grains (Akshat)', 'Kalash', 'Mango leaves'],
        mantras: ['Om Shreem Hreem Shreem Mahalakshmyai Namah', 'Om Sri Maha Lakshmyai Namah'],
        steps: [
          { title: 'Kalash Sthapana', description: 'Place mango leaves in copper pot filled with water, put coconut on top.' },
          { title: 'Lakshmi Ganesha Abhishek', description: 'Bathe idols in panchamrit and gangajal, wipe clean and dress.' },
          { title: 'Kuber Puja', description: 'Worship treasury, locker, and wealth coins.' },
          { title: 'Diyotsav (Lamps light)', description: 'Light rows of mustard oil/ghee lamps around the alter.' },
          { title: 'Laxmi Aarti', description: 'Wave light singing "Jai Laxmi Mata" with family.' }
        ]
      },
      shiva: {
        name: 'Lord Shiva Abhishek Vidhi',
        items: ['Shiva Lingam', 'Bilva leaves', 'Raw milk', 'Honey', 'Curd', 'Bhasma (ashes)', 'Dhatura fruit'],
        mantras: ['Om Namah Shivaya', 'Tryambakam Yajamahe Sugandhim Pushtivardhanam'],
        steps: [
          { title: 'Panchamrit Abhishek', description: 'Pour milk, curd, honey, ghee, sugarcane juice sequentially over Shiva Lingam.' },
          { title: 'Bilva Patra Arpan', description: 'Offer 3-leafed Bilva leaves with smooth side down, chanting Om Namah Shivaya.' },
          { title: 'Bhasma Tripundra', description: 'Apply three horizontal stripes of sacred ash on the Lingam and forehead.' },
          { title: 'Aarti', description: 'Wave burning camphor chanting Shiva Stotrams or "Om Jai Shiv Omkara".' }
        ]
      }
    };

    const activeData = pujas[activePuja];

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-[#9F2800] to-[#E64A19] text-white p-6 rounded-3xl shadow-md space-y-3">
          <h2 className="text-xl font-serif font-black">Puja Vidhi & Step-by-Step Procedures</h2>
          <p className="text-xs text-white/80">
            Traditional Shodashopachar puja methods, checklist items, and printable guides for home worship.
          </p>
        </div>

        {/* Puja selector tabs */}
        <div className="flex flex-wrap gap-2">
          {Object.keys(pujas).map(key => (
            <button
              key={key}
              onClick={() => setActivePuja(key)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                activePuja === key 
                  ? 'bg-saffron-900 border-saffron-900 text-gold shadow-md' 
                  : 'bg-card-bg border-border-color text-text-primary hover:bg-bg-secondary'
              }`}
            >
              {pujas[key].name}
            </button>
          ))}
        </div>

        {/* Puja Vidhi Accordion component */}
        {activeData && (
          <PujaVidhi 
            pujaName={activeData.name}
            steps={activeData.steps}
            items={activeData.items}
            mantras={activeData.mantras}
          />
        )}
      </div>
    );
  };

  const renderDeitiesView = (isRegional = false) => {
    const list = ALL_DEITIES.filter(d => 
      isRegional ? d.category === 'regional' : d.category !== 'regional'
    );

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-[#D84315] to-[#E65100] text-white p-6 rounded-3xl shadow-md space-y-2">
          <h2 className="text-xl font-serif font-black">
            {isRegional ? "Regional and Folk Deities" : "Principal Hindu Gods & Goddesses"}
          </h2>
          <p className="text-xs text-white/80">
            {isRegional 
              ? "Discover local guardians and folk deities worshipped with unique regional customs."
              : "A comprehensive guide to the Hindu Trinity, Shakti forms, and major planetary deities."}
          </p>
        </div>

        {/* Grid of Deities */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {list.map(deity => (
            <DeityCard 
              key={deity.id}
              deity={deity}
              onClick={() => navigate(`/gods/${deity.id}`)}
            />
          ))}
        </div>
      </div>
    );
  };

  const renderGurusSaintsView = () => {
    const sages = [
      { name: 'Ved Vyasa', type: 'ancient', life: 'Dvapara Yuga', works: 'Compiled 4 Vedas, Mahabharata, Puranas', teachings: 'Preservation of Vedic wisdom' },
      { name: 'Adi Shankaracharya', type: 'ancient', life: '788-820 CE', works: 'Commentaries on Upanishads, Brahmasutra', teachings: 'Advaita Vedanta (Non-dualism)' },
      { name: 'Mirabai', type: 'bhakti', life: '1498-1547 CE', works: 'Devotional Mira Bhajan hymns', teachings: 'Absolute surrender to Krishna' },
      { name: 'Kabir Das', type: 'bhakti', life: '1398-1518 CE', works: 'Kabir Bijak, Dohas', teachings: 'Formless god, unity of all religions' },
      { name: 'Swami Vivekananda', type: 'modern', life: '1863-1902 CE', works: 'Karma Yoga, Raja Yoga teachings', teachings: 'Practical Vedanta, youth empowerment' },
      { name: 'Shirdi Sai Baba', type: 'modern', life: 'd. 1918 CE', works: 'Sai Satcharitra acts', teachings: 'Shraddha (faith) & Saburi (patience)' },
      { name: 'Guru Nanak Dev', type: 'interfaith', life: '1469-1539 CE', works: 'Japji Sahib compiler', teachings: 'Oneness of Creator, service to mankind' }
    ];

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-amber-800 to-yellow-900 text-white p-6 rounded-3xl shadow-md space-y-2">
          <h2 className="text-xl font-serif font-black">Spiritual Gurus & Saints of India</h2>
          <p className="text-xs text-white/80 font-serif">
            Paying homage to compilers, Bhakti movement poets, and modern self-realized spiritual masters.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sages.map((s, idx) => (
            <div key={idx} className="bg-card-bg border border-border-color rounded-3xl p-5 shadow-xs space-y-3 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-black uppercase bg-amber-900/10 text-amber-900 px-2 py-0.5 rounded border border-amber-300/20">
                  {s.type}
                </span>
                <span className="text-[9px] font-mono text-text-secondary/70">{s.life}</span>
              </div>

              <div className="space-y-1">
                <h4 className="text-base font-serif font-black text-amber-900">{s.name}</h4>
                <p className="text-text-primary leading-relaxed">
                  <strong className="text-text-secondary">Core Teachings:</strong> {s.teachings}
                </p>
              </div>

              <div className="bg-bg-secondary/50 p-2.5 rounded-xl border border-border-color/30 text-[10px] text-text-secondary">
                <strong>Notable Works:</strong> {s.works}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderPilgrimPlacesView = () => {
    return (
      <div className="space-y-6">
        <PilgrimMap />

        {/* Text descriptions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-text-secondary">
          <div className="bg-card-bg border border-border-color rounded-3xl p-5 space-y-3">
            <h4 className="font-serif font-black text-base text-saffron-900 border-b border-border-color/30 pb-2">
              The Holy Char Dham
            </h4>
            <p className="leading-relaxed">
              Established by Adi Shankaracharya, the four major pilgrim spots at the cardinal corners of India: Badrinath (North), Puri (East), Dwarka (West), and Rameshwaram (South). Completing the Char Dham pilgrimage is considered a primary spiritual duty.
            </p>
          </div>
          <div className="bg-card-bg border border-border-color rounded-3xl p-5 space-y-3">
            <h4 className="font-serif font-black text-base text-saffron-900 border-b border-border-color/30 pb-2">
              Pancha Bhuta Stalam
            </h4>
            <p className="leading-relaxed">
              Five ancient temples in South India representing the five physical elements of manifestation under Shiva: Chidambaram (Space), Kalahasti (Air), Tiruvannamalai (Fire), Kanchipuram (Earth), and Tiruvanaikaval (Water).
            </p>
          </div>
        </div>
      </div>
    );
  };

  const render24VishnuAvataraView = () => {
    const list = [
      { id: 1, name: '1. Four Kumaras', yuga: 'Satya Yuga', desc: 'Sanaka, Sanandana, Sanatana, and Sanatkumara who chose celibacy to teach knowledge.' },
      { id: 2, name: '2. Varaha (Boar)', yuga: 'Satya Yuga', desc: 'Rescued the earth Bhudevi from the cosmic ocean by fighting Hiranyaksha.' },
      { id: 3, name: '3. Narada Muni', yuga: 'Satya Yuga', desc: 'Divine travelling sage compiled Narada Bhakti Sutra praising Narayana.' },
      { id: 4, name: '4. Nara-Narayana', yuga: 'Satya Yuga', desc: 'Twin sages who performed severe austerities at Badrinath for world peace.' },
      { id: 5, name: '5. Kapila Muni', yuga: 'Satya Yuga', desc: 'Eminent sage who founded the Samkhya system of philosophy.' },
      { id: 6, name: '6. Dattatreya', yuga: 'Satya Yuga', desc: 'Tri-faced avatar representing the unified energy of Brahma, Vishnu, and Shiva.' },
      { id: 7, name: '7. Yajna', yuga: 'Satya Yuga', desc: 'The lord of sacrificial fire who held up the order during Manu reigns.' },
      { id: 8, name: '8. King Rishabha', yuga: 'Satya Yuga', desc: 'Spiritual teacher, father of Emperor Bharata, associated with Jain Tirthankara origins.' },
      { id: 9, name: '9. King Prithu', yuga: 'Satya Yuga', desc: 'The first sovereign king who milked the Earth goddess to yield crops and grains.' },
      { id: 10, name: '10. Matsya (Fish)', yuga: 'Satya Yuga', desc: 'Saved Vedas and Manu from the primordial flood.' },
      { id: 11, name: '11. Kurma (Tortoise)', yuga: 'Satya Yuga', desc: 'Supported Mount Mandara on back during the cosmic churning.' },
      { id: 12, name: '12. Dhanvantari', yuga: 'Satya Yuga', desc: 'Divine physician who emerged with the pot of Amrit and delivered Ayurveda.' },
      { id: 13, name: '13. Mohini', yuga: 'Satya Yuga', desc: 'Supreme enchantress who tricked demons to distribute Amrit to the Devas.' },
      { id: 14, name: '14. Narasimha (Man-Lion)', yuga: 'Satya Yuga', desc: 'Slayed demon Hiranyakashipu in a doorway to save devotee Prahlad.' },
      { id: 15, name: '15. Vamana (Dwarf)', yuga: 'Treta Yuga', desc: 'Subdued the proud King Mahabali with three paces.' },
      { id: 16, name: '16. Parashurama', yuga: 'Treta Yuga', desc: 'Axe warrior who rid the world of corrupt militaristic dynasties.' },
      { id: 17, name: '17. Veda Vyasa', yuga: 'Treta Yuga', desc: 'Compiler of the unified Veda into four sections, author of Puranas.' },
      { id: 18, name: '18. Lord Rama', yuga: 'Treta Yuga', desc: 'The ideal king of Ayodhya representing Maryada.' },
      { id: 19, name: '19. Balarama', yuga: 'Dvapara Yuga', desc: 'Elder brother of Krishna carrying the plow, representing strength.' },
      { id: 20, name: '20. Lord Krishna', yuga: 'Dvapara Yuga', desc: 'The complete avatar who delivered the Bhagavad Gita.' },
      { id: 21, name: '21. Buddha', yuga: 'Kali Yuga', desc: 'Preached Ahimsa and middle-path logic to reform society.' },
      { id: 22, name: '22. Kalki (Future)', yuga: 'Kali Yuga', desc: 'Will appear at end of cycle riding a white horse.' },
      { id: 23, name: '23. Hayagriva', yuga: 'Satya Yuga', desc: 'Horse-headed form of Vishnu who rescued the Vedas from demons.' },
      { id: 24, name: '24. Hamsa (Swan)', yuga: 'Satya Yuga', desc: 'Swan form who resolved the questions of Brahma\'s mind-born sons.' }
    ];

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-[#1A237E] to-[#283593] text-white p-6 rounded-3xl shadow-md space-y-2">
          <h2 className="text-xl font-serif font-black">The 24 Avatars of Lord Vishnu</h2>
          <p className="text-xs text-white/80">
            A comprehensive catalog of all 24 incarnations of Vishnu mentioned in the Srimad Bhagavatam.
          </p>
        </div>

        {/* Evolution Theory Note */}
        <div className="bg-blue-500/5 border border-blue-500/20 rounded-3xl p-5 text-xs text-text-secondary leading-relaxed space-y-1">
          <h4 className="font-bold text-blue-900 uppercase tracking-wider">Evolutionary Biology Connection</h4>
          <p>
            Philosophers point out that the sequential order of Vishnu's avatars mirrors the scientific theory of organic evolution: starting from aquatic life (Matsya), transitioning to amphibians (Kurma), land animals (Varaha), half-human (Narasimha), dwarf-human (Vamana), warrior-human (Parashurama), social-leader (Rama), and philosophical-intellectual (Krishna).
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {list.map(av => (
            <div key={av.id} className="bg-card-bg border border-border-color rounded-3xl p-5 shadow-xs flex flex-col justify-between h-48 hover:shadow-md transition-shadow">
              <div className="space-y-2 text-xs">
                <span className="text-[9px] font-black uppercase text-blue-800 bg-blue-800/10 px-2 py-0.5 rounded">
                  {av.yuga}
                </span>
                <h4 className="text-sm font-bold text-text-primary">{av.name}</h4>
                <p className="text-[10px] text-text-secondary leading-relaxed line-clamp-3">{av.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch (festivalType) {
      case 'top-10':
        return renderTop10View();
      case 'tamil':
        return renderTamilCalendarView();
      case 'malayalam':
        return renderMalayalamCalendarView();
      case 'sankranti':
        return renderSankrantiView();
      case 'dashavatara':
        return renderDashavataraView();
      case 'navdurga':
        return renderNavdurgaView();
      case 'puja-vidhi':
        return renderPujaVidhiView();
      case 'hindu-deities':
        return renderDeitiesView(false);
      case 'regional-deities':
        return renderDeitiesView(true);
      case 'gurus-saints':
        return renderGurusSaintsView();
      case 'pilgrim-places':
        return renderPilgrimPlacesView();
      case 'vishnu-avatara':
        return render24VishnuAvataraView();
      case 'hindu':
      default:
        return renderCompleteAtoZView();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans space-y-6">
      
      {/* Top Header Block */}
      <div className="border-b border-border-color/30 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-black text-saffron-900 tracking-tight">
            Festivals & Almanac Portal
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Discover sacred dates, regional fasts, pujas, and deity lineages calculated dynamically.
          </p>
        </div>
      </div>

      {/* Main Tab Navigation Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Column: Tab switcher (Desktop sidebar, mobile dropdown) */}
        <div className="lg:col-span-1 space-y-4">
          <div className="hidden lg:block bg-card-bg border border-border-color rounded-3xl p-4 shadow-sm space-y-1">
            <span className="text-[10px] uppercase font-black tracking-wider text-text-secondary/60 px-3 pb-2 block border-b border-border-color/20">
              Festivals Categories
            </span>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setSearchQuery('');
                  setMonthFilter('all');
                  setRegionFilter('all');
                  setTypeFilter('all');
                  navigate(`/festivals/${tab.id}`);
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  festivalType === tab.id
                    ? 'bg-saffron-900 text-gold shadow-xs'
                    : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary'
                }`}
              >
                {language === 'hi' ? tab.labelHi : tab.label}
              </button>
            ))}
          </div>

          {/* Mobile Tab Dropdown */}
          <div className="lg:hidden relative">
            <select
              value={festivalType}
              onChange={(e) => navigate(`/festivals/${e.target.value}`)}
              className="w-full px-4 py-3 rounded-2xl border border-border-color bg-card-bg text-text-primary text-xs font-bold focus:outline-none"
            >
              {tabs.map(t => (
                <option key={t.id} value={t.id}>
                  {language === 'hi' ? t.labelHi : t.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Right 3 Columns: Active Tab Content */}
        <div className="lg:col-span-3 min-h-[500px]">
          {renderContent()}
        </div>

      </div>

    </div>
  );
}
