import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { usePanchang } from '../context/PanchangContext';
import { getVratDates } from '../utils/calculations/vrat';
import { ALL_VRATS, getVratMetadata } from '../utils/data/vratDB';
import { 
  Calendar, 
  Clock, 
  Moon, 
  Compass, 
  Printer, 
  Share2, 
  Copy, 
  Sparkles, 
  BookOpen, 
  Info,
  CalendarDays,
  FileSpreadsheet,
  AlertTriangle,
  Heart
} from 'lucide-react';
import VratDateCard from '../components/vrat/VratDateCard';
import VratYearTable from '../components/vrat/VratYearTable';
import FastingRulesCard from '../components/vrat/FastingRulesCard';
import PujaItemsChecklist from '../components/vrat/PujaItemsChecklist';
import MoonriseWidget from '../components/vrat/MoonriseWidget';
import VratCalendarStrip from '../components/vrat/VratCalendarStrip';
import PaRanaCalculator from '../components/vrat/PaRanaCalculator';

export default function VratsPage() {
  const { vratType = 'sankashti-chaturthi' } = useParams();
  const { language, selectedCity } = usePanchang();
  const navigate = useNavigate();

  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [viewMode, setViewMode] = useState('cards'); // cards or table
  const [datesList, setDatesList] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [copied, setCopied] = useState(false);

  // Vrat Metadata from DB
  const metadata = getVratMetadata(vratType) || ALL_VRATS[0];

  // Dynamic calculations based on Year and City Coordinates
  useEffect(() => {
    const calculated = getVratDates(vratType, selectedYear, selectedCity.lat, selectedCity.lng);
    
    // Compute daysRemaining from today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const mapped = calculated.map(item => {
      const fDate = new Date(item.date);
      fDate.setHours(0, 0, 0, 0);
      const diffTime = fDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return {
        ...item,
        daysRemaining: diffDays >= 0 ? diffDays : null
      };
    });

    setDatesList(mapped);
  }, [vratType, selectedYear, selectedCity]);

  // Fetch upcoming 5 fasts for sidebar
  useEffect(() => {
    // Generate dates for current month/upcoming and slice next 5
    const upcomingList = getVratDates('ekadashi', new Date().getFullYear(), selectedCity.lat, selectedCity.lng)
      .filter(d => new Date(d.date) >= new Date())
      .slice(0, 5);
    setUpcoming(upcomingList);
  }, [selectedCity]);

  const displayName = language === 'hi' ? metadata.sanskritName || metadata.name : metadata.name;

  // Social Share Handlers
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(`Check out the ${displayName} Fasting Dates & Timing Window for ${selectedYear} on the Hindu Panchang portal: ` + window.location.href);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleShareFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');
  };

  const handleShareX = () => {
    const text = encodeURIComponent(`Calculate exact ${displayName} Parana and Moonrise timings for ${selectedYear}:`);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(window.location.href)}`, '_blank');
  };

  // Mapped list of 10 Kathas for Katha tab
  const vratKathas = [
    { title: 'Satyanarayana Vrat Katha', moral: 'Faith and truthfulness lead to divine grace and resolve all material and spiritual troubles.', desc: 'Describes stories of woodcutters, poor Brahmins, and merchants achieving immense prosperity and spiritual awakening by observing the Satyanarayan vow on full moon days.' },
    { title: 'Santoshi Mata Vrat Katha', moral: 'Observing continuous devotion without anger or sourness fulfills all wishes and resolves familial strifes.', desc: 'Tells the story of Satyavati, who endures severe poverty and mother-in-law abuse, eventually obtaining peace and wealth after observing 16 consecutive Friday fasts for Santoshi Mata.' },
    { title: 'Solah Somvar Vrat Katha', moral: 'Purity, patience, and devotion to Lord Shiva brings marital harmony and recovers lost kingdoms.', desc: 'Recounts Lord Shiva and Goddess Parvati conversation about the power of the 16 Monday fast. Relates how a poor merchant and later a king restored their fortunes.' },
    { title: 'Ekadashi Vrat Katha', moral: 'Eradicates sin, purifies the soul, and grants liberation (Moksha) from the cycle of birth and death.', desc: 'The origin story where the divine goddess Ekadashi emerges from Lord Vishnu\'s body to vanquish the demon Mura. Vishnu grants her the boon that anyone fasting on her day is liberated.' },
    { title: 'Pradosh Vrat Katha', moral: 'Appeases Lord Shiva, removes all past sins, and grants relief from debts and health issues.', desc: 'Explains how Lord Shiva consumed the Halahala poison during the ocean churning (Samudra Manthan) to save the universe on a Trayodashi tithi.' },
    { title: 'Vaibhav Lakshmi Vrat Katha', moral: 'Devotion to Goddess Lakshmi in her eight forms grants financial stability and turns misfortune around.', desc: 'Follows a simple housewife, Sheela, who is guided by a wise old lady to perform the Friday Vaibhav Lakshmi vow, returning wealth and peace to her family.' },
    { title: 'Karva Chauth Vrat Katha', moral: 'Sincere devotion of a wife shields her husband from the gates of death.', desc: 'Recounts the story of Queen Veeravati, who mistakenly breaks her fast before moonrise due to her brothers\' trick and goes through immense struggle to revive her husband.' },
    { title: 'Hartalika Teej Vrat Katha', moral: 'Intense penance and focus on the divine leads to union with Lord Shiva.', desc: 'Goddess Parvati performs rigorous austerities in forests to win Lord Shiva as her husband. Married and unmarried women observe this waterless fast for happy marriages.' },
    { title: 'Ahoi Ashtami Vrat Katha', moral: 'Mothers\' devotion protects children from accidental deaths and brings family longevity.', desc: 'A mother accidentally kills a hedgehog\'s pups while digging soil. She observes the Ahoi Ashtami fast to reverse the curse and recover her lost children.' },
    { title: 'Vat Savitri Vrat Katha', moral: 'Determination, virtue, and wit can conquer even the Lord of Death (Yama).', desc: 'Savitri follows Yamaraj into the netherworld to reclaim the soul of her deceased husband, Satyavan, eventually winning his life back by her devotion.' }
  ];

  // 19 dynamic tabs list
  const allTabs = [
    { id: 'sankashti-chaturthi', label: 'Sankashti Chaturthi' },
    { id: 'ekadashi', label: 'Ekadashi Dates' },
    { id: 'dwadashi', label: 'Dwadashi Dates' },
    { id: 'purnima', label: 'Purnima Dates' },
    { id: 'amavasya', label: 'Amavasya Dates' },
    { id: 'ganesha-chaturthi', label: 'Ganesha Chaturthi' },
    { id: 'chandra-darshan', label: 'Chandra Darshan' },
    { id: 'pradosham', label: 'Pradosham Dates' },
    { id: 'sankranti-dates', label: 'Sankranti Dates' },
    { id: 'satyanarayana-puja', label: 'Satyanarayana' },
    { id: 'masik-shivaratri', label: 'Masik Shivaratri' },
    { id: 'masik-durgashtami', label: 'Masik Durgashtami' },
    { id: 'masik-kalashtami', label: 'Masik Kalashtami' },
    { id: 'skanda-sashti', label: 'Skanda Sashti' },
    { id: 'karthigai', label: 'Karthigai Dates' },
    { id: 'shraddha', label: 'Shraddha Dates' },
    { id: 'janmashtami-dates', label: 'Janmashtami' },
    { id: 'iskcon-ekadashi', label: 'ISKCON Ekadashi' },
    { id: 'vrat-katha', label: 'Vrat Katha' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans space-y-6">
      
      {/* Breadcrumbs */}
      <div className="flex items-center space-x-2 text-[10px] sm:text-xs text-text-secondary/70">
        <Link to="/" className="hover:text-saffron-900 transition-colors">Home</Link>
        <span>→</span>
        <span className="hover:text-saffron-900 transition-colors">Vrats & Fasts</span>
        <span>→</span>
        <span className="text-text-primary font-semibold">{displayName}</span>
      </div>

      {/* Main Banner */}
      <div className="bg-gradient-to-r from-[#9F2800] via-amber-800 to-[#9F2800] rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 bottom-0 opacity-10 flex items-center pr-8 pointer-events-none">
          <CalendarDays className="w-48 h-48" />
        </div>

        <div className="relative z-10 space-y-3 max-w-3xl">
          <span className="px-2.5 py-1 rounded-full bg-gold text-saffron-900 text-[10px] font-black uppercase tracking-wider">
            Vrat & Fasting Dates
          </span>
          <h1 className="text-2xl sm:text-4xl font-serif font-black tracking-tight">
            {displayName} Calendar {selectedYear}
          </h1>
          <p className="text-xs sm:text-sm text-gold/80 italic leading-relaxed">
            Observed for: {metadata.deity || 'Various Deities'} | Frequency: {metadata.frequency || 'Monthly'}
          </p>
        </div>
      </div>

      {/* Selector Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-card-bg border border-border-color rounded-2xl p-4 shadow-sm print:hidden">
        <div className="flex flex-wrap items-center gap-3">
          {/* Year selector */}
          <div className="flex items-center gap-1.5 text-xs font-bold text-text-secondary uppercase">
            <span>Year:</span>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              className="px-2 py-1 rounded-lg border border-border-color bg-bg-secondary text-text-primary"
            >
              {[2024, 2025, 2026, 2027, 2028, 2029].map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>

          {/* View switcher */}
          {vratType !== 'vrat-katha' && (
            <div className="flex bg-bg-secondary p-1 rounded-xl border border-border-color/50 text-[10px] font-black uppercase">
              <button
                onClick={() => setViewMode('cards')}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all ${
                  viewMode === 'cards' ? 'bg-saffron-900 text-gold shadow-xs' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <CalendarDays className="w-3.5 h-3.5" />
                Cards
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all ${
                  viewMode === 'table' ? 'bg-saffron-900 text-gold shadow-xs' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                Table
              </button>
            </div>
          )}
        </div>

        {/* Share buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleShareWhatsApp}
            className="flex items-center justify-center p-2 rounded-xl bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 transition-colors"
            title="Share on WhatsApp"
          >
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
            title="Share on X"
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
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Col: Sidebar Navigation List */}
        <div className="lg:col-span-1 space-y-4 print:hidden">
          <div className="bg-card-bg border border-border-color rounded-3xl p-4 shadow-sm space-y-1">
            <span className="text-[10px] uppercase font-black tracking-wider text-text-secondary/60 px-3 pb-2 block border-b border-border-color/20">
              Vrat Categories
            </span>
            {allTabs.map(t => (
              <button
                key={t.id}
                onClick={() => {
                  setDatesList([]);
                  navigate(`/vrat/${t.id}`);
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  vratType === t.id
                    ? 'bg-saffron-900 text-gold shadow-xs'
                    : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right 3 Cols: Active Content */}
        <div className="lg:col-span-3 space-y-6">
          
          {vratType === 'vrat-katha' ? (
            /* Katha Recitation Grid */
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-amber-800 to-yellow-900 text-white p-6 rounded-3xl shadow-md space-y-2">
                <h2 className="text-xl font-serif font-black">Sacred Vrat Kathas (व्रत कथा संग्रह)</h2>
                <p className="text-xs text-white/80">
                  Read traditional scriptural stories behind each major fast.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6">
                {vratKathas.map((k, idx) => (
                  <div key={idx} className="bg-card-bg border border-border-color rounded-3xl p-5 shadow-xs space-y-3">
                    <h3 className="text-base font-serif font-black text-amber-900 border-b border-border-color/20 pb-2 flex items-center gap-2">
                      <BookOpen className="w-5 h-5" />
                      {k.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-text-primary leading-relaxed">
                      {k.desc}
                    </p>
                    <div className="bg-bg-secondary p-3 rounded-xl border border-border-color/30 text-[10px] text-text-secondary leading-relaxed">
                      <strong>Moral Lesson:</strong> {k.moral}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Standard Vrat Dates Pages */
            <>
              {/* Dynamic Warning Banners (Ganesh Chaturthi / Kharmas) */}
              {vratType === 'ganesha-chaturthi' && (
                <div className="bg-red-500/5 border border-red-500/20 rounded-3xl p-5 text-xs text-text-primary space-y-1.5">
                  <h4 className="font-bold text-red-700 uppercase tracking-wider flex items-center gap-1.5">
                    ⚠️ Moon Sighting Forbidden (Mithya Kalank)
                  </h4>
                  <p className="leading-relaxed">
                    On Bhadrapada Shukla Chaturthi, viewing the crescent moon is strictly prohibited. According to ancient scriptures, anyone who views the moon on this night will suffer false accusations (Mithya Kalank) during the year.
                  </p>
                </div>
              )}

              {/* Allowed/Avoided Food Rules */}
              <FastingRulesCard 
                vratName={metadata.name}
                strict={metadata.fastingRules?.strict}
                lenient={metadata.fastingRules?.lenient}
                allowed={metadata.fastingRules?.allowed}
                avoid={metadata.fastingRules?.avoid}
                breakFastRule={metadata.fastingRules?.breakFastRule}
              />

              {/* Bonus Calculator / Widgets */}
              {(vratType === 'ekadashi' || vratType === 'iskcon-ekadashi') && (
                <PaRanaCalculator />
              )}

              {/* Moonrise countdown widget for Chaturthi */}
              {(vratType === 'sankashti-chaturthi' || vratType === 'ganesha-chaturthi') && datesList.length > 0 && (
                <MoonriseWidget moonriseTime={datesList[0]?.moonrise || '10:42 PM'} />
              )}

              {/* Significance Box */}
              <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs space-y-3">
                <h4 className="font-serif font-black text-sm text-saffron-900 border-b border-border-color/20 pb-1.5">
                  Significance & Spiritual Context
                </h4>
                <p className="text-xs sm:text-sm text-text-primary leading-relaxed">
                  {metadata.significance}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-2 text-[10px] text-text-secondary">
                  <strong>Key Mantra:</strong>
                  <span className="bg-[#8B1A00]/5 text-[#8B1A00] font-serif font-bold italic px-2 py-0.5 rounded border border-[#8B1A00]/10">
                    "{metadata.mainMantra}"
                  </span>
                </div>
              </div>

              {/* Samagri Checklist */}
              {metadata.pujaItems && metadata.pujaItems.length > 0 && (
                <PujaItemsChecklist items={metadata.pujaItems} />
              )}

              {/* Date Listing Content */}
              {viewMode === 'cards' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {datesList.map((d, i) => (
                    <VratDateCard
                      key={i}
                      vratName={displayName}
                      date={d.date}
                      tithi={d.tithi}
                      fastStart={d.tarpanStart || 'Sunrise'}
                      fastEnd={d.moonrise ? 'Moonrise' : d.paranaEnd || 'Sunset'}
                      moonrise={d.moonrise}
                      significance={metadata.significance}
                      type={vratType}
                    />
                  ))}
                </div>
              ) : (
                <VratYearTable 
                  vratType={vratType}
                  year={selectedYear}
                  dates={datesList}
                />
              )}

              {/* Monthly Calendar Strip at bottom */}
              <VratCalendarStrip 
                datesList={datesList.slice(0, 10)} 
                activeId={datesList[0]?.id}
              />
            </>
          )}

        </div>

      </div>

    </div>
  );
}
