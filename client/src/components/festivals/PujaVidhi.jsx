import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Printer, CheckSquare, Square, ClipboardList, BookOpen } from 'lucide-react';

export default function PujaVidhi({ pujaName, steps = [], items = [], mantras = [] }) {
  const [checkedItems, setCheckedItems] = useState({});
  const [expandedStep, setExpandedStep] = useState(0);

  const toggleCheck = (idx) => {
    setCheckedItems(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-card-bg border border-border-color rounded-3xl p-5 sm:p-6 shadow-sm space-y-6 font-sans">
      {/* Title block */}
      <div className="border-b border-border-color/30 pb-4 flex justify-between items-center">
        <div>
          <h3 className="font-serif font-black text-base text-saffron-900 flex items-center gap-2">
            <ClipboardList className="w-5 h-5" />
            {pujaName} Vidhi & Procedure
          </h3>
          <p className="text-[10px] text-text-secondary mt-0.5">
            Follow the traditional Shodashopachar steps for performing the puja at home.
          </p>
        </div>
        
        <button
          onClick={handlePrint}
          className="flex items-center space-x-1 px-3 py-1.5 rounded-xl border border-border-color bg-bg-secondary/40 hover:bg-bg-secondary text-xs font-bold text-text-secondary hover:text-text-primary transition-all print:hidden"
        >
          <Printer className="w-4 h-4" />
          <span>Print Guide</span>
        </button>
      </div>

      {/* Puja Items Checklist */}
      {items.length > 0 && (
        <div className="space-y-3 bg-bg-secondary/30 border border-border-color/20 rounded-2xl p-4">
          <h4 className="font-bold text-xs text-text-primary uppercase tracking-wider">
            Required Puja Samagri (Checklist)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {items.map((item, idx) => (
              <div
                key={idx}
                onClick={() => toggleCheck(idx)}
                className="flex items-center space-x-2 text-xs text-text-secondary cursor-pointer hover:text-text-primary select-none"
              >
                {checkedItems[idx] ? (
                  <CheckSquare className="w-4 h-4 text-green-600 shrink-0" />
                ) : (
                  <Square className="w-4 h-4 text-text-secondary/40 shrink-0" />
                )}
                <span className={checkedItems[idx] ? 'line-through opacity-50' : ''}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mantras Section */}
      {mantras.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-bold text-xs text-text-primary uppercase tracking-wider flex items-center gap-1">
            <BookOpen className="w-4 h-4 text-saffron-900" />
            Sacred Mantras
          </h4>
          <div className="space-y-2">
            {mantras.map((m, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-saffron-900/5 border border-saffron-300/10 font-serif text-xs text-[#8B1A00] italic text-center">
                "{m}"
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Steps Accordion */}
      {steps.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-bold text-xs text-text-primary uppercase tracking-wider">
            Puja Steps & Ritual Procedure
          </h4>
          <div className="border border-border-color rounded-2xl overflow-hidden divide-y divide-border-color">
            {steps.map((step, idx) => {
              const isExpanded = expandedStep === idx;
              return (
                <div key={idx} className="bg-card-bg">
                  {/* Step Header */}
                  <div
                    onClick={() => setExpandedStep(isExpanded ? null : idx)}
                    className="flex justify-between items-center p-4 cursor-pointer hover:bg-bg-secondary/40 select-none transition-colors"
                  >
                    <span className="font-bold text-xs text-text-primary flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-saffron-900 text-gold text-[10px] font-black flex items-center justify-center">
                        {idx + 1}
                      </span>
                      {step.title}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-text-secondary" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-text-secondary" />
                    )}
                  </div>

                  {/* Step Body */}
                  {isExpanded && (
                    <div className="px-5 pb-5 pt-1 text-xs text-text-secondary leading-relaxed border-t border-border-color/20 bg-bg-secondary/20">
                      <p>{step.description}</p>
                      {step.mantra && (
                        <div className="mt-3 p-2.5 rounded-lg bg-saffron-900/5 text-[#8B1A00] font-serif font-bold text-center border border-saffron-900/10">
                          {step.mantra}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
