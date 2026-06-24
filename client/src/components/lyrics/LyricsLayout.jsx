import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowLeft, BookOpen, Music } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function LyricsLayout({
  title,
  titleHindi,
  subtitle,
  description,
  deity,
  breadcrumbs = [],
  children,
  showBackButton = false,
  backPath = '/lyrics'
}) {
  const { t } = useTranslation();

  // Simple deity icon mapping to Lucide or SVGs
  const renderDeityIcon = () => {
    switch (deity?.toLowerCase()) {
      case 'ganesha':
      case 'ganesh':
        return (
          <svg className="w-12 h-12 text-gold animate-pulse" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="32" cy="22" r="8" stroke="currentColor" strokeWidth="2" />
            <path d="M24 30C24 40 32 46 32 54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M40 30C40 34 36 38 32 38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="28" cy="20" r="1.5" fill="currentColor" />
            <circle cx="36" cy="20" r="1.5" fill="currentColor" />
          </svg>
        );
      case 'shiva':
      case 'shiv':
        return (
          <svg className="w-12 h-12 text-blue-400" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M32 12C20 12 16 28 16 36C16 46 22 52 32 52C42 52 48 46 48 36C48 28 44 12 32 12Z" stroke="currentColor" strokeWidth="2" />
            <path d="M20 28H44" stroke="currentColor" strokeWidth="2" />
            <path d="M24 36H40" stroke="currentColor" strokeWidth="2" />
            <path d="M32 20V44" stroke="currentColor" strokeWidth="2" />
            <circle cx="32" cy="28" r="3" fill="currentColor" />
          </svg>
        );
      case 'vishnu':
      case 'krishna':
      case 'rama':
        return (
          <svg className="w-12 h-12 text-yellow-500" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
            <path d="M32 8V20M32 44V56M8 32H20M44 32H56" stroke="currentColor" strokeWidth="2" />
            <circle cx="32" cy="32" r="6" fill="currentColor" />
          </svg>
        );
      case 'durga':
      case 'devi':
      case 'lakshmi':
      case 'saraswati':
      case 'parvati':
        return (
          <svg className="w-12 h-12 text-red-500 animate-bounce" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M32 8L44 26L32 44L20 26L32 8Z" stroke="currentColor" strokeWidth="2" />
            <circle cx="32" cy="26" r="4" fill="currentColor" />
            <path d="M12 40C24 40 28 56 32 56C36 56 40 40 52 40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case 'hanuman':
        return (
          <svg className="w-12 h-12 text-orange-500" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M32 10V24M24 16H40" stroke="currentColor" strokeWidth="2" />
            <path d="M16 48C16 38 24 30 32 30C40 30 48 38 48 48H16Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
            <circle cx="32" cy="40" r="4" fill="currentColor" />
          </svg>
        );
      default:
        return <Music className="w-12 h-12 text-gold" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans space-y-6">
      
      {/* Breadcrumbs */}
      <div className="flex items-center space-x-2 text-[10px] sm:text-xs text-text-secondary/70">
        <Link to="/" className="hover:text-saffron-900 transition-colors">Home</Link>
        <span>›</span>
        <Link to="/lyrics" className="hover:text-saffron-900 transition-colors">Lyrics</Link>
        {breadcrumbs.map((crumb, idx) => (
          <React.Fragment key={idx}>
            <span>›</span>
            {crumb.path ? (
              <Link to={crumb.path} className="hover:text-saffron-900 transition-colors">
                {crumb.label}
              </Link>
            ) : (
              <span className="text-text-primary font-semibold">{crumb.label}</span>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Main Banner */}
      <div className="bg-gradient-to-r from-[#9F2800] via-amber-800 to-[#9F2800] rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 bottom-0 opacity-15 flex items-center pr-8 pointer-events-none">
          {renderDeityIcon()}
        </div>

        <div className="relative z-10 space-y-3 max-w-3xl">
          {showBackButton && (
            <Link 
              to={backPath}
              className="inline-flex items-center space-x-1.5 text-xs text-gold hover:text-white transition-colors bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Collection</span>
            </Link>
          )}
          
          <div className="space-y-1">
            {titleHindi && (
              <h2 className="text-xl sm:text-2xl font-serif text-gold font-bold tracking-wide font-devanagari">
                {titleHindi}
              </h2>
            )}
            <h1 className="text-2xl sm:text-4xl font-serif font-black tracking-tight leading-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs sm:text-sm text-gold/80 italic font-semibold">
                {subtitle}
              </p>
            )}
          </div>
          
          {description && (
            <p className="text-xs sm:text-sm text-amber-50/90 leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="w-full">
        {children}
      </div>
    </div>
  );
}
