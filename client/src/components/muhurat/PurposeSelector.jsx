import React from 'react';
import { Heart, Home, Key, Car, Briefcase, GraduationCap, Plane, Activity, ShieldAlert, Award, PiggyBank } from 'lucide-react';

export default function PurposeSelector({ selectedPurpose, onSelect }) {
  const purposes = [
    { id: 'marriage', label: 'Marriage / Vivah', icon: Heart, color: 'text-red-500 bg-red-500/10' },
    { id: 'griha_pravesh', label: 'Griha Pravesh', icon: Home, color: 'text-saffron-900 bg-saffron-900/10' },
    { id: 'property', label: 'Property Purchase', icon: Key, color: 'text-amber-600 bg-amber-600/10' },
    { id: 'vehicle', label: 'Vehicle Purchase', icon: Car, color: 'text-blue-600 bg-blue-600/10' },
    { id: 'business', label: 'New Business / Shop', icon: Briefcase, color: 'text-emerald-600 bg-emerald-600/10' },
    { id: 'education', label: 'Education / Admission', icon: GraduationCap, color: 'text-purple-600 bg-purple-600/10' },
    { id: 'travel', label: 'Travel / Journey', icon: Plane, color: 'text-cyan-600 bg-cyan-600/10' },
    { id: 'medical', label: 'Medical / Surgery', icon: Activity, color: 'text-rose-600 bg-rose-600/10' },
    { id: 'investment', label: 'Investment / Gold', icon: PiggyBank, color: 'text-yellow-600 bg-yellow-650/10' }
  ];

  return (
    <div className="space-y-4 font-sans text-xs">
      <h3 className="text-sm font-bold uppercase tracking-wider text-text-primary flex items-center gap-2">
        <Award className="w-4 h-4 text-saffron-900" />
        Select Purpose for Auspicious Date Search
      </h3>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {purposes.map((p) => {
          const Icon = p.icon;
          const isActive = selectedPurpose === p.id;
          const borderClass = isActive 
            ? 'border-2 border-saffron-900 bg-saffron-50/10 scale-102 shadow-xs' 
            : 'border border-border-color bg-card-bg hover:border-saffron-900/30';

          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelect(p.id)}
              className={`flex items-center space-x-3 p-3 rounded-2xl transition-all duration-200 text-left ${borderClass}`}
            >
              <div className={`p-2 rounded-xl shrink-0 ${p.color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className="font-serif font-black text-text-primary text-[11px] leading-tight">
                {p.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
