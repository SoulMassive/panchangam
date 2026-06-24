import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { usePanchang } from '../../context/PanchangContext';
import eclipseData from '../../data/planets/eclipse_data_2020_2030.json';
import PlanetsLayout from '../../components/planets/PlanetsLayout';
import CountdownTimer from '../../components/planets/CountdownTimer';
import { Moon, Eye, ShieldAlert, Clock, Globe, Sparkles } from 'lucide-react';

// SVG Lunar Eclipse Diagram
function LunarEclipseSVG({ subtype, magnitude }) {
  const isTotal = subtype === 'total';
  const isPenumbral = subtype === 'penumbral';
  const moonColor = isTotal ? '#c0392b' : isPenumbral ? '#6c7a8a' : '#c0a060';
  const cx = 200, cy = 120;
  const moonR = 40;
  const umbraR = 80;
  const penumbraR = 120;

  return (
    <svg viewBox="0 0 400 240" className="w-full" aria-label={`${subtype} lunar eclipse diagram`}>
      {/* Space */}
      <rect x="0" y="0" width="400" height="240" fill="#050514" rx="16" />
      {[...Array(25)].map((_, i) => (
        <circle key={i} cx={10 + (i * 67) % 380} cy={5 + (i * 43) % 230} r="0.7" fill="white" opacity={0.3 + (i % 3) * 0.15} />
      ))}

      {/* Earth shadow regions */}
      {/* Penumbra */}
      <ellipse cx={220} cy={cy} rx={penumbraR} ry={penumbraR * 0.7} fill="rgba(30,30,80,0.6)" />
      {/* Umbra */}
      <ellipse cx={220} cy={cy} rx={umbraR} ry={umbraR * 0.7} fill="rgba(0,0,0,0.85)" />
      
      {/* Earth */}
      <circle cx="50" cy={cy} r="45" fill="#1a3a5c" />
      <circle cx="50" cy={cy} r="43" fill="#1e4d7a" opacity="0.7" />
      <text x="50" y={cy + 4} textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">🌍</text>

      {/* Moon */}
      <circle cx={cx} cy={cy} r={moonR} fill={moonColor} />
      {isTotal && (
        <circle cx={cx} cy={cy} r={moonR - 3} fill="#a93226" opacity="0.5" />
      )}
      {isPenumbral && (
        <>
          <circle cx={cx} cy={cy} r={moonR} fill="#aab4be" />
          <circle cx={cx} cy={cy} r={moonR - 5} fill="#c8d3dc" opacity="0.6" />
        </>
      )}

      {/* Labels */}
      <text x="200" y="22" textAnchor="middle" fill="#FFD700" fontSize="11" fontWeight="bold" fontFamily="serif">
        {subtype.toUpperCase()} LUNAR ECLIPSE
      </text>
      <text x="200" y="35" textAnchor="middle" fill="#c0c0c0" fontSize="8" fontFamily="monospace">
        Magnitude: {magnitude}
      </text>
      {isTotal && (
        <text x="200" y="215" textAnchor="middle" fill="#e74c3c" fontSize="9" fontFamily="monospace">
          🔴 Blood Moon Phase visible
        </text>
      )}

      {/* Contact labels */}
      <g fill="rgba(255,255,255,0.7)" fontSize="8" fontFamily="monospace">
        <text x="80" y="205">P1</text>
        {!isPenumbral && <text x="120" y="205">U1</text>}
        <text x="190" y="205">MAX</text>
        {!isPenumbral && <text x="260" y="205">U4</text>}
        <text x="310" y="205">P4</text>
      </g>
    </svg>
  );
}

export default function LunarEclipse() {
  const { language } = usePanchang();
  const [searchParams] = useSearchParams();
  const targetDate = searchParams.get('date');

  const lunarEclipses = eclipseData.eclipses.filter(e => e.type === 'lunar');
  const now = new Date();

  let selectedEclipse;
  if (targetDate) {
    selectedEclipse = lunarEclipses.find(e => e.date === targetDate);
  }
  if (!selectedEclipse) {
    selectedEclipse = lunarEclipses
      .filter(e => new Date(`${e.date}T${e.maxEclipseUTC}Z`) >= now)
      .sort((a, b) => new Date(`${a.date}T${a.maxEclipseUTC}Z`) - new Date(`${b.date}T${b.maxEclipseUTC}Z`))[0]
      || lunarEclipses[lunarEclipses.length - 1];
  }

  const [activeEclipse, setActiveEclipse] = useState(selectedEclipse);

  const maxTime = activeEclipse ? new Date(`${activeEclipse.date}T${activeEclipse.maxEclipseUTC}Z`) : null;
  const sutakTime = maxTime ? new Date(maxTime.getTime() - (activeEclipse.sutakHours || 9) * 60 * 60 * 1000) : null;
  const isFuture = maxTime ? now < maxTime : false;

  const subtypeColors = {
    total: 'from-red-950 to-slate-950',
    partial: 'from-slate-800 to-gray-900',
    penumbral: 'from-slate-700 to-gray-800'
  };

  return (
    <PlanetsLayout
      title={language === 'hi' ? 'चन्द्र ग्रहण विवरण' : 'Lunar Eclipse Details'}
      titleHindi="चन्द्र ग्रहण — स्पर्श, मध्य, मोक्ष"
      subtitle={language === 'hi' ? 'संपूर्ण चन्द्र ग्रहण गणना' : 'Penumbral, partial & total lunar eclipse phases with Blood Moon indicators'}
      description={
        language === 'hi'
          ? 'चन्द्र ग्रहण के उपच्छाया, आंशिक और पूर्ण चरण, स्पर्श-मध्य-मोक्ष समय, सूतक काल, और ग्रहण के समय आचरण के नियम।'
          : 'Complete contact phase timeline for penumbral, partial, and total lunar eclipses. Includes Sutak periods, visibility, Blood Moon indicators, and Hindu observance guidelines.'
      }
      showBackButton
      backPath="/planets/eclipse-dates"
    >
      <div className="space-y-8">

        {/* Eclipse selector */}
        <div className="flex flex-wrap gap-2 bg-card-bg border border-border-color p-4 rounded-2xl">
          <span className="text-xs font-bold text-text-secondary self-center">
            {language === 'hi' ? 'ग्रहण चुनें:' : 'Select Eclipse:'}
          </span>
          {lunarEclipses.map((e, idx) => (
            <button
              key={idx}
              onClick={() => setActiveEclipse(e)}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-black border transition-all ${
                activeEclipse?.date === e.date
                  ? 'bg-gradient-to-r from-indigo-900 to-slate-800 text-white border-indigo-700 shadow-sm'
                  : 'bg-bg-secondary border-border-color text-text-secondary hover:text-text-primary'
              }`}
            >
              {e.date.substring(0, 7)} ({e.subtype})
            </button>
          ))}
        </div>

        {activeEclipse && (
          <>
            {/* Main Banner */}
            <div className={`rounded-3xl p-8 bg-gradient-to-br ${subtypeColors[activeEclipse.subtype] || 'from-slate-900 to-black'} text-white shadow-2xl space-y-6`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-indigo-800 text-indigo-200 px-3 py-1 rounded-full">
                    {activeEclipse.subtype.toUpperCase()} LUNAR ECLIPSE
                    {activeEclipse.subtype === 'total' && (
                      <span className="ml-2 text-red-400">🔴 Blood Moon</span>
                    )}
                  </span>
                  <h2 className="text-2xl font-serif font-black text-slate-100">
                    Chandra Grahan (चन्द्र ग्रहण)
                  </h2>
                  <p className="text-sm text-slate-300">
                    {new Date(activeEclipse.date).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', {
                      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                    })}
                  </p>
                </div>
                {isFuture && (
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                    <p className="text-[9px] uppercase tracking-wider text-indigo-300 font-black mb-2 flex items-center gap-1">
                      <ShieldAlert className="w-3 h-3 animate-pulse" />
                      {language === 'hi' ? 'आगामी ग्रहण' : 'Upcoming'}
                    </p>
                    <CountdownTimer targetDate={`${activeEclipse.date}T${activeEclipse.maxEclipseUTC}Z`} />
                  </div>
                )}
              </div>
              <div className="max-w-md">
                <LunarEclipseSVG subtype={activeEclipse.subtype} magnitude={activeEclipse.magnitude} />
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Timings */}
              <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
                <h3 className="text-sm font-bold text-saffron-900 font-serif flex items-center gap-1.5 border-b border-border-color/20 pb-2">
                  <Clock className="w-4 h-4 text-saffron-900" />
                  {language === 'hi' ? 'समय विवरण' : 'Timing Details'}
                </h3>
                <div className="space-y-3 text-xs text-text-secondary">
                  {[
                    { labelEn: 'Max Eclipse (UTC)', labelHi: 'अधिकतम ग्रहण (UTC)', value: activeEclipse.maxEclipseUTC, mono: true },
                    { labelEn: 'IST', labelHi: 'IST', value: (() => {
                        const utcT = new Date(`${activeEclipse.date}T${activeEclipse.maxEclipseUTC}Z`);
                        const h = utcT.getUTCHours() + 5;
                        const m = utcT.getUTCMinutes() + 30;
                        return `${String((h + Math.floor(m / 60)) % 24).padStart(2,'0')}:${String(m % 60).padStart(2,'0')}`;
                      })(), mono: true },
                    { labelEn: 'Tithi', labelHi: 'तिथि', value: activeEclipse.tithi },
                    { labelEn: 'Moon Rashi', labelHi: 'चन्द्र राशि', value: activeEclipse.moonRashi, highlight: true },
                    { labelEn: 'Magnitude', labelHi: 'परिमाण', value: activeEclipse.magnitude, mono: true }
                  ].map((row, idx) => (
                    <div key={idx} className="flex justify-between py-1.5 border-b border-border-color/20">
                      <span className="font-semibold">{language === 'hi' ? row.labelHi : row.labelEn}</span>
                      <span className={`font-black ${row.highlight ? 'text-saffron-900' : 'text-text-primary'} ${row.mono ? 'font-mono' : ''}`}>
                        {row.value}
                      </span>
                    </div>
                  ))}
                  {sutakTime && (
                    <div className="flex justify-between py-1.5">
                      <span className="font-semibold flex items-center gap-1">
                        <ShieldAlert className="w-3.5 h-3.5 text-red-600" />
                        {language === 'hi' ? 'सूतक प्रारंभ' : 'Sutak Begins'}
                      </span>
                      <span className="font-black text-red-600 font-mono">
                        {sutakTime.toLocaleTimeString(language === 'hi' ? 'hi-IN' : 'en-US', {
                          hour: '2-digit', minute: '2-digit'
                        })} ({activeEclipse.sutakHours}h {language === 'hi' ? 'पूर्व' : 'before'})
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Visibility */}
              <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
                <h3 className="text-sm font-bold text-saffron-900 font-serif flex items-center gap-1.5 border-b border-border-color/20 pb-2">
                  <Globe className="w-4 h-4 text-saffron-900" />
                  {language === 'hi' ? 'दृश्यता क्षेत्र' : 'Visibility Regions'}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {activeEclipse.visibleRegions.map((r, idx) => (
                    <span key={idx} className="bg-indigo-500/10 text-indigo-700 border border-indigo-500/20 px-3 py-1.5 rounded-xl text-xs font-bold">
                      {r}
                    </span>
                  ))}
                </div>

                {/* Eclipse phase info */}
                <div className="border-t border-border-color/20 pt-4 text-xs space-y-2">
                  <h4 className="font-bold text-text-primary">{language === 'hi' ? 'चरण जानकारी' : 'Phase Information'}</h4>
                  <div className="space-y-1.5 text-text-secondary leading-relaxed">
                    {activeEclipse.subtype === 'total' && (
                      <p>🔴 <strong>{language === 'hi' ? 'Blood Moon:' : 'Blood Moon:'}</strong> {language === 'hi' ? 'पूर्ण ग्रहण के दौरान चन्द्रमा लाल रंग का दिखता है।' : 'During totality, the Moon appears reddish-orange as Earth\'s refracted sunlight falls on it.'}</p>
                    )}
                    {activeEclipse.subtype === 'penumbral' && (
                      <p>🌕 <strong>{language === 'hi' ? 'उपच्छाया:' : 'Penumbral:'}</strong> {language === 'hi' ? 'चन्द्रमा पर हल्की छाया पड़ती है, जो नग्न आँखों से मुश्किल से दिखती है।' : 'Subtle dimming only — difficult to see with the naked eye.'}</p>
                    )}
                    {activeEclipse.subtype === 'partial' && (
                      <p>🌖 <strong>{language === 'hi' ? 'आंशिक:' : 'Partial:'}</strong> {language === 'hi' ? 'चन्द्रमा का एक भाग पृथ्वी की पूर्ण छाया में आता है।' : 'Part of the Moon enters Earth\'s full shadow (umbra).'}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Mantra & Observances */}
            <div className="bg-gradient-to-br from-indigo-50 to-slate-50 dark:from-indigo-950/30 dark:to-slate-950/20 border border-indigo-200 dark:border-indigo-800/40 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-saffron-900 font-serif flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-saffron-900" />
                {language === 'hi' ? 'चन्द्र ग्रहण — मंत्र एवं आचरण' : 'Lunar Eclipse — Mantras & Observances'}
              </h3>
              <div className="bg-white/50 dark:bg-black/20 border border-indigo-300/40 rounded-2xl p-5 text-center space-y-2">
                <p className="text-[10px] uppercase tracking-widest font-black text-saffron-900/60">
                  {language === 'hi' ? 'चन्द्र ग्रहण मंत्र' : 'Chandra Grahan Mantra'}
                </p>
                <p className="font-devanagari text-base font-bold text-saffron-900 leading-relaxed">
                  ॐ क्षीरपुत्राय विद्महे अमृततत्त्वाय धीमहि तन्नो चन्द्रः प्रचोदयात्॥
                </p>
                <p className="text-[10px] text-text-secondary/70 italic">
                  Chandra Gayatri Mantra — Chant 108 times during the eclipse
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </PlanetsLayout>
  );
}
