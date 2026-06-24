import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePanchang } from '../context/PanchangContext';
import { 
  getFestivalBySlug, 
  getFestivalsForYear, 
  getUpcomingFestivals, 
  ALL_FESTIVALS 
} from '../utils/data/festivalDB';
import { getDailyPanchang } from '../utils/calculations/panchangCalc';
import { 
  Share2, 
  CalendarPlus, 
  Copy, 
  Printer, 
  Calendar, 
  BookOpen, 
  Bookmark, 
  ArrowLeft, 
  Info,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import PujaVidhi from '../components/festivals/PujaVidhi';

export default function FestivalDetailPage() {
  const { slug } = useParams();
  const { language, selectedCity } = usePanchang();
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [festivalData, setFestivalData] = useState(null);
  const [calculatedDate, setCalculatedDate] = useState(null);
  const [panchangDetails, setPanchangDetails] = useState(null);
  const [upcoming, setUpcoming] = useState([]);
  const [copied, setCopied] = useState(false);

  // Fetch base festival data
  useEffect(() => {
    const data = getFestivalBySlug(slug);
    setFestivalData(data);
  }, [slug]);

  // Calculate dynamic date and panchang data for the selected year
  useEffect(() => {
    if (!festivalData) return;

    // Search for this festival in the selected year
    const fests = getFestivalsForYear(selectedYear, selectedCity.lat, selectedCity.lng);
    const target = fests.find(f => f.id === festivalData.id);

    if (target && target.date) {
      setCalculatedDate(target.date);
      
      // Calculate panchang for that specific day
      try {
        const panData = getDailyPanchang(target.date, selectedCity.lat, selectedCity.lng);
        setPanchangDetails(panData);
      } catch (e) {
        console.error("Error calculating panchang for festival date", e);
      }
    } else {
      // Fallback: If not found, guess a solar month date or look around
      setCalculatedDate(null);
      setPanchangDetails(null);
    }
  }, [festivalData, selectedYear, selectedCity]);

  // Get upcoming festivals for sidebar
  useEffect(() => {
    const list = getUpcomingFestivals(new Date(), 5, selectedCity.lat, selectedCity.lng);
    setUpcoming(list);
  }, [selectedCity]);

  if (!festivalData) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold font-serif text-text-primary">Festival Not Found</h2>
        <p className="text-xs text-text-secondary">The festival you are looking for does not exist in our database.</p>
        <Link to="/festivals" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-saffron-900 text-gold text-xs font-bold shadow-md">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Festivals</span>
        </Link>
      </div>
    );
  }

  const title = language === 'hi' ? festivalData.nameHi || festivalData.name : festivalData.name;
  const desc = language === 'hi' ? festivalData.descriptionHi || festivalData.significance : festivalData.significance;

  const displayDateStr = calculatedDate
    ? calculatedDate.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      })
    : "Date Calculation Pending";

  const nextYearDate = () => {
    const fests = getFestivalsForYear(selectedYear + 1, selectedCity.lat, selectedCity.lng);
    const target = fests.find(f => f.id === festivalData.id);
    return target && target.date
      ? target.date.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })
      : "Pending calculations";
  };

  // Social Share Handlers
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(`Discover details of ${title} (${displayDateStr}) on the Hindu Panchang portal: ` + window.location.href);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleShareFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');
  };

  const handleShareX = () => {
    const text = encodeURIComponent(`Learn more about ${title} celebrated on ${displayDateStr}:`);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(window.location.href)}`, '_blank');
  };

  const handleAddToCalendar = () => {
    const start = calculatedDate ? calculatedDate.toISOString().replace(/-|:|\.\d\d\d/g, "") : new Date().toISOString().replace(/-|:|\.\d\d\d/g, "");
    const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start}/${start}&details=${encodeURIComponent(desc)}&sf=true&output=xml`;
    window.open(gCalUrl, '_blank');
  };

  // Get related festivals (same category or same deity)
  const relatedFestivals = ALL_FESTIVALS
    .filter(f => f.id !== festivalData.id && (f.category === festivalData.category || (f.deity && festivalData.deity && f.deity.some(d => festivalData.deity.includes(d)))))
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans space-y-6">
      
      {/* Breadcrumbs */}
      <div className="flex items-center space-x-2 text-[10px] sm:text-xs text-text-secondary/70">
        <Link to="/" className="hover:text-saffron-900 transition-colors">Home</Link>
        <span>→</span>
        <Link to="/festivals" className="hover:text-saffron-900 transition-colors">Festivals</Link>
        <span>→</span>
        <span className="text-text-primary font-semibold">{title}</span>
      </div>

      {/* Main Title Banner */}
      <div className="bg-gradient-to-r from-saffron-900 via-amber-800 to-saffron-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 bottom-0 opacity-10 flex items-center pr-8 pointer-events-none">
          <Bookmark className="w-48 h-48" />
        </div>

        <div className="relative z-10 space-y-4 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-gold text-saffron-900 text-[10px] font-black uppercase tracking-wider">
              {festivalData.category}
            </span>
            {festivalData.region !== 'all' && (
              <span className="px-2.5 py-1 rounded-full bg-white/20 text-white text-[10px] font-bold uppercase tracking-wider">
                Region: {festivalData.region}
              </span>
            )}
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl sm:text-4xl font-serif font-black tracking-tight">
              {title}
            </h1>
            {festivalData.alternateNames && festivalData.alternateNames.length > 0 && (
              <p className="text-xs sm:text-sm text-gold/80 italic">
                Also known as: {festivalData.alternateNames.join(', ')}
              </p>
            )}
          </div>

          <div className="border-t border-white/20 pt-4 flex flex-wrap items-center gap-6 text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-gold shrink-0" />
              <div>
                <span className="block text-[10px] text-white/60">Date this year</span>
                <span className="font-bold">{displayDateStr}</span>
              </div>
            </div>
            {panchangDetails && (
              <div className="flex items-center gap-2">
                <Info className="w-5 h-5 text-gold shrink-0" />
                <div>
                  <span className="block text-[10px] text-white/60">Hindu Calendar Date</span>
                  <span className="font-semibold">
                    {panchangDetails.month} {panchangDetails.paksha} Paksha, Tithi {panchangDetails.tithi.num}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Year Selector & Share Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-card-bg border border-border-color rounded-2xl p-4 shadow-sm print:hidden">
        {/* Year Selector */}
        <div className="flex items-center gap-3">
          <label htmlFor="year-select" className="text-xs font-bold text-text-secondary uppercase tracking-wider">
            Select Year:
          </label>
          <select
            id="year-select"
            value={selectedYear}
            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
            className="px-3 py-1.5 rounded-xl border border-border-color bg-bg-secondary text-text-primary text-xs font-bold focus:outline-none focus:ring-1 focus:ring-saffron-900"
          >
            {[2024, 2025, 2026, 2027, 2028, 2029, 2030].map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>

        {/* Share Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleShareWhatsApp}
            className="flex items-center justify-center p-2 rounded-xl bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 transition-colors"
            title="Share on WhatsApp"
          >
            <span className="sr-only">WhatsApp</span>
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 001.37 5.054L2 22l5.106-1.341a9.9 9.9 0 004.901 1.29h.005c5.507 0 9.99-4.478 9.99-9.984a9.983 9.983 0 00-9.99-9.965zm5.72 14.15c-.247.697-1.428 1.295-1.96 1.342-.516.046-1.18.232-3.486-.723-2.955-1.222-4.858-4.226-5.006-4.422-.148-.196-1.205-1.603-1.205-3.06 0-1.458.766-2.176 1.037-2.474.271-.297.59-.372.787-.372h.565c.18 0 .42.067.659.645.247.597.846 2.07.92 2.219.074.149.123.322.025.52-.099.197-.148.321-.297.495-.148.173-.312.388-.445.52-.148.148-.302.309-.13.606.173.297.768 1.267 1.65 2.05.114.101.22.19.317.27.768.636 1.408.835 1.766.984.359.148.569.124.78-.124.21-.247.915-1.063 1.161-1.433.248-.37.495-.31.828-.186.334.124 2.115 1.002 2.479 1.187.365.186.606.272.693.42.087.15.087.87-.16 1.567z"/></svg>
          </button>
          <button
            onClick={handleShareFacebook}
            className="flex items-center justify-center p-2 rounded-xl bg-[#1877F2]/10 text-[#1877F2] hover:bg-[#1877F2]/20 transition-colors"
            title="Share on Facebook"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/></svg>
          </button>
          <button
            onClick={handleShareX}
            className="flex items-center justify-center p-2 rounded-xl bg-text-primary/10 text-text-primary hover:bg-text-primary/20 transition-colors"
            title="Share on X (Twitter)"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </button>
          <button
            onClick={handleCopyLink}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              copied 
                ? 'bg-green-600 text-white' 
                : 'bg-saffron-900/10 text-saffron-900 hover:bg-saffron-900/20'
            }`}
          >
            <Copy className="w-4 h-4" />
            <span>{copied ? 'Copied!' : 'Copy Link'}</span>
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-bg-secondary border border-border-color text-text-secondary hover:text-text-primary text-xs font-bold transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>Print</span>
          </button>
          <button
            onClick={handleAddToCalendar}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 text-xs font-bold transition-all shadow-xs"
          >
            <CalendarPlus className="w-4 h-4" />
            <span>Add to Calendar</span>
          </button>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Festival Content */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Significance Card */}
          <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
            <h2 className="font-serif font-black text-lg text-saffron-900 border-b border-border-color/30 pb-2">
              Significance & Mythological Context
            </h2>
            <p className="text-xs sm:text-sm text-text-primary leading-relaxed">
              {desc}
            </p>
            {festivalData.deity && festivalData.deity.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Associated Deities:</span>
                {festivalData.deity.map((d, i) => (
                  <Link 
                    key={i} 
                    to={`/gods/${d.toLowerCase()}`}
                    className="text-[10px] font-black text-saffron-900 bg-saffron-900/10 px-2 py-0.5 rounded border border-saffron-200/40 hover:underline"
                  >
                    {d}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Puja Vidhi Section */}
          {festivalData.rituals && festivalData.rituals.length > 0 && (
            <PujaVidhi 
              pujaName={festivalData.name}
              steps={festivalData.rituals.map((r, idx) => ({
                title: `Ritual Detail ${idx + 1}`,
                description: r
              }))}
              items={festivalData.pujaItems || []}
              mantras={
                festivalData.deity && festivalData.deity.length > 0
                  ? [`Om Namo Narayanaya`, `Om Sri Maha Lakshmyai Namah`]
                  : []
              }
            />
          )}

          {/* Multi-day schedule (e.g. Diwali, Durga Puja, Onam) */}
          {festivalData.subDays && festivalData.subDays.length > 0 && (
            <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
              <h2 className="font-serif font-black text-lg text-saffron-900 border-b border-border-color/30 pb-2">
                {festivalData.duration}-Day Festival Schedule ({selectedYear})
              </h2>
              <div className="relative border-l-2 border-saffron-900/20 ml-2.5 pl-6 space-y-5 py-2">
                {festivalData.subDays.map((day, idx) => {
                  let subDate = "";
                  if (calculatedDate) {
                    const d = new Date(calculatedDate.getTime());
                    d.setDate(d.getDate() + day.tithiOffset);
                    subDate = d.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', { day: 'numeric', month: 'short' });
                  }
                  return (
                    <div key={idx} className="relative">
                      {/* Timeline Dot */}
                      <span className="absolute -left-[31px] top-0.5 w-4 h-4 rounded-full bg-saffron-900 border-4 border-white dark:border-[#1E1E2E] shadow-sm flex items-center justify-center" />
                      <div className="space-y-1">
                        <div className="flex justify-between items-center">
                          <h4 className="text-xs sm:text-sm font-bold text-text-primary">
                            Day {day.dayNumber}: {day.name}
                          </h4>
                          {subDate && (
                            <span className="text-[10px] font-bold text-saffron-900 bg-saffron-900/10 px-2 py-0.5 rounded">
                              {subDate}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Fasting Rules (if applicable) */}
          {festivalData.fastingRules && (
            <div className="bg-amber-500/5 border border-amber-500/20 rounded-3xl p-6 space-y-3">
              <h3 className="font-serif font-black text-base text-amber-900 dark:text-amber-500 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 shrink-0 text-amber-600" />
                Fasting Rules & Guidelines
              </h3>
              <p className="text-xs sm:text-sm text-text-primary/90 leading-relaxed">
                {festivalData.fastingRules}
              </p>
            </div>
          )}

        </div>

        {/* Right 1 Column: Calendar Sidebar & Info Widgets */}
        <div className="space-y-6">

          {/* Quick Date Finder Box */}
          <div className="bg-gradient-to-br from-[#FFF8E1] to-[#FFF3E0] dark:from-[#2C1F0E] dark:to-[#1C120C] border-2 border-amber-500/30 rounded-3xl p-5 text-center space-y-4">
            <h4 className="text-xs font-black uppercase text-amber-900 dark:text-amber-500 tracking-wider">
              Future Dates
            </h4>
            <div className="divide-y divide-amber-900/10 dark:divide-amber-500/10">
              <div className="py-2.5 flex justify-between items-center text-xs">
                <span className="text-text-secondary">Year {selectedYear}</span>
                <span className="font-black text-saffron-900 dark:text-orange-400">{displayDateStr}</span>
              </div>
              <div className="py-2.5 flex justify-between items-center text-xs">
                <span className="text-text-secondary">Year {selectedYear + 1}</span>
                <span className="font-black text-saffron-900 dark:text-orange-400">{nextYearDate()}</span>
              </div>
            </div>
          </div>

          {/* Upcoming Festivals list widget */}
          <div className="bg-card-bg border border-border-color rounded-3xl p-5 shadow-sm space-y-4">
            <h3 className="font-serif font-black text-base text-text-primary border-b border-border-color/30 pb-2">
              Upcoming Celebrations
            </h3>
            <div className="divide-y divide-border-color/30 space-y-3">
              {upcoming.map((item, idx) => {
                const itemDateStr = item.date
                  ? item.date.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', { day: 'numeric', month: 'short' })
                  : "";
                return (
                  <div key={idx} className="pt-3 first:pt-0 flex items-center justify-between gap-3 text-xs">
                    <div>
                      <Link to={`/festivals/hindu/${item.id}`} className="font-bold text-saffron-900 dark:text-orange-400 hover:underline">
                        {language === 'hi' ? item.nameHi : item.name}
                      </Link>
                      <span className="block text-[10px] text-text-secondary/70">{item.category}</span>
                    </div>
                    <span className="shrink-0 text-[10px] font-black text-text-secondary/80 bg-bg-secondary px-2 py-0.5 rounded border border-border-color/30">
                      {itemDateStr}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Related Deity / Guru Cards */}
          {relatedFestivals.length > 0 && (
            <div className="bg-card-bg border border-border-color rounded-3xl p-5 shadow-sm space-y-4">
              <h3 className="font-serif font-black text-base text-text-primary border-b border-border-color/30 pb-2">
                Related Festivals
              </h3>
              <div className="space-y-3">
                {relatedFestivals.map((item, idx) => (
                  <Link 
                    key={idx} 
                    to={`/festivals/hindu/${item.id}`}
                    className="block p-3 rounded-2xl border border-border-color hover:border-saffron-900 bg-bg-secondary/40 hover:bg-bg-secondary transition-all"
                  >
                    <h4 className="text-xs font-bold text-text-primary">{language === 'hi' ? item.nameHi : item.name}</h4>
                    <p className="text-[10px] text-text-secondary/85 line-clamp-2 mt-1">{item.significance}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
