import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Volume2, VolumeX, Type, Printer, Share2, Clipboard, Check, Heart, Play, Pause } from 'lucide-react';
import VerseBlock from './VerseBlock';

export default function LyricsDetailPage({
  title,
  titleHindi,
  deity,
  verses = [],
  significance,
  occasion,
  author,
  japaComponent,
  progressTrackerKey,
  estimatedTime,
  sidebar
}) {
  const { t } = useTranslation();
  
  // States
  const [activeLang, setActiveLang] = useState('sanskrit'); // sanskrit / hindi / english
  const [fontSize, setFontSize] = useState(18); // default 18px
  const [reading, setReading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [readIndex, setReadIndex] = useState(-1);
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem('lyrics-favorites') || '{}');
  });

  const scrollContainerRef = useRef(null);
  const speechUttRef = useRef(null);

  // Sync scroll position with localStorage
  useEffect(() => {
    if (!progressTrackerKey) return;
    const lastPos = localStorage.getItem(`${progressTrackerKey}-scroll`);
    if (lastPos && scrollContainerRef.current) {
      setTimeout(() => {
        window.scrollTo({
          top: parseFloat(lastPos),
          behavior: 'smooth'
        });
      }, 500);
    }

    const handleScroll = () => {
      localStorage.setItem(`${progressTrackerKey}-scroll`, window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [progressTrackerKey]);

  // Clean speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Speech synthesis logic
  const handleReadAloud = () => {
    if (!window.speechSynthesis) {
      alert("Text-to-speech is not supported in this browser.");
      return;
    }

    if (reading) {
      window.speechSynthesis.cancel();
      setReading(false);
      setReadIndex(-1);
      return;
    }

    setReading(true);
    let index = 0;

    const speakNext = () => {
      if (index >= verses.length) {
        setReading(false);
        setReadIndex(-1);
        return;
      }

      setReadIndex(index);
      const verse = verses[index];
      // Speak Sanskrit/Hindi text if available, otherwise transliteration
      const textToSpeak = verse.sanskrit || verse.transliteration;

      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = 'hi-IN'; // Sanskrit/Hindi pronunciation
      utterance.rate = 0.85; // slightly slower for clarity
      
      utterance.onend = () => {
        index++;
        speakNext();
      };

      utterance.onerror = () => {
        setReading(false);
        setReadIndex(-1);
      };

      speechUttRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    };

    speakNext();
  };

  // Font size adjustment helpers
  const increaseFont = () => setFontSize(prev => Math.min(prev + 2, 28));
  const decreaseFont = () => setFontSize(prev => Math.max(prev - 2, 14));
  const resetFont = () => setFontSize(18);

  // Share handlers
  const handleShareWhatsApp = () => {
    const url = window.location.href;
    const text = `Read ${title} (${titleHindi || ''}) on Panchang Almanac: ${url}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Print handler
  const handlePrint = () => {
    window.print();
  };

  // Toggle favorite
  const toggleFavorite = () => {
    const newFavorites = { ...favorites, [title]: !favorites[title] };
    setFavorites(newFavorites);
    localStorage.setItem('lyrics-favorites', JSON.stringify(newFavorites));
  };

  // Language settings mapping
  const showSanskrit = activeLang === 'sanskrit' || activeLang === 'hindi';
  const showTransliteration = activeLang === 'sanskrit' || activeLang === 'english';
  const showMeaning = activeLang === 'hindi' || activeLang === 'english';

  return (
    <div className="flex flex-col lg:flex-row gap-6 print:block">
      
      {/* Print styles inserted directly inside the DOM to avoid pollution */}
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          header, nav, footer, .print-hidden, #settings-trigger-btn, #hamburger-btn {
            display: none !important;
          }
          body, .max-w-7xl, main {
            background: white !important;
            color: black !important;
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
          }
          .print-full-width {
            width: 100% !important;
          }
        }
      `}} />

      {/* Chapter Sidebar / Drawer for Durga Saptashati */}
      {sidebar && (
        <div className="w-full lg:w-1/4 shrink-0 print-hidden">
          {sidebar}
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 space-y-6 print-full-width">
        
        {/* Floating Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-card-bg border border-border-color rounded-2xl print-hidden shadow-sm">
          
          {/* Language Toggle */}
          <div className="flex bg-bg-secondary p-1 rounded-xl border border-border-color">
            {[
              { id: 'sanskrit', label: 'Sanskrit' },
              { id: 'hindi', label: 'Hindi / हिन्दी' },
              { id: 'english', label: 'English' }
            ].map(lang => (
              <button
                key={lang.id}
                onClick={() => setActiveLang(lang.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeLang === lang.id
                    ? 'bg-gradient-to-r from-saffron-900 to-amber-700 text-gold shadow-md'
                    : 'text-text-secondary hover:text-saffron-900'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {/* Controls Panel */}
          <div className="flex items-center space-x-2">
            
            {/* Font Control */}
            <div className="flex items-center bg-bg-secondary rounded-xl border border-border-color overflow-hidden">
              <button onClick={decreaseFont} className="px-3 py-2 text-xs font-bold border-r border-border-color hover:bg-saffron-900/10 text-text-secondary">
                A-
              </button>
              <button onClick={resetFont} className="px-3 py-2 text-xs font-bold border-r border-border-color hover:bg-saffron-900/10 text-text-secondary" title="Reset font size">
                <Type className="w-3.5 h-3.5 inline" />
              </button>
              <button onClick={increaseFont} className="px-3 py-2 text-xs font-bold hover:bg-saffron-900/10 text-text-secondary">
                A+
              </button>
            </div>

            {/* Read Aloud Button */}
            <button
              onClick={handleReadAloud}
              className={`p-2.5 rounded-xl border transition-all ${
                reading
                  ? 'bg-red-500/10 text-red-600 border-red-500/30'
                  : 'bg-bg-secondary text-text-secondary border-border-color hover:bg-saffron-900/10'
              }`}
              title={reading ? "Stop Reading" : "Read Aloud"}
            >
              {reading ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {/* Print Button */}
            <button
              onClick={handlePrint}
              className="p-2.5 rounded-xl border bg-bg-secondary text-text-secondary border-border-color hover:bg-saffron-900/10"
              title="Print Layout"
            >
              <Printer className="w-4 h-4" />
            </button>

            {/* Favorite button */}
            <button
              onClick={toggleFavorite}
              className={`p-2.5 rounded-xl border transition-all ${
                favorites[title]
                  ? 'bg-rose-500/10 text-rose-500 border-rose-500/30'
                  : 'bg-bg-secondary text-text-secondary border-border-color hover:bg-saffron-900/10'
              }`}
              title="Add to Favorites"
            >
              <Heart className="w-4 h-4" fill={favorites[title] ? 'currentColor' : 'none'} />
            </button>

            {/* Share / Copy options */}
            <div className="flex bg-bg-secondary rounded-xl border border-border-color overflow-hidden">
              <button onClick={handleShareWhatsApp} className="p-2.5 border-r border-border-color hover:bg-saffron-900/10 text-emerald-600" title="Share on WhatsApp">
                <Share2 className="w-4 h-4" />
              </button>
              <button onClick={handleCopyLink} className="p-2.5 hover:bg-saffron-900/10 text-text-secondary" title="Copy Link">
                {copied ? <Check className="w-4 h-4 text-green-600" /> : <Clipboard className="w-4 h-4" />}
              </button>
            </div>

          </div>
        </div>

        {/* Informative Side Notes (Occasion, Author, Significance) */}
        {(occasion || significance || author) && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 bg-[#FFF8E7] dark:bg-[#1E140C] border border-[#F5A623]/20 rounded-2xl text-xs sm:text-sm text-text-secondary shadow-sm">
            {author && (
              <div className="space-y-1">
                <span className="font-bold text-saffron-900 dark:text-orange-400 block uppercase text-[10px] tracking-wider">
                  Author / रचयिता
                </span>
                <p className="font-semibold text-text-primary">{author}</p>
              </div>
            )}
            {occasion && (
              <div className="space-y-1">
                <span className="font-bold text-saffron-900 dark:text-orange-400 block uppercase text-[10px] tracking-wider">
                  Occasion / पर्व और समय
                </span>
                <p className="font-semibold text-text-primary">{occasion}</p>
              </div>
            )}
            {estimatedTime && (
              <div className="space-y-1">
                <span className="font-bold text-saffron-900 dark:text-orange-400 block uppercase text-[10px] tracking-wider">
                  Read Time / पाठ समय
                </span>
                <p className="font-semibold text-text-primary">{estimatedTime}</p>
              </div>
            )}
            {significance && (
              <div className="col-span-1 md:col-span-3 space-y-1 pt-2 border-t border-border-color/40">
                <span className="font-bold text-saffron-900 dark:text-orange-400 block uppercase text-[10px] tracking-wider">
                  Significance / महत्व
                </span>
                <p className="text-xs sm:text-sm leading-relaxed">{significance}</p>
              </div>
            )}
          </div>
        )}

        {/* Japa Mala Counter Ring (for mantras, if applicable) */}
        {japaComponent && (
          <div className="p-4 bg-card-bg border border-border-color rounded-2xl shadow-sm">
            {japaComponent}
          </div>
        )}

        {/* Verses Render Container */}
        <div 
          ref={scrollContainerRef}
          className="space-y-4 print:space-y-6"
          style={{ fontSize: `${fontSize}px` }}
        >
          {verses.map((verse, idx) => (
            <div 
              key={idx}
              className={`transition-all duration-300 rounded-2xl ${
                readIndex === idx 
                  ? 'ring-4 ring-[#9F2800]/20 bg-[#9F2800]/5 scale-[1.01]' 
                  : ''
              }`}
            >
              <VerseBlock
                verseNumber={verse.number}
                sanskrit={verse.sanskrit}
                transliteration={verse.transliteration}
                meaning={verse.meaning}
                isRefrain={verse.isRefrain}
                showTransliteration={showTransliteration}
                showMeaning={showMeaning}
                type={verse.type}
              />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
