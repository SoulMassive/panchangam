import React, { useState } from 'react';
import { usePanchang } from '../../context/PanchangContext';
import eclipseData from '../../data/planets/eclipse_data_2020_2030.json';
import PlanetsLayout from '../../components/planets/PlanetsLayout';
import EclipseCard from '../../components/planets/EclipseCard';
import CountdownTimer from '../../components/planets/CountdownTimer';
import { Calendar, Sun, Moon, ShieldAlert } from 'lucide-react';

export default function EclipseDates() {
  const { language } = usePanchang();
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [filter, setFilter] = useState('all'); // 'all', 'solar', 'lunar'

  const allEclipses = eclipseData.eclipses;
  
  const now = new Date();

  const nextEclipse = [...allEclipses]
    .filter(e => new Date(`${e.date}T${e.maxEclipseUTC}Z`) > now)
    .sort((a, b) => new Date(`${a.date}T${a.maxEclipseUTC}Z`) - new Date(`${b.date}T${b.maxEclipseUTC}Z`))[0];

  const filteredEclipses = allEclipses.filter(e => {
    const yearMatch = e.year === selectedYear;
    const typeMatch = filter === 'all' || e.type === filter;
    return yearMatch && typeMatch;
  });

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

  const eclipseSummary = {
    total: allEclipses.length,
    solar: allEclipses.filter(e => e.type === 'solar').length,
    lunar: allEclipses.filter(e => e.type === 'lunar').length
  };

  return (
    <PlanetsLayout
      title={language === 'hi' ? 'ग्रहण तिथियां 2020–2030' : 'Eclipse Dates 2020–2030'}
      titleHindi="सूर्य और चन्द्र ग्रहण"
      subtitle={language === 'hi' ? 'सम्पूर्ण दशक की ग्रहण सूची' : 'Comprehensive solar & lunar eclipse database for a decade'}
      description={
        language === 'hi'
          ? 'सूर्य और चन्द्र ग्रहण की तिथियां, दृश्यता क्षेत्र, सूतक काल, और तिथि की जानकारी। ग्रहण के समय विशेष मंत्र जप और स्नान-दान का महत्व।'
          : 'Dates, visibility regions, Sutak timings, and astronomical details for all solar and lunar eclipses from 2020 to 2030. Astrological significance and observance guidelines included.'
      }
      selectedYear={selectedYear}
      setSelectedYear={setSelectedYear}
    >
      <div className="space-y-8">

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-gradient-to-br from-indigo-900 to-purple-900 text-white rounded-3xl p-6 space-y-2 shadow-xl">
            <Calendar className="w-8 h-8 text-purple-300" />
            <p className="text-3xl font-black font-serif">{eclipseSummary.total}</p>
            <p className="text-sm text-purple-200 font-semibold">
              {language === 'hi' ? 'कुल ग्रहण (2020–2030)' : 'Total Eclipses (2020–2030)'}
            </p>
          </div>
          <div className="bg-gradient-to-br from-amber-800 to-orange-900 text-white rounded-3xl p-6 space-y-2 shadow-xl">
            <Sun className="w-8 h-8 text-amber-300" />
            <p className="text-3xl font-black font-serif">{eclipseSummary.solar}</p>
            <p className="text-sm text-amber-200 font-semibold">
              {language === 'hi' ? 'सूर्य ग्रहण' : 'Solar Eclipses'}
            </p>
          </div>
          <div className="bg-gradient-to-br from-slate-800 to-indigo-900 text-white rounded-3xl p-6 space-y-2 shadow-xl">
            <Moon className="w-8 h-8 text-slate-300" />
            <p className="text-3xl font-black font-serif">{eclipseSummary.lunar}</p>
            <p className="text-sm text-slate-200 font-semibold">
              {language === 'hi' ? 'चन्द्र ग्रहण' : 'Lunar Eclipses'}
            </p>
          </div>
        </div>

        {/* Next Eclipse Countdown */}
        {nextEclipse && (
          <div className="bg-gradient-to-r from-indigo-950 via-purple-950 to-indigo-950 border border-indigo-700/40 rounded-3xl p-6 text-white space-y-4 shadow-xl">
            <div className="flex items-start justify-between flex-wrap gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-amber-400 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-amber-400">
                    {language === 'hi' ? 'अगला ग्रहण' : 'Next Eclipse'}
                  </span>
                </div>
                <h3 className="text-xl font-serif font-black text-amber-200">
                  {nextEclipse.type === 'solar' ? 'Surya Grahan (सूर्य ग्रहण)' : 'Chandra Grahan (चन्द्र ग्रहण)'}
                </h3>
                <p className="text-sm text-indigo-200">{formatDate(nextEclipse.date)}</p>
                <p className="text-xs text-indigo-300/70">
                  {nextEclipse.subtype} — {nextEclipse.visibleRegions.join(', ')}
                </p>
              </div>
              <div>
                <CountdownTimer targetDate={`${nextEclipse.date}T${nextEclipse.maxEclipseUTC}Z`} />
              </div>
            </div>
          </div>
        )}

        {/* Year filter + type filter */}
        <div className="flex flex-wrap items-center gap-3 bg-card-bg border border-border-color p-4 rounded-2xl">
          <span className="text-xs font-bold text-text-secondary">{language === 'hi' ? 'प्रकार:' : 'Type:'}</span>
          {['all', 'solar', 'lunar'].map(type => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-1.5 rounded-xl text-[10px] font-black border transition-all uppercase ${
                filter === type
                  ? 'bg-gradient-to-r from-saffron-900 to-amber-700 text-gold border-saffron-900'
                  : 'bg-bg-secondary border-border-color text-text-secondary hover:text-text-primary'
              }`}
            >
              {type === 'all'
                ? (language === 'hi' ? 'सभी' : 'All')
                : type === 'solar'
                  ? (language === 'hi' ? 'सूर्य ग्रहण' : 'Solar')
                  : (language === 'hi' ? 'चन्द्र ग्रहण' : 'Lunar')}
            </button>
          ))}
          <span className="ml-auto text-[10px] text-text-secondary/60 font-bold">
            {filteredEclipses.length} {language === 'hi' ? 'ग्रहण' : 'eclipse(s)'} in {selectedYear}
          </span>
        </div>

        {/* Eclipse Cards Grid */}
        {filteredEclipses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredEclipses.map((eclipse, idx) => (
              <EclipseCard key={idx} eclipse={eclipse} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 space-y-3 bg-card-bg border border-border-color rounded-3xl">
            <Calendar className="w-12 h-12 text-saffron-900/30 mx-auto" />
            <p className="text-sm text-text-secondary/60 font-medium">
              {language === 'hi'
                ? `${selectedYear} में कोई ${filter !== 'all' ? (filter === 'solar' ? 'सूर्य' : 'चन्द्र') : ''} ग्रहण नहीं।`
                : `No ${filter !== 'all' ? filter : ''} eclipse in ${selectedYear}.`}
            </p>
          </div>
        )}

        {/* Sutak Guidelines */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/20 border border-amber-200 dark:border-amber-800/40 rounded-3xl p-6 space-y-4 shadow-sm">
          <h3 className="text-sm font-bold text-saffron-900 font-serif">
            {language === 'hi' ? 'सूतक काल — नियम और विधि' : 'Sutak Period — Observance Guidelines'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-text-secondary leading-relaxed">
            <div className="space-y-2">
              <p className="font-bold text-saffron-900">{language === 'hi' ? 'सूर्य ग्रहण सूतक' : 'Solar Eclipse Sutak'}</p>
              <ul className="space-y-1 list-disc pl-4">
                <li>{language === 'hi' ? 'ग्रहण से १२ घंटे पूर्व शुरू' : 'Starts 12 hours before eclipse'}</li>
                <li>{language === 'hi' ? 'भोजन वर्जित (बच्चे, वृद्ध व रोगी अपवाद)' : 'No food (exemptions for children, elderly, sick)'}</li>
                <li>{language === 'hi' ? 'पूजा, जप और मंत्र पाठ शुभ' : 'Worship, Japa, and mantra chanting auspicious'}</li>
              </ul>
            </div>
            <div className="space-y-2">
              <p className="font-bold text-saffron-900">{language === 'hi' ? 'चन्द्र ग्रहण सूतक' : 'Lunar Eclipse Sutak'}</p>
              <ul className="space-y-1 list-disc pl-4">
                <li>{language === 'hi' ? 'ग्रहण से ९ घंटे पूर्व शुरू' : 'Starts 9 hours before eclipse'}</li>
                <li>{language === 'hi' ? 'ग्रहण के बाद स्नान और गंगाजल छिड़काव' : 'Take bath and sprinkle Gangajal after eclipse'}</li>
                <li>{language === 'hi' ? 'मोक्ष काल में दान और श्राद्ध अत्यंत फलदायी' : 'Charity and Shraddha at Moksha time is most beneficial'}</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </PlanetsLayout>
  );
}
