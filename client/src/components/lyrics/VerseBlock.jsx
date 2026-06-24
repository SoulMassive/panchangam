import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function VerseBlock({
  verseNumber,
  sanskrit,
  transliteration,
  meaning,
  isRefrain = false,
  showTransliteration = true,
  showMeaning = true,
  type = 'shloka' // doha, chaupai, shloka, verse
}) {
  const [meaningExpanded, setMeaningExpanded] = useState(true);

  // If this is a doha or a refrain, it gets a distinct dark maroon styling.
  const isDohaOrRefrain = isRefrain || type?.toLowerCase() === 'doha';

  return (
    <div className="w-full space-y-2 py-2 print:break-inside-avoid">
      {/* Verse container */}
      <div 
        className={`relative p-5 rounded-xl border transition-all ${
          isDohaOrRefrain 
            ? 'bg-[#5C1A00] text-gold border-[#D4AF37] shadow-md' 
            : 'bg-[#FFFDF9] border-[#E8D8C8] border-l-4 border-l-[#9F2800] dark:bg-[#1C120C] dark:border-[#3D261A] dark:border-l-[#E64A19] text-text-primary'
        }`}
      >
        {/* Verse Number badge */}
        {verseNumber && (
          <span 
            className={`absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full ${
              isDohaOrRefrain 
                ? 'bg-gold/20 text-gold border border-gold/40' 
                : 'bg-saffron-900/10 text-saffron-900 dark:bg-orange-500/10 dark:text-orange-400 border border-saffron-900/20'
            }`}
          >
            {type?.toUpperCase()} {verseNumber}
          </span>
        )}

        {/* Sanskrit Text */}
        {sanskrit && (
          <div 
            className={`font-devanagari text-lg sm:text-xl font-bold text-center leading-loose tracking-wide whitespace-pre-line py-2 ${
              isDohaOrRefrain ? 'text-[#FFFDF0]' : 'text-text-primary'
            }`}
          >
            {sanskrit}
          </div>
        )}

        {/* Transliteration */}
        {showTransliteration && transliteration && (
          <div 
            className={`text-xs sm:text-sm text-center italic leading-relaxed pt-2 border-t border-dashed whitespace-pre-line ${
              isDohaOrRefrain 
                ? 'border-gold/20 text-amber-200/90' 
                : 'border-border-color/60 text-text-secondary/80'
            }`}
          >
            {transliteration}
          </div>
        )}
      </div>

      {/* Meaning block - light amber background and collapsible */}
      {showMeaning && meaning && (
        <div className="w-full">
          <div 
            className="flex items-center justify-between px-4 py-2 bg-[#FFF8E7] dark:bg-[#251A10] border border-[#F5A623]/20 rounded-t-lg cursor-pointer hover:bg-[#FFF3D0] transition-colors"
            onClick={() => setMeaningExpanded(!meaningExpanded)}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-text-secondary">
              Meaning / अनुवाद
            </span>
            <button className="text-text-secondary">
              {meaningExpanded ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
          
          {meaningExpanded && (
            <div className="p-4 bg-[#FFFBF0] dark:bg-[#1E140C] border-x border-b border-[#F5A623]/20 rounded-b-lg text-xs sm:text-sm text-text-secondary leading-relaxed whitespace-pre-line">
              {meaning}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
