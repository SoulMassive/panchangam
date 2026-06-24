import React from 'react';
import { usePanchang } from '../../context/PanchangContext';
import { BookOpen, Sparkles } from 'lucide-react';

export default function DeityCard({ deity, onClick }) {
  const { language } = usePanchang();
  if (!deity) return null;

  const displayName = language === 'hi' ? deity.sanskritName || deity.name : deity.name;
  
  return (
    <div 
      onClick={onClick}
      className="deity-card border border-[var(--deity-card-border)] bg-[var(--deity-card-bg)] text-[#2C1008] p-5 rounded-2xl flex flex-col justify-between h-full hover:shadow-lg transition-all duration-300 cursor-pointer text-xs"
    >
      <div className="space-y-3">
        {/* Title row */}
        <div className="flex justify-between items-start">
          <span className="text-[9px] font-black uppercase bg-[#8B1A00]/10 text-[#8B1A00] px-2 py-0.5 rounded border border-[#8B1A00]/20">
            {deity.category}
          </span>
          {deity.associatedDay && (
            <span className="text-[9px] text-[#2C1008]/70 font-bold uppercase">
              {deity.associatedDay}
            </span>
          )}
        </div>

        {/* Name and Sanskrit */}
        <div className="space-y-1">
          <h3 className="text-lg font-serif font-black text-[#8B1A00] flex items-center gap-1.5">
            {displayName}
          </h3>
          {deity.epithets && deity.epithets.length > 0 && (
            <p className="text-[10px] text-[#2C1008]/60 italic truncate">
              {deity.epithets.join(' • ')}
            </p>
          )}
        </div>

        {/* Attributes list */}
        <div className="grid grid-cols-2 gap-2 text-[10px] bg-white/40 p-2.5 rounded-xl border border-[var(--deity-card-border)]/20">
          <div>
            <span className="font-semibold text-[#8B1A00]">Consort:</span>
            <p className="text-[#2C1008]/85">{deity.consort || 'None'}</p>
          </div>
          <div>
            <span className="font-semibold text-[#8B1A00]">Vehicle:</span>
            <p className="text-[#2C1008]/85">{deity.vehicle || 'None'}</p>
          </div>
          {deity.sacredColor && (
            <div>
              <span className="font-semibold text-[#8B1A00]">Color:</span>
              <p className="text-[#2C1008]/85">{deity.sacredColor}</p>
            </div>
          )}
          {deity.sacredFood && (
            <div>
              <span className="font-semibold text-[#8B1A00]">Bhog:</span>
              <p className="text-[#2C1008]/85 truncate" title={deity.sacredFood}>{deity.sacredFood}</p>
            </div>
          )}
        </div>

        {/* Primary Mantra */}
        {deity.primaryMantra && (
          <div className="bg-[#8B1A00]/5 p-2 rounded-lg border border-[#8B1A00]/10 text-center font-serif text-[11px] font-bold text-[#8B1A00] italic">
            ✨ "{deity.primaryMantra}"
          </div>
        )}
      </div>

      <div className="border-t border-[#8B1A00]/10 pt-3 mt-4 flex items-center justify-between text-[10px] text-[#8B1A00] font-black uppercase">
        <span className="flex items-center gap-1">
          <BookOpen className="w-3.5 h-3.5" />
          View Temple Profiles
        </span>
        <Sparkles className="w-3.5 h-3.5 text-[#E8901A]" />
      </div>
    </div>
  );
}
