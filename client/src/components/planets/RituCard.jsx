import React from 'react';
import { Sun, ShieldAlert, Sparkles, BookOpen } from 'lucide-react';
import { usePanchang } from '../../context/PanchangContext';

export default function RituCard({ ritu, isActive }) {
  const { language } = usePanchang();

  return (
    <div
      className={`relative bg-card-bg border rounded-3xl p-6 transition-all duration-300 flex flex-col justify-between space-y-4 hover:shadow-xl hover:-translate-y-1 ${
        isActive
          ? 'border-saffron-900 shadow-md ring-1 ring-saffron-900/30'
          : 'border-border-color'
      }`}
    >
      {/* Active Season Badge */}
      {isActive && (
        <span className="absolute -top-3 left-6 inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-gradient-to-r from-saffron-900 to-amber-700 text-gold shadow-md">
          <Sun className="w-3 h-3 animate-spin-slow text-gold" />
          <span>{language === 'hi' ? 'सक्रिय ऋतु' : 'Active Season'}</span>
        </span>
      )}

      {/* Ritu Header */}
      <div className="space-y-1 pt-1">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-serif font-black text-saffron-900 tracking-wide font-devanagari">
              {language === 'hi' ? ritu.hindi : ritu.sanskrit}
            </h3>
            <p className="text-xs text-text-secondary/70 font-semibold uppercase tracking-wider">
              {ritu.english} ({language === 'hi' ? ritu.sanskrit : ritu.hindi})
            </p>
          </div>
          <span className="text-2xl font-mono opacity-80 text-saffron-900/40">
            {ritu.id === 'vasanta' && '🌸'}
            {ritu.id === 'grishma' && '☀️'}
            {ritu.id === 'varsha' && '🌧️'}
            {ritu.id === 'sharad' && '🍂'}
            {ritu.id === 'hemanta' && '❄️'}
            {ritu.id === 'shishira' && '☃️'}
          </span>
        </div>
      </div>

      {/* Detail Specs */}
      <div className="space-y-2 text-xs text-text-secondary">
        <div className="flex justify-between border-b border-border-color/30 pb-1.5">
          <span className="font-semibold">{language === 'hi' ? 'सौर देशांतर' : 'Sun Longitude'}</span>
          <span className="font-bold text-text-primary">
            {ritu.sunLongitudeStart}° – {ritu.sunLongitudeEnd}°
          </span>
        </div>
        <div className="flex justify-between border-b border-border-color/30 pb-1.5">
          <span className="font-semibold">{language === 'hi' ? 'वैदिक महीने' : 'Vedic Months'}</span>
          <span className="font-bold text-text-primary">
            {ritu.months.join(language === 'hi' ? ' – ' : ' & ')}
          </span>
        </div>
        <div className="flex justify-between border-b border-border-color/30 pb-1.5">
          <span className="font-semibold">{language === 'hi' ? 'अनुमानित अवधि' : 'Approximate Period'}</span>
          <span className="font-bold text-text-primary">{ritu.gregorianApprox}</span>
        </div>
        <div className="flex justify-between border-b border-border-color/30 pb-1.5">
          <span className="font-semibold">{language === 'hi' ? 'अधिष्ठाता देवता' : 'Presiding Deity'}</span>
          <span className="font-bold text-saffron-900 flex items-center gap-1 font-serif">
            <Sparkles className="w-3.5 h-3.5 text-saffron-900" />
            {ritu.deity}
          </span>
        </div>

        {/* Characteristics */}
        <div className="pt-2 space-y-1">
          <span className="font-semibold text-[10px] text-text-secondary/60 uppercase tracking-wider flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-saffron-900" />
            <span>{language === 'hi' ? 'विशेषताएं और त्योहार' : 'Characteristics & Festivals'}</span>
          </span>
          <p className="text-[11px] leading-relaxed text-text-primary bg-bg-secondary/40 p-2.5 rounded-xl border border-border-color/20 italic">
            {ritu.characteristics}
          </p>
        </div>
      </div>
    </div>
  );
}
