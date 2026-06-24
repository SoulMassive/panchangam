import React from 'react';
import { usePanchang } from '../../context/PanchangContext';
import { Calendar, Clock, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Section 3: List view of upcoming festivals for 7 days
export function FestivalsList({ festivalsList }) {
  const { language } = usePanchang();
  const { t } = useTranslation();

  if (!festivalsList || festivalsList.length === 0) {
    return (
      <div className="w-full text-center py-6 text-xs text-text-secondary/70 border border-dashed border-border-color rounded-2xl">
        No festivals or fasting days in the next 7 days.
      </div>
    );
  }

  return (
    <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm font-sans w-full">
      <div className="flex items-center space-x-2 text-saffron-900 border-b border-border-color/30 pb-3 mb-4">
        <Sparkles className="w-5 h-5" />
        <h3 className="font-serif font-bold text-base">{t('todayFestivals')}</h3>
      </div>

      <div className="divide-y divide-border-color/30 space-y-4">
        {festivalsList.map((fest, idx) => {
          const dateStr = fest.date.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric'
          });

          return (
            <div key={idx} className="pt-4 first:pt-0 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1">
                <h4 className="text-sm font-black text-saffron-900 dark:text-orange-400">
                  {language === 'hi' ? fest.nameHi : fest.name}
                </h4>
                <p className="text-[11px] leading-relaxed text-text-secondary/90">
                  {language === 'hi' ? fest.descriptionHi : fest.description}
                </p>
                <p className="text-[10px] text-text-secondary/70 font-semibold italic">
                  Significance: {language === 'hi' ? fest.significanceHi : fest.significance}
                </p>
              </div>

              <div className="flex items-center space-x-2 sm:flex-col sm:items-end text-xs shrink-0">
                <span className="px-2.5 py-1 rounded-full bg-saffron-900/10 text-saffron-900 dark:text-orange-400 font-bold border border-saffron-300/20">
                  {dateStr}
                </span>
                {fest.daysRemaining === 0 ? (
                  <span className="text-[10px] uppercase font-black tracking-wider text-green-600 mt-1 block">
                    {t('today')}
                  </span>
                ) : (
                  <span className="text-[10px] text-text-secondary/70 mt-1 block font-medium">
                    {t('daysRemaining', { count: fest.daysRemaining })}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Section 4: Horizontal scrollable widget strip
export function UpcomingFestivalsStrip({ festivalsList }) {
  const { language } = usePanchang();
  const { t } = useTranslation();

  if (!festivalsList || festivalsList.length === 0) return null;

  // Let's create dummy illustration placeholder colors for cards
  const cardBgs = [
    "from-orange-500/10 to-amber-500/10 border-orange-200/50",
    "from-red-500/10 to-pink-500/10 border-red-200/50",
    "from-indigo-500/10 to-purple-500/10 border-indigo-200/50",
    "from-emerald-500/10 to-teal-500/10 border-emerald-200/50"
  ];

  return (
    <div className="w-full flex flex-col gap-3 font-sans">
      <div className="flex items-center justify-between">
        <h3 className="font-serif font-black text-base text-text-primary">{t('upcomingFestivals')}</h3>
        <span className="text-[10px] font-bold text-text-secondary/70">Scroll for more →</span>
      </div>

      <div className="flex overflow-x-auto gap-4 pb-2 no-scrollbar scroll-smooth">
        {festivalsList.map((fest, idx) => {
          const bgClass = cardBgs[idx % cardBgs.length];
          const dateStr = fest.date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

          return (
            <div
              key={idx}
              className={`flex-none w-52 rounded-2xl border p-4 bg-gradient-to-br ${bgClass} shadow-xs flex flex-col justify-between h-32 transition-all hover:scale-102 cursor-pointer`}
            >
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-text-secondary/70 flex items-center">
                  <Calendar className="w-3.5 h-3.5 mr-1" />
                  {dateStr}
                </span>
                <h4 className="text-sm font-bold tracking-tight text-text-primary line-clamp-2">
                  {language === 'hi' ? fest.nameHi : fest.name}
                </h4>
              </div>

              <div className="flex items-center justify-between mt-2 border-t border-black/5 dark:border-white/5 pt-2">
                <span className="text-[9px] font-black uppercase text-saffron-900 bg-saffron-900/10 px-2 py-0.5 rounded">
                  {fest.daysRemaining === 0 ? t('today') : `${fest.daysRemaining} days left`}
                </span>
                <Clock className="w-3.5 h-3.5 text-text-secondary/40" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Section 5: Standard reusable individual card for all lists
import { Share2, CalendarPlus, Copy, ArrowRight } from 'lucide-react';

export function FestivalCard({ 
  id,
  name, 
  nameHi,
  date, 
  tithi, 
  image, 
  description, 
  descriptionHi,
  category,
  daysRemaining, 
  onClick, 
  onAddToCalendar 
}) {
  const { language } = usePanchang();
  const title = language === 'hi' ? nameHi || name : name;
  const desc = language === 'hi' ? descriptionHi || description : description;
  
  // Format Gregorian date nicely
  const displayDate = date instanceof Date && !isNaN(date.getTime()) 
    ? date.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' })
    : date;

  // Determine category color style
  const getCategoryStyles = (cat) => {
    switch (cat) {
      case 'major':
        return 'border-t-4 border-t-[var(--festival-major)]';
      case 'regional':
        return 'border-t-4 border-t-[var(--festival-regional)]';
      case 'vrat':
        return 'border-t-4 border-t-[var(--festival-vrat)]';
      case 'ekadashi':
        return 'border-t-4 border-t-[var(--festival-ekadashi)]';
      default:
        return 'border-t-4 border-t-saffron-900';
    }
  };

  const shareOnWhatsApp = (e) => {
    e.stopPropagation();
    const text = encodeURIComponent(`Celebrate ${title} on ${displayDate}! Tithi: ${tithi || "Auspicious Day"}. Read more on Panchang Almanac Portal.`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const copyLink = (e) => {
    e.stopPropagation();
    const url = `${window.location.origin}/festivals/hindu/${id}`;
    navigator.clipboard.writeText(url).then(() => {
      alert("Festival link copied to clipboard!");
    });
  };

  const handleAddToCalendar = (e) => {
    e.stopPropagation();
    if (onAddToCalendar) {
      onAddToCalendar();
      return;
    }
    // Default Google Calendar link generator
    const start = date instanceof Date ? date.toISOString().replace(/-|:|\.\d\d\d/g, "") : new Date().toISOString().replace(/-|:|\.\d\d\d/g, "");
    const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start}/${start}&details=${encodeURIComponent(desc)}&sf=true&output=xml`;
    window.open(gCalUrl, '_blank');
  };

  return (
    <div 
      onClick={onClick}
      className={`bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs flex flex-col justify-between gap-4 hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer relative overflow-hidden ${getCategoryStyles(category)}`}
    >
      <div className="space-y-3">
        {/* Top bar with category and countdown */}
        <div className="flex justify-between items-center">
          <span className="text-[9px] font-black uppercase tracking-wider bg-bg-secondary px-2 py-0.5 rounded text-text-secondary/70 border border-border-color/30">
            {category}
          </span>
          {typeof daysRemaining === 'number' && daysRemaining <= 30 && (
            <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full text-white ${
              daysRemaining <= 3 ? 'bg-[var(--countdown-urgent)] animate-pulse' : daysRemaining <= 7 ? 'bg-[var(--countdown-soon)]' : 'bg-[var(--countdown-normal)]'
            }`}>
              {daysRemaining === 0 ? 'Today' : daysRemaining === 1 ? 'Tomorrow' : `In ${daysRemaining} days`}
            </span>
          )}
        </div>

        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-serif font-black text-saffron-900 dark:text-orange-400">
            {title}
          </h3>
          <p className="text-xs text-text-secondary font-mono">
            📅 {displayDate}
          </p>
          {tithi && (
            <p className="text-[10px] text-amber-800 dark:text-amber-500 font-bold uppercase tracking-wider">
              🔱 Tithi: {tithi}
            </p>
          )}
        </div>

        <p className="text-xs text-text-primary/90 leading-relaxed line-clamp-3">
          {desc}
        </p>
      </div>

      <div className="border-t border-border-color/20 pt-3 flex items-center justify-between gap-2 print:hidden">
        <div className="flex items-center gap-1.5">
          <button 
            onClick={shareOnWhatsApp} 
            title="Share on WhatsApp"
            className="p-1.5 rounded-lg bg-bg-secondary hover:bg-green-500/10 text-text-secondary hover:text-green-600 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={copyLink} 
            title="Copy Link"
            className="p-1.5 rounded-lg bg-bg-secondary hover:bg-saffron-900/10 text-text-secondary hover:text-saffron-900 transition-colors"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={handleAddToCalendar} 
            title="Add to Google Calendar"
            className="p-1.5 rounded-lg bg-bg-secondary hover:bg-blue-500/10 text-text-secondary hover:text-blue-600 transition-colors"
          >
            <CalendarPlus className="w-3.5 h-3.5" />
          </button>
        </div>

        <button 
          onClick={onClick}
          className="flex items-center gap-1 text-[10px] font-black uppercase text-saffron-900 dark:text-orange-400 hover:underline"
        >
          Read More
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

