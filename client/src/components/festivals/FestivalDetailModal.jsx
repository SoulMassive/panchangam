import React from 'react';
import { X, CheckSquare, Square, Printer, Share2, Calendar } from 'lucide-react';
import { usePanchang } from '../../context/PanchangContext';

export default function FestivalDetailModal({ isOpen, onClose, festival }) {
  const { language } = usePanchang();
  const [checkedItems, setCheckedItems] = React.useState({});

  if (!isOpen || !festival) return null;

  const title = language === 'hi' ? festival.nameHi || festival.name : festival.name;
  const desc = language === 'hi' ? festival.descriptionHi || festival.description : festival.description;
  const sig = language === 'hi' ? festival.significanceHi || festival.significance : festival.significance;

  const toggleCheck = (idx) => {
    setCheckedItems(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const printDiv = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/55 backdrop-blur-xs font-sans print:relative print:bg-white print:z-auto">
      {/* Modal Container */}
      <div className="w-full max-w-lg h-full bg-card-bg border-l border-border-color shadow-2xl overflow-y-auto flex flex-col justify-between print:w-full print:h-auto print:border-none print:shadow-none">
        
        {/* Header */}
        <div className="p-5 border-b border-border-color/30 flex items-center justify-between bg-gradient-to-r from-saffron-900/10 to-amber-700/5 print:hidden">
          <div className="flex items-center space-x-2">
            <span className="text-[9px] font-black uppercase bg-saffron-900 text-gold px-2 py-0.5 rounded">
              {festival.category}
            </span>
            <span className="text-xs text-text-secondary font-mono flex items-center">
              <Calendar className="w-3.5 h-3.5 mr-1" />
              {festival.dateRule?.month} Month
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-text-secondary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 flex-1 space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-serif font-black text-saffron-900 dark:text-orange-400">
              {title}
            </h2>
            {festival.alternateNames && festival.alternateNames.length > 0 && (
              <p className="text-xs text-text-secondary italic">
                Also known as: {festival.alternateNames.join(', ')}
              </p>
            )}
            {festival.dateRule && (
              <div className="p-3 rounded-xl bg-bg-secondary border border-border-color/30 text-xs text-text-secondary flex justify-between items-center">
                <span>Rule: {festival.dateRule.paksha} Paksha, Tithi {festival.dateRule.tithi}</span>
                <span className="font-bold text-amber-800">{festival.duration} Days Duration</span>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="space-y-1.5 text-xs text-text-primary leading-relaxed border-l-2 border-saffron-900/50 pl-3">
            <h4 className="font-bold text-[10px] uppercase text-text-secondary tracking-widest">Description</h4>
            <p>{desc}</p>
          </div>

          {/* Significance */}
          <div className="space-y-2">
            <h4 className="font-serif font-black text-sm text-saffron-900 flex items-center gap-1.5">
              🔱 Spiritual Significance
            </h4>
            <p className="text-xs text-text-secondary leading-relaxed">{sig}</p>
          </div>

          {/* Key Rituals */}
          {festival.rituals && festival.rituals.length > 0 && (
            <div className="space-y-3 bg-bg-secondary border border-border-color/30 rounded-2xl p-4">
              <h4 className="font-bold text-xs text-text-primary uppercase tracking-wider">
                Key Rituals & Customs
              </h4>
              <ul className="list-disc pl-4 space-y-2 text-xs text-text-secondary leading-relaxed">
                {festival.rituals.map((rit, idx) => (
                  <li key={idx}>{rit}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Fasting Rules */}
          {festival.fastingRules && (
            <div className="space-y-2 border-t border-border-color/20 pt-4">
              <h4 className="font-serif font-black text-sm text-red-650">
                ⚠️ Fasting Guidelines
              </h4>
              <p className="text-xs text-text-secondary leading-relaxed">
                {festival.fastingRules}
              </p>
            </div>
          )}

          {/* Puja Items Checklist */}
          {festival.pujaItems && festival.pujaItems.length > 0 && (
            <div className="space-y-3 border-t border-border-color/20 pt-4 print:block">
              <div className="flex justify-between items-center print:hidden">
                <h4 className="font-bold text-xs text-text-primary uppercase tracking-wider">
                  Puja Samagri Checklist
                </h4>
                <button 
                  onClick={printDiv}
                  className="flex items-center space-x-1 text-[10px] font-black uppercase text-saffron-900 hover:underline"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Checklist</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {festival.pujaItems.map((item, idx) => (
                  <div 
                    key={idx}
                    onClick={() => toggleCheck(idx)}
                    className="flex items-center space-x-2 text-xs text-text-secondary cursor-pointer hover:text-text-primary select-none print:pointer-events-none"
                  >
                    {checkedItems[idx] ? (
                      <CheckSquare className="w-4 h-4 text-green-600 shrink-0 print:hidden" />
                    ) : (
                      <Square className="w-4 h-4 text-text-secondary/50 shrink-0 print:hidden" />
                    )}
                    <span className={checkedItems[idx] ? 'line-through opacity-60' : ''}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border-color/30 bg-bg-secondary flex justify-between items-center print:hidden">
          <button
            onClick={printDiv}
            className="flex items-center space-x-1 px-4 py-2 rounded-xl bg-white hover:bg-black/5 dark:bg-black/20 dark:hover:bg-white/5 border border-border-color text-xs font-bold text-text-primary transition-all shadow-xs"
          >
            <Printer className="w-4 h-4" />
            <span>Print Details</span>
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-saffron-900 text-gold hover:bg-saffron-950 text-xs font-bold transition-all shadow-md"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
