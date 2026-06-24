import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Globe, Calendar, ArrowLeft } from 'lucide-react';
import { usePanchang } from '../../context/PanchangContext';
import CitySelector from '../common/CitySelector';

export default function PlanetsLayout({
  title,
  titleHindi,
  subtitle,
  description,
  breadcrumbs = [],
  children,
  selectedYear,
  setSelectedYear,
  sidereal,
  setSidereal,
  showBackButton = false,
  backPath = '/planets'
}) {
  const { language } = usePanchang();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans space-y-6">
      
      {/* Breadcrumbs */}
      <div className="flex items-center space-x-2 text-[10px] sm:text-xs text-text-secondary/70">
        <Link to="/" className="hover:text-saffron-900 transition-colors">Home</Link>
        <span>›</span>
        <Link to="/planets/planetary-positions" className="hover:text-saffron-900 transition-colors">Planets</Link>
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

      {/* Main Header Banner */}
      <div className="bg-gradient-to-r from-amber-800 via-[#9F2800] to-amber-800 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 bottom-0 opacity-10 flex items-center pr-8 pointer-events-none">
          <Compass className="w-48 h-48 text-gold" />
        </div>

        <div className="relative z-10 space-y-3 max-w-3xl">
          {showBackButton && (
            <Link 
              to={backPath}
              className="inline-flex items-center space-x-1.5 text-xs text-gold hover:text-white transition-colors bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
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

      {/* Settings Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-card-bg border border-border-color rounded-2xl shadow-sm print:hidden">
        
        {/* City Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-bold text-text-secondary">Location:</span>
          <CitySelector />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Year Selector */}
          {selectedYear !== undefined && setSelectedYear && (
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-text-secondary">Year:</span>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                className="bg-bg-secondary border border-border-color rounded-lg px-2 py-1 text-xs text-text-primary font-bold focus:outline-none"
              >
                {Array.from({ length: 11 }, (_, i) => 2020 + i).map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          )}

          {/* Sidereal / Tropical Toggle */}
          {sidereal !== undefined && setSidereal && (
            <div className="flex items-center bg-bg-secondary p-1 rounded-xl border border-border-color">
              <button
                onClick={() => setSidereal(true)}
                className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${
                  sidereal
                    ? 'bg-gradient-to-r from-saffron-900 to-amber-700 text-gold shadow-md'
                    : 'text-text-secondary hover:text-saffron-900'
                }`}
              >
                Sidereal (Lahiri)
              </button>
              <button
                onClick={() => setSidereal(false)}
                className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${
                  !sidereal
                    ? 'bg-gradient-to-r from-saffron-900 to-amber-700 text-gold shadow-md'
                    : 'text-text-secondary hover:text-saffron-900'
                }`}
              >
                Tropical (Sayana)
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Content */}
      <div className="w-full">
        {children}
      </div>

    </div>
  );
}
