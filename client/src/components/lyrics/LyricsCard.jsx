import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Sparkles, Award } from 'lucide-react';

export default function LyricsCard({
  title,
  titleHindi,
  type,
  deity,
  slug,
  author,
  versesCount,
  resumePath,
  significance
}) {
  const getDeityColor = (deityName) => {
    switch (deityName?.toLowerCase()) {
      case 'ganesha': return 'from-orange-500/10 to-red-500/10 border-orange-500/30 text-orange-700 dark:text-orange-400';
      case 'shiva': return 'from-blue-500/10 to-teal-500/10 border-blue-500/30 text-blue-700 dark:text-blue-400';
      case 'vishnu': return 'from-yellow-500/10 to-amber-500/10 border-yellow-500/30 text-amber-700 dark:text-amber-400';
      case 'durga':
      case 'devi': return 'from-red-500/10 to-pink-500/10 border-red-500/30 text-red-700 dark:text-red-400';
      case 'hanuman': return 'from-amber-600/10 to-orange-600/10 border-orange-600/30 text-orange-800 dark:text-orange-400';
      case 'lakshmi': return 'from-emerald-500/10 to-pink-500/10 border-pink-500/30 text-pink-700 dark:text-pink-400';
      case 'saraswati': return 'from-sky-300/10 to-white/10 border-sky-400/30 text-sky-700 dark:text-sky-400';
      default: return 'from-amber-500/10 to-yellow-500/10 border-amber-500/30 text-amber-800 dark:text-amber-400';
    }
  };

  const colorClasses = getDeityColor(deity);

  return (
    <div className="relative group rounded-2xl border border-[#F5A623] hover:border-[#8B1A00] bg-card-bg p-5 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      
      {/* Background soft gradient based on deity */}
      <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses.split(' ').slice(0,2).join(' ')} opacity-30 rounded-2xl pointer-events-none transition-opacity group-hover:opacity-40`} />

      <div className="relative space-y-3">
        {/* Top badges */}
        <div className="flex items-center justify-between">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${colorClasses.split(' ').slice(2,4).join(' ')}`}>
            {deity}
          </span>
          {resumePath && (
            <Link 
              to={resumePath} 
              className="inline-flex items-center space-x-1 text-[9px] font-bold bg-[#8B1A00] text-white px-2 py-0.5 rounded-full animate-pulse hover:bg-saffron-900 transition-colors"
            >
              <Sparkles className="w-2.5 h-2.5" />
              <span>Resume</span>
            </Link>
          )}
        </div>

        {/* Title and Sanskrit Text */}
        <div className="space-y-1">
          {titleHindi && (
            <h3 className="text-sm font-devanagari text-text-secondary/80 font-semibold">
              {titleHindi}
            </h3>
          )}
          <h2 className="text-lg font-serif font-bold text-text-primary group-hover:text-saffron-900 transition-colors">
            {title}
          </h2>
        </div>

        {/* Meta / Significance */}
        {author && (
          <p className="text-[11px] text-text-secondary/70 italic">
            By {author}
          </p>
        )}
        
        {significance && (
          <p className="text-xs text-text-secondary/80 line-clamp-2 leading-relaxed">
            {significance}
          </p>
        )}
      </div>

      {/* Action Button & Metadata */}
      <div className="relative mt-4 pt-4 border-t border-border-color/60 flex items-center justify-between">
        <span className="text-[10px] text-text-secondary/60 flex items-center space-x-1">
          <BookOpen className="w-3.5 h-3.5" />
          <span>{versesCount ? `${versesCount} Verses` : 'Full Text'}</span>
        </span>

        <Link
          to={`/lyrics/${type}/${slug}`}
          className="inline-flex items-center space-x-1 px-4 py-1.5 rounded-lg bg-gradient-to-r from-saffron-900 to-amber-700 hover:from-saffron-950 hover:to-amber-800 text-gold text-xs font-bold shadow-md hover:shadow-lg transition-all duration-200"
        >
          <span>Read</span>
        </Link>
      </div>
    </div>
  );
}
