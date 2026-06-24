import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, HelpCircle } from 'lucide-react';

export default function FastingRulesCard({ 
  vratName, 
  strict = [], 
  lenient = [], 
  allowed = [], 
  avoid = [], 
  breakFastRule 
}) {
  const [activeTab, setActiveTab] = useState('lenient'); // strict or lenient

  return (
    <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm font-sans space-y-5">
      {/* Header and toggle tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-color/30 pb-3">
        <div>
          <h3 className="text-base font-serif font-black text-saffron-900">
            Fasting Guidelines & Rules
          </h3>
          <p className="text-[10px] text-text-secondary">
            Allowed and avoided foods for observing {vratName} fast.
          </p>
        </div>

        {/* Strict vs Lenient toggle */}
        {(strict.length > 0 || lenient.length > 0) && (
          <div className="flex bg-bg-secondary p-1 rounded-xl border border-border-color/50 self-start text-[10px] font-black uppercase">
            {lenient.length > 0 && (
              <button
                onClick={() => setActiveTab('lenient')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'lenient' 
                    ? 'bg-saffron-900 text-gold shadow-xs' 
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                Lenient Fast
              </button>
            )}
            {strict.length > 0 && (
              <button
                onClick={() => setActiveTab('strict')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'strict' 
                    ? 'bg-saffron-900 text-gold shadow-xs' 
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                Strict Fast
              </button>
            )}
          </div>
        )}
      </div>

      {/* Strict vs Lenient description */}
      {activeTab === 'strict' && strict.length > 0 && (
        <div className="bg-orange-500/5 border border-orange-500/20 p-3.5 rounded-xl text-xs text-orange-950 dark:text-orange-300 leading-relaxed flex gap-2">
          <AlertTriangle className="w-5 h-5 shrink-0 text-orange-700" />
          <div>
            <strong>Strict Fasting Rules:</strong>
            <ul className="list-disc pl-4 mt-1 space-y-1">
              {strict.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'lenient' && lenient.length > 0 && (
        <div className="bg-green-500/5 border border-green-500/20 p-3.5 rounded-xl text-xs text-green-950 dark:text-green-300 leading-relaxed flex gap-2">
          <HelpCircle className="w-5 h-5 shrink-0 text-green-700" />
          <div>
            <strong>Lenient / Partial Fasting:</strong>
            <ul className="list-disc pl-4 mt-1 space-y-1">
              {lenient.map((l, i) => <li key={i}>{l}</li>)}
            </ul>
          </div>
        </div>
      )}

      {/* Allowed vs Avoided Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        {/* Allowed list */}
        {allowed.length > 0 && (
          <div className="allowed-list border-l-3 border-[#2E7D32] bg-[#E8F5E9]/10 p-4 rounded-r-2xl space-y-3">
            <h4 className="font-bold text-[#2E7D32] uppercase tracking-wider flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              Allowed Foods (स्वीकार्य भोजन)
            </h4>
            <ul className="list-disc pl-4 space-y-1.5 text-text-secondary leading-relaxed">
              {allowed.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        )}

        {/* Avoid list */}
        {avoid.length > 0 && (
          <div className="avoid-list border-l-3 border-[#C62828] bg-[#FFEBEE]/10 p-4 rounded-r-2xl space-y-3">
            <h4 className="font-bold text-[#C62828] uppercase tracking-wider flex items-center gap-1">
              <AlertTriangle className="w-4 h-4" />
              Avoided Foods (वर्जित भोजन)
            </h4>
            <ul className="list-disc pl-4 space-y-1.5 text-text-secondary leading-relaxed">
              {avoid.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        )}
      </div>

      {/* Fast breaking rule */}
      {breakFastRule && (
        <div className="bg-bg-secondary p-3.5 rounded-xl border border-border-color text-xs leading-relaxed">
          <strong className="text-saffron-900 block border-b border-border-color/20 pb-1.5 mb-1.5">
            How to break the fast (व्रत पारणा नियम):
          </strong>
          <p className="text-text-secondary">{breakFastRule}</p>
        </div>
      )}
    </div>
  );
}
