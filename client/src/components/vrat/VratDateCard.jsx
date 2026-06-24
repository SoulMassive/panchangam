import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePanchang } from '../../context/PanchangContext';
import { Calendar, Share2, Copy, CalendarPlus, Clock, Moon, Sparkles } from 'lucide-react';

export default function VratDateCard({ 
  vratName, 
  date, 
  tithi, 
  nakshatra, 
  fastStart, 
  fastEnd, 
  moonrise, 
  significance,
  type = 'monthly' // major, monthly, ekadashi, shiva, devi, vishnu
}) {
  const { language } = usePanchang();
  const [copied, setCopied] = useState(false);

  const displayDate = date instanceof Date && !isNaN(date.getTime())
    ? date.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    : date;

  // Determine card border based on type
  const getBorderColor = () => {
    switch (type) {
      case 'major':
        return 'border-l-[5px] border-l-[var(--vrat-major)]';
      case 'ekadashi':
        return 'border-l-[5px] border-l-[var(--vrat-ekadashi)]';
      case 'shiva':
        return 'border-l-[5px] border-l-[var(--vrat-shiva)]';
      case 'devi':
        return 'border-l-[5px] border-l-[var(--vrat-devi)]';
      case 'vishnu':
        return 'border-l-[5px] border-l-[var(--vrat-vishnu)]';
      case 'monthly':
      default:
        return 'border-l-[5px] border-l-[var(--vrat-monthly)]';
    }
  };

  const handleShareWhatsApp = (e) => {
    e.stopPropagation();
    const text = encodeURIComponent(`Observe ${vratName} on ${displayDate}! Tithi: ${tithi}. Fasting from ${fastStart} to ${fastEnd || 'moonrise'}. Read more details on the Panchang Portal.`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleCopyLink = (e) => {
    e.stopPropagation();
    const url = `${window.location.origin}/vrat/${type}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleAddToCalendar = (e) => {
    e.stopPropagation();
    const start = date instanceof Date ? date.toISOString().replace(/-|:|\.\d\d\d/g, "") : new Date().toISOString().replace(/-|:|\.\d\d\d/g, "");
    const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(vratName)}&dates=${start}/${start}&details=${encodeURIComponent(significance || vratName)}&sf=true&output=xml`;
    window.open(gCalUrl, '_blank');
  };

  return (
    <div className={`vrat-card bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs flex flex-col justify-between gap-4 transition-all duration-300 hover:shadow-md ${getBorderColor()}`}>
      <div className="space-y-3">
        {/* Header with Type */}
        <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-wider text-text-secondary/50">
          <span className="bg-bg-secondary px-2 py-0.5 rounded border border-border-color/30 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-gold" />
            {type} Vrat
          </span>
          {nakshatra && (
            <span className="font-mono">Nakshatra: {nakshatra}</span>
          )}
        </div>

        {/* Date and Tithi */}
        <div className="space-y-1">
          <span className="text-[10px] text-text-secondary uppercase font-bold flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {displayDate}
          </span>
          <h3 className="text-base sm:text-lg font-serif font-black text-saffron-900 dark:text-orange-400">
            {vratName}
          </h3>
          <p className="text-[10px] text-amber-800 dark:text-amber-500 font-bold uppercase tracking-wider">
            🔱 Tithi: {tithi}
          </p>
        </div>

        {/* Fasting details row */}
        <div className="grid grid-cols-3 gap-2 bg-bg-secondary/40 p-3 rounded-xl border border-border-color/20 text-[10px] text-text-secondary font-medium">
          <div>
            <span className="text-text-secondary/50 block uppercase text-[8px]">Fast Starts</span>
            <span className="text-orange-700 font-bold flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {fastStart || 'Sunrise'}
            </span>
          </div>
          <div>
            <span className="text-text-secondary/50 block uppercase text-[8px]">Fast Ends</span>
            <span className="text-green-700 font-bold flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {fastEnd || 'Moonrise'}
            </span>
          </div>
          {moonrise && (
            <div>
              <span className="text-text-secondary/50 block uppercase text-[8px]">Moonrise</span>
              <span className="text-indigo-700 font-bold flex items-center gap-1">
                <Moon className="w-3 h-3" />
                {moonrise}
              </span>
            </div>
          )}
        </div>

        {significance && (
          <p className="text-xs text-text-primary/90 leading-relaxed line-clamp-2">
            {significance}
          </p>
        )}
      </div>

      {/* Share / Calendar Actions */}
      <div className="border-t border-border-color/20 pt-3 flex items-center justify-between gap-2 print:hidden">
        <div className="flex items-center gap-1.5">
          <button 
            onClick={handleShareWhatsApp} 
            title="Share on WhatsApp"
            className="p-1.5 rounded-lg bg-bg-secondary hover:bg-green-500/10 text-text-secondary hover:text-green-600 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={handleCopyLink} 
            title="Copy Link"
            className={`p-1.5 rounded-lg bg-bg-secondary transition-all ${
              copied 
                ? 'bg-green-600/10 text-green-600' 
                : 'hover:bg-saffron-900/10 text-text-secondary hover:text-saffron-900'
            }`}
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

        <Link 
          to={`/vrat/${type}`}
          className="flex items-center gap-1 text-[10px] font-black uppercase text-saffron-900 dark:text-orange-400 hover:underline"
        >
          View Full List →
        </Link>
      </div>
    </div>
  );
}
