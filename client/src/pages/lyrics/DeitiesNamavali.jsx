import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Play, Pause, RotateCcw, Volume2, Bookmark, Check } from 'lucide-react';
import LyricsLayout from '../../components/lyrics/LyricsLayout';
import { NAMAVALIS } from '../../data/lyrics';

export default function DeitiesNamavali() {
  const { slug } = useParams();
  
  // Recitation / Chanting States
  const [reciting, setReciting] = useState(false);
  const [activeNameIdx, setActiveNameIdx] = useState(-1);
  const [recitationSpeed, setRecitationSpeed] = useState(3000); // 3 seconds per name
  
  const timerRef = useRef(null);
  const utteranceRef = useRef(null);

  // Clean recitation on unmount
  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    };
  }, []);

  // Handle recitation mode auto-advancing and TTS
  useEffect(() => {
    if (reciting && activeNameIdx >= 0) {
      // Trigger voice read aloud if supported
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
        
        const currentName = NAMAVALIS[slug]?.names[activeNameIdx];
        if (currentName) {
          const ttsText = `ॐ ${currentName.name} नमः`;
          const utterance = new SpeechSynthesisUtterance(ttsText);
          utterance.lang = 'hi-IN';
          utterance.rate = 0.8;
          
          window.speechSynthesis.speak(utterance);
          utteranceRef.current = utterance;
        }
      }

      // Scroll active item into view
      const element = document.getElementById(`name-row-${activeNameIdx}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      // Auto advance
      timerRef.current = setTimeout(() => {
        const nextIdx = activeNameIdx + 1;
        if (nextIdx < (NAMAVALIS[slug]?.names.length || 0)) {
          setActiveNameIdx(nextIdx);
        } else {
          setReciting(false);
          setActiveNameIdx(-1);
        }
      }, recitationSpeed);
    }

    return () => clearTimeout(timerRef.current);
  }, [reciting, activeNameIdx, recitationSpeed, slug]);

  const toggleRecitation = () => {
    if (reciting) {
      setReciting(false);
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } else {
      setActiveNameIdx(prev => (prev === -1 ? 0 : prev));
      setReciting(true);
    }
  };

  const resetRecitation = () => {
    setReciting(false);
    setActiveNameIdx(-1);
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  };

  // If a slug is provided, show detailed namavali page
  if (slug) {
    const namavali = NAMAVALIS[slug];
    if (!namavali) {
      return (
        <LyricsLayout title="Namavali Not Found" titleHindi="नामावली अप्राप्य" deity="Default">
          <div className="text-center py-12">
            <h2 className="text-xl font-bold">The requested Namavali was not found.</h2>
            <Link to="/lyrics/deities-namavali" className="mt-4 inline-block text-saffron-900 font-bold hover:underline">
              Return to Deities Namavali
            </Link>
          </div>
        </LyricsLayout>
      );
    }

    return (
      <LyricsLayout
        title={namavali.title}
        titleHindi={namavali.titleHindi}
        subtitle={`${namavali.deity} Ashtottara Shatanamavali`}
        deity={namavali.deity}
        showBackButton={true}
        backPath="/lyrics/deities-namavali"
        breadcrumbs={[
          { label: 'Deities Namavali', path: '/lyrics/deities-namavali' },
          { label: namavali.title }
        ]}
      >
        <div className="space-y-6">
          
          {/* Recitation Control Panel */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-card-bg border border-[#F5A623]/30 rounded-2xl print:hidden shadow-sm">
            <div className="flex items-center space-x-3">
              <button
                onClick={toggleRecitation}
                className={`flex items-center space-x-1.5 px-5 py-2 rounded-full font-bold text-xs shadow-md transition-all ${
                  reciting
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-gradient-to-r from-saffron-900 to-amber-700 text-gold hover:from-saffron-950 hover:to-amber-800'
                }`}
              >
                {reciting ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{reciting ? 'Pause Recitation' : 'Start Recitation Mode'}</span>
              </button>
              
              <button
                onClick={resetRecitation}
                className="p-2 bg-bg-secondary border border-border-color rounded-full hover:bg-saffron-900/10 text-text-secondary"
                title="Reset Chanting"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Recitation Progress / Stats */}
            <div className="flex items-center space-x-4 text-xs font-bold text-text-secondary">
              {activeNameIdx >= 0 && (
                <span className="bg-saffron-900/10 text-saffron-900 px-3 py-1 rounded-lg">
                  Name {activeNameIdx + 1} of {namavali.names.length}
                </span>
              )}

              {/* Speed selector */}
              <div className="flex items-center space-x-1.5">
                <span>Speed:</span>
                <select
                  value={recitationSpeed}
                  onChange={(e) => setRecitationSpeed(parseInt(e.target.value))}
                  className="bg-bg-secondary border border-border-color rounded-lg px-2 py-1 focus:outline-none"
                >
                  <option value="2000">Fast (2s)</option>
                  <option value="3000">Normal (3s)</option>
                  <option value="4000">Slow (4s)</option>
                  <option value="5000">Very Slow (5s)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Names List - 2 Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {namavali.names.map((item, idx) => {
              const isActive = idx === activeNameIdx;
              const isChanted = idx < activeNameIdx;
              
              return (
                <div
                  key={item.number}
                  id={`name-row-${idx}`}
                  onClick={() => {
                    setActiveNameIdx(idx);
                    if (reciting) setReciting(false); // Stop auto-reciting but select
                  }}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    isActive
                      ? 'bg-[#9F2800]/10 border-[#9F2800] ring-2 ring-[#9F2800]/40 scale-[1.01] shadow-md'
                      : isChanted
                      ? 'bg-bg-secondary/40 border-border-color/60 opacity-70'
                      : 'bg-card-bg border-border-color hover:border-saffron-900/60'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      isActive ? 'bg-[#9F2800] text-gold' : 'bg-bg-secondary text-text-secondary/60 border border-border-color'
                    }`}>
                      {item.number}
                    </span>
                    
                    <div className="space-y-0.5">
                      <div className="font-devanagari text-base sm:text-lg font-black text-text-primary">
                        ॐ {item.name} नमः
                      </div>
                      <div className="text-[10px] italic text-text-secondary/70">
                        Om {item.nameRoman} Namaha
                      </div>
                      <div className="text-xs text-text-secondary leading-normal">
                        {item.meaning}
                      </div>
                    </div>
                  </div>

                  {/* Icon indicator */}
                  <div className="shrink-0 pl-2">
                    {isActive ? (
                      <Volume2 className="w-5 h-5 text-saffron-900 animate-bounce" />
                    ) : isChanted ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </LyricsLayout>
    );
  }

  // Index listing view for Namavali
  const namavaliList = Object.values(NAMAVALIS);

  return (
    <LyricsLayout
      title="Deities Namavali"
      titleHindi="अष्टोत्तर शतनामावली"
      subtitle="108 Names of Deities"
      description="Chant the 108 sacred names (Ashtottara Shatanamavali) of major Hindu gods and goddesses with auto-scrolling vocal recitation mode and meanings."
      deity="Shiva"
      breadcrumbs={[{ label: 'Deities Namavali' }]}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {namavaliList.map(namavali => (
          <div
            key={namavali.id}
            className="relative group bg-card-bg border border-[#F5A623] hover:border-[#8B1A00] rounded-2xl p-5 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="space-y-3">
              <span className="text-[10px] font-black bg-saffron-900/10 text-saffron-900 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {namavali.deity}
              </span>
              <div className="space-y-1">
                <span className="text-xs font-devanagari text-text-secondary/70 font-bold block">
                  {namavali.titleHindi}
                </span>
                <h3 className="text-lg font-serif font-black text-text-primary group-hover:text-saffron-900 transition-colors">
                  {namavali.title}
                </h3>
              </div>
              <p className="text-xs text-text-secondary/80">
                108 sacred names with Sanskrit text and English meanings.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-border-color/60 flex items-center justify-end">
              <Link
                to={`/lyrics/deities-namavali/${namavali.id}`}
                className="inline-flex items-center space-x-1 px-4 py-1.5 rounded-lg bg-gradient-to-r from-saffron-900 to-amber-700 text-gold text-xs font-bold shadow-md"
              >
                <span>Read & Chant</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </LyricsLayout>
  );
}
