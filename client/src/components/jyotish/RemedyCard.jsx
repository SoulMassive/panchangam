import React from 'react';
import { usePanchang } from '../../context/PanchangContext';
import { Sparkles, Calendar, Heart } from 'lucide-react';

export default function RemedyCard({ remedy, type }) {
  const { language } = usePanchang();

  if (!remedy) return null;

  return (
    <div className="bg-[#FFF8E7] border border-[#F5A623] rounded-2xl p-5 shadow-sm space-y-4 font-sans text-xs relative overflow-hidden">
      <div className="flex items-center justify-between border-b border-border-color/30 pb-2">
        <h4 className="text-sm font-bold text-saffron-900 font-serif flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-saffron-900" />
          <span>{language === 'hi' ? remedy.nameHi || remedy.name : remedy.name}</span>
        </h4>
        <span className="px-2 py-0.5 rounded bg-saffron-900/10 text-saffron-900 font-bold text-[10px] uppercase tracking-wider">
          {type === 'gemstone' ? (language === 'hi' ? 'रत्न' : 'Gemstone') : (language === 'hi' ? 'रुद्राक्ष' : 'Rudraksha')}
        </span>
      </div>

      <div className="space-y-3 leading-relaxed text-text-primary">
        <p className="italic text-text-secondary">
          {language === 'hi' ? remedy.descriptionHi || remedy.description : remedy.description}
        </p>

        <div className="grid grid-cols-2 gap-3 bg-bg-secondary p-3 rounded-lg border border-border-color/30 text-[10px]">
          {type === 'gemstone' ? (
            <>
              <div>
                <strong>{language === 'hi' ? 'पहनने की अंगुली:' : 'Wearing Finger:'}</strong><br />
                {language === 'hi' ? remedy.fingerHi || remedy.finger : remedy.finger}
              </div>
              <div>
                <strong>{language === 'hi' ? 'उपयुक्त धातु:' : 'Suitable Metal:'}</strong><br />
                {language === 'hi' ? remedy.metalHi || remedy.metal : remedy.metal}
              </div>
              <div>
                <strong>{language === 'hi' ? 'शुभ दिन:' : 'Auspicious Day:'}</strong><br />
                {language === 'hi' ? remedy.dayHi || remedy.day : remedy.day}
              </div>
              <div>
                <strong>{language === 'hi' ? 'उपरत्न:' : 'Alternative Gem:'}</strong><br />
                {language === 'hi' ? remedy.alternativeHi || remedy.alternative : remedy.alternative}
              </div>
            </>
          ) : (
            <>
              <div>
                <strong>{language === 'hi' ? 'धारी (मुखी):' : 'Mukhi (Faces):'}</strong><br />
                {remedy.mukhi} {language === 'hi' ? 'मुखी' : 'Mukhi'}
              </div>
              <div>
                <strong>{language === 'hi' ? 'सम्बन्धित ग्रह:' : 'Ruling Planet:'}</strong><br />
                {language === 'hi' ? remedy.planetHi || remedy.planet : remedy.planet}
              </div>
              <div>
                <strong>{language === 'hi' ? 'पहनने का दिन:' : 'Wearing Day:'}</strong><br />
                {language === 'hi' ? remedy.dayHi || remedy.day : remedy.day}
              </div>
              <div>
                <strong>{language === 'hi' ? 'पहनने की विधि:' : 'Wearing Method:'}</strong><br />
                {language === 'hi' ? remedy.methodHi || remedy.method : remedy.method}
              </div>
            </>
          )}
        </div>

        {remedy.mantra && (
          <div className="border-t border-border-color/20 pt-2 text-[10px] text-text-secondary">
            <strong>{language === 'hi' ? 'मंत्र:' : 'Mantra:'}</strong>
            <span className="block bg-[#8B1A00]/5 text-[#8B1A00] font-serif font-bold italic px-3 py-1.5 rounded border border-[#8B1A00]/10 mt-1">
              "{remedy.mantra}"
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
