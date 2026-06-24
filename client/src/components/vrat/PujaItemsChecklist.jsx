import React, { useState } from 'react';
import { CheckSquare, Square, Printer, ClipboardCheck } from 'lucide-react';

export default function PujaItemsChecklist({ items = [] }) {
  const [checked, setChecked] = useState({});

  const toggleCheck = (idx) => {
    setChecked(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  if (!items || items.length === 0) return null;

  return (
    <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm font-sans space-y-4">
      <div className="flex justify-between items-center border-b border-border-color/30 pb-3 print:hidden">
        <h3 className="font-serif font-black text-sm text-saffron-900 flex items-center gap-1.5">
          <ClipboardCheck className="w-5 h-5" />
          Puja Samagri Checklist
        </h3>
        <button
          onClick={handlePrint}
          className="flex items-center space-x-1 px-3 py-1.5 rounded-xl border border-border-color bg-bg-secondary/40 hover:bg-bg-secondary text-xs font-bold text-text-secondary hover:text-text-primary transition-all"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print List</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs select-none">
        {items.map((item, idx) => (
          <div
            key={idx}
            onClick={() => toggleCheck(idx)}
            className="flex items-start space-x-2 text-text-secondary cursor-pointer hover:text-text-primary py-1 transition-colors"
          >
            {checked[idx] ? (
              <CheckSquare className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
            ) : (
              <Square className="w-4 h-4 text-text-secondary/40 shrink-0 mt-0.5" />
            )}
            <span className={`leading-tight ${checked[idx] ? 'line-through opacity-50 text-green-700/80 font-medium' : ''}`}>
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
