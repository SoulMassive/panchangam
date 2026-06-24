import React, { useState } from 'react';
import { Calendar, Clock, Star, Share2, Printer, Link, Check, BookOpen } from 'lucide-react';
import { getScoreBadgeColor } from '../../utils/calculations/muhurat';

export default function MuhuratResultCard({ 
  date, 
  tithi, 
  nakshatra, 
  lagna, 
  startTime, 
  endTime, 
  duration, 
  score, 
  purpose,
  reason,
  avoidPeriods = []
}) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const getScoreLabel = (sc) => {
    if (sc >= 80) return "Excellent";
    if (sc >= 60) return "Good";
    if (sc >= 40) return "Average";
    return "Avoid";
  };

  const handleCopy = (e) => {
    e.stopPropagation();
    const shareText = `Auspicious Muhurat for ${purpose} on ${date.toDateString()}: ${startTime} to ${endTime} (Score: ${score}/100)`;
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = (e) => {
    e.stopPropagation();
    window.print();
  };

  return (
    <div 
      onClick={() => setExpanded(!expanded)}
      className="bg-card-bg border border-border-color rounded-2xl p-4 sm:p-5 shadow-xs hover:shadow-md hover:border-saffron-900/40 cursor-pointer transition-all duration-200 space-y-4 font-sans"
    >
      {/* Top Header Row */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-saffron-900 uppercase tracking-widest block">
            {purpose} Slot
          </span>
          <h4 className="font-serif font-black text-sm sm:text-base text-text-primary">
            {date.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </h4>
        </div>

        {/* Score Badge */}
        <div className="flex flex-col items-end">
          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${getScoreBadgeColor(score)}`}>
            {getScoreLabel(score)} ({score})
          </span>
        </div>
      </div>

      {/* Basic Slot Details */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs border-t border-b border-border-color/20 py-3 text-text-secondary">
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-saffron-900 shrink-0" />
          <div className="flex flex-col">
            <span className="text-[9px] font-bold uppercase tracking-wider text-text-secondary/50">Time Window</span>
            <span className="font-bold text-text-primary">{startTime} - {endTime}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Calendar className="w-4 h-4 text-saffron-900 shrink-0" />
          <div className="flex flex-col">
            <span className="text-[9px] font-bold uppercase tracking-wider text-text-secondary/50">Duration</span>
            <span className="font-bold text-text-primary">{duration}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Star className="w-4 h-4 text-amber-500 shrink-0" />
          <div className="flex flex-col">
            <span className="text-[9px] font-bold uppercase tracking-wider text-text-secondary/50">Nakshatra</span>
            <span className="font-bold text-text-primary">{nakshatra}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <BookOpen className="w-4 h-4 text-saffron-900 shrink-0" />
          <div className="flex flex-col">
            <span className="text-[9px] font-bold uppercase tracking-wider text-text-secondary/50">Lagna / Asc</span>
            <span className="font-bold text-text-primary">{lagna}</span>
          </div>
        </div>
      </div>

      {/* Expanded Astrological Breakdown */}
      {expanded && (
        <div className="pt-2 text-xs space-y-3 animate-in slide-in-from-top-2 duration-200">
          {reason && (
            <div className="p-3 rounded-xl bg-bg-secondary border border-border-color/30">
              <strong className="text-saffron-950 font-bold block mb-1">Auspicious Factors</strong>
              <p className="text-text-secondary leading-relaxed">{reason}</p>
            </div>
          )}

          {avoidPeriods.length > 0 && (
            <div className="p-3 rounded-xl bg-red-50/20 border border-red-200/40">
              <strong className="text-red-950 font-bold block mb-1">Inauspicious Windows to Avoid</strong>
              <ul className="list-disc pl-4 space-y-1 text-text-secondary">
                {avoidPeriods.map((p, pIdx) => (
                  <li key={pIdx}>{p}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Tithi Detail */}
          <div className="flex justify-between items-center text-[10px] text-text-secondary">
            <span>Active Tithi: <strong className="text-text-primary font-bold">{tithi}</strong></span>
            <span>Tap to collapse details</span>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-between items-center pt-1 print:hidden">
        <span className="text-[9px] text-text-secondary font-bold uppercase">
          {expanded ? "Click card to collapse" : "Click card for analysis"}
        </span>

        <div className="flex space-x-2">
          <button
            onClick={handleCopy}
            className="p-2 rounded-xl border border-border-color bg-card-bg text-text-primary hover:bg-bg-secondary transition-all"
            title="Copy Muhurat text"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-600 animate-in zoom-in" />
            ) : (
              <Link className="w-3.5 h-3.5 text-saffron-900" />
            )}
          </button>
          
          <button
            onClick={handlePrint}
            className="p-2 rounded-xl border border-border-color bg-card-bg text-text-primary hover:bg-bg-secondary transition-all"
            title="Print Muhurat details"
          >
            <Printer className="w-3.5 h-3.5 text-saffron-900" />
          </button>
        </div>
      </div>
    </div>
  );
}
