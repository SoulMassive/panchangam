import React from 'react';
import { useTranslation } from 'react-i18next';
import { usePanchang } from '../../context/PanchangContext';
import { Sun, Moon, Compass, Calendar, ShieldAlert, Award } from 'lucide-react';
import SunArcDiagram from './SunArcDiagram';

export default function DailyPanchangView({ panchangData }) {
  const { language } = usePanchang();
  const { t } = useTranslation();

  if (!panchangData) {
    return (
      <div className="w-full flex items-center justify-center p-12 border border-dashed border-border-color rounded-2xl bg-card-bg">
        <span className="text-text-secondary/70 animate-pulse font-medium">Calculating Panchang Parameters...</span>
      </div>
    );
  }

  const {
    sunrise,
    sunset,
    moonrise,
    moonset,
    tithi,
    nakshatra,
    yoga,
    karana,
    vikramSamvat,
    shakaSamvat,
    month,
    monthHi,
    paksha,
    pakshaHi,
    weekdayName,
    weekdayNameHi,
    rahuKaal,
    yamaganda,
    gulika,
    abhijit
  } = panchangData;

  const activeMonth = language === 'hi' ? monthHi : month;
  const activePaksha = language === 'hi' ? pakshaHi : `${paksha} Paksha`;
  const activeWeekday = language === 'hi' ? weekdayNameHi : weekdayName;

  // Format helper
  const fmt = (dec) => {
    if (dec === null || dec === undefined) return "--:--";
    let h = Math.floor(dec);
    let m = Math.floor((dec - h) * 60);
    const ampm = h >= 12 ? 'PM' : 'AM';
    let h12 = h % 12;
    if (h12 === 0) h12 = 12;
    return `${h12.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')} ${ampm}`;
  };

  return (
    <div className="w-full flex flex-col gap-6 font-sans">
      
      {/* Top Hero Samvat Banner */}
      <div className="w-full rounded-2xl bg-gradient-to-br from-saffron-900 via-red-950 to-stone-900 border border-saffron-800 p-6 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 rounded bg-gold text-saffron-900 text-[10px] font-black uppercase tracking-wider">
              {activePaksha}
            </span>
            <span className="text-sm font-bold text-gold/90">{activeWeekday}</span>
          </div>
          <h2 className="text-3xl font-serif font-bold text-gold">
            {activeMonth}
          </h2>
          <p className="text-xs text-stone-300">
            {t('todayPanchang')} resolved for coordinates: {panchangData.planets ? 'Sidereal (Lahiri)' : ''}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 border-l border-white/10 pl-0 md:pl-6">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-stone-400 font-bold">{t('vikramSamvat')}</span>
            <span className="text-base font-bold text-gold">{vikramSamvat}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-stone-400 font-bold">{t('shakaSamvat')}</span>
            <span className="text-base font-bold text-gold">{shakaSamvat}</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Five elements on left, Sun/Moon Tracker on right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Five Elements Details */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Tithi */}
          <div className="panchang-grid-item">
            <div className="flex items-center space-x-3 w-full border-b border-border-color/30 pb-2 mb-2">
              <div className="p-2 rounded bg-amber-500/10 text-amber-600">
                <Calendar className="w-5 h-5" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] uppercase text-text-secondary/70 font-bold">{t('tithi')}</span>
                <span className="text-sm font-bold text-text-primary">
                  {language === 'hi' ? tithi.nameHi : tithi.name}
                </span>
              </div>
            </div>
            <div className="w-full flex justify-between text-xs text-text-secondary">
              <span>{t('paksha')}: {activePaksha}</span>
              <span className="font-semibold text-saffron-900">{t('today')}: {tithi.endTime}</span>
            </div>
          </div>

          {/* Nakshatra */}
          <div className="panchang-grid-item">
            <div className="flex items-center space-x-3 w-full border-b border-border-color/30 pb-2 mb-2">
              <div className="p-2 rounded bg-indigo-500/10 text-indigo-600">
                <Compass className="w-5 h-5" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] uppercase text-text-secondary/70 font-bold">{t('nakshatra')}</span>
                <span className="text-sm font-bold text-text-primary">
                  {language === 'hi' ? nakshatra.nameHi : nakshatra.name}
                </span>
              </div>
            </div>
            <div className="w-full flex justify-between text-xs text-text-secondary">
              <span>Pada: {nakshatra.pada}</span>
              <span className="font-semibold text-saffron-900">Ends: {nakshatra.endTime}</span>
            </div>
          </div>

          {/* Yoga */}
          <div className="panchang-grid-item">
            <div className="flex items-center space-x-3 w-full border-b border-border-color/30 pb-2 mb-2">
              <div className="p-2 rounded bg-emerald-500/10 text-emerald-600">
                <Award className="w-5 h-5" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] uppercase text-text-secondary/70 font-bold">{t('yoga')}</span>
                <span className="text-sm font-bold text-text-primary">
                  {language === 'hi' ? yoga.nameHi : yoga.name}
                </span>
              </div>
            </div>
            <div className="w-full flex justify-between text-xs text-text-secondary">
              <span>Union type</span>
              <span className="font-semibold text-saffron-900">Ends: {yoga.endTime}</span>
            </div>
          </div>

          {/* Karana */}
          <div className="panchang-grid-item">
            <div className="flex items-center space-x-3 w-full border-b border-border-color/30 pb-2 mb-2">
              <div className="p-2 rounded bg-rose-500/10 text-rose-600">
                <Compass className="w-5 h-5" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] uppercase text-text-secondary/70 font-bold">{t('karana')}</span>
                <span className="text-sm font-bold text-text-primary">
                  {language === 'hi' ? karana.nameHi : karana.name}
                </span>
              </div>
            </div>
            <div className="w-full flex justify-between text-xs text-text-secondary">
              <span>Half-Tithi: {karana.num}</span>
              <span className="font-semibold text-saffron-900">Active</span>
            </div>
          </div>

        </div>

        {/* Sun tracker & rise/set grid */}
        <div className="flex flex-col gap-4">
          <SunArcDiagram sunrise={sunrise} sunset={sunset} timezone={panchangData.date ? "Asia/Kolkata" : "Asia/Kolkata"} />
        </div>
      </div>

      {/* Timings: Auspicious and Inauspicious Tables */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Auspicious Muhurtas */}
        <div className="p-5 rounded-2xl bg-card-bg border border-border-color flex flex-col gap-4 shadow-sm">
          <div className="flex items-center space-x-2 text-green-700 dark:text-green-400 font-bold">
            <Award className="w-5 h-5" />
            <h3 className="font-serif">Auspicious Timings</h3>
          </div>
          <div className="divide-y divide-border-color/40">
            <div className="flex justify-between py-2.5 text-sm">
              <span className="text-text-secondary font-medium">{t('abhijit')}</span>
              <span className="font-bold text-green-700 dark:text-green-400">{abhijit.start} - {abhijit.end}</span>
            </div>
          </div>
        </div>

        {/* Inauspicious Muhurtas */}
        <div className="p-5 rounded-2xl bg-card-bg border border-border-color flex flex-col gap-4 shadow-sm">
          <div className="flex items-center space-x-2 text-rose-700 dark:text-rose-400 font-bold">
            <ShieldAlert className="w-5 h-5" />
            <h3 className="font-serif">Inauspicious Timings</h3>
          </div>
          <div className="divide-y divide-border-color/40">
            <div className="flex justify-between py-2.5 text-sm">
              <span className="text-text-secondary font-medium">{t('rahuKaal')}</span>
              <span className="font-bold text-rose-700 dark:text-rose-400">{rahuKaal.start} - {rahuKaal.end}</span>
            </div>
            <div className="flex justify-between py-2.5 text-sm">
              <span className="text-text-secondary font-medium">{t('yamaganda')}</span>
              <span className="font-bold text-rose-700 dark:text-rose-400">{yamaganda.start} - {yamaganda.end}</span>
            </div>
            <div className="flex justify-between py-2.5 text-sm">
              <span className="text-text-secondary font-medium">{t('gulika')}</span>
              <span className="font-bold text-rose-700 dark:text-rose-400">{gulika.start} - {gulika.end}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Sun/Moon Timings Table */}
      <div className="p-5 rounded-2xl bg-card-bg border border-border-color shadow-sm">
        <h3 className="text-sm font-bold text-text-primary mb-4 font-serif">Detailed Sun & Moon Rise/Set</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="flex flex-col p-3 rounded-xl bg-bg-primary items-center border border-border-color/40">
            <Sun className="w-5 h-5 text-saffron-900 mb-1" />
            <span className="text-[10px] text-text-secondary/70 uppercase font-bold">{t('sunrise')}</span>
            <span className="text-sm font-black text-text-primary">{fmt(sunrise)}</span>
          </div>
          <div className="flex flex-col p-3 rounded-xl bg-bg-primary items-center border border-border-color/40">
            <Sun className="w-5 h-5 text-saffron-900 mb-1" />
            <span className="text-[10px] text-text-secondary/70 uppercase font-bold">{t('sunset')}</span>
            <span className="text-sm font-black text-text-primary">{fmt(sunset)}</span>
          </div>
          <div className="flex flex-col p-3 rounded-xl bg-bg-primary items-center border border-border-color/40">
            <Moon className="w-5 h-5 text-blue-500 mb-1" />
            <span className="text-[10px] text-text-secondary/70 uppercase font-bold">{t('moonrise')}</span>
            <span className="text-sm font-black text-text-primary">{fmt(moonrise)}</span>
          </div>
          <div className="flex flex-col p-3 rounded-xl bg-bg-primary items-center border border-border-color/40">
            <Moon className="w-5 h-5 text-blue-500 mb-1" />
            <span className="text-[10px] text-text-secondary/70 uppercase font-bold">{t('moonset')}</span>
            <span className="text-sm font-black text-text-primary">{fmt(moonset)}</span>
          </div>
        </div>
      </div>

    </div>
  );
}
