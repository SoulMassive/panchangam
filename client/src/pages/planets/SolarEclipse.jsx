import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { usePanchang } from '../../context/PanchangContext';
import eclipseData from '../../data/planets/eclipse_data_2020_2030.json';
import PlanetsLayout from '../../components/planets/PlanetsLayout';
import CountdownTimer from '../../components/planets/CountdownTimer';
import { Sun, Eye, ShieldAlert, Clock, Globe, BookOpen } from 'lucide-react';

// SVG Solar Eclipse Contact Phases Diagram
function SolarEclipseSVG({ subtype, magnitude }) {
  const isTotalOrHybrid = subtype === 'total' || subtype === 'hybrid';
  const isAnnular = subtype === 'annular';

  const sunR = 60;
  const moonR = isTotalOrHybrid ? 62 : isAnnular ? 55 : 50;
  const cx = 200, cy = 120;

  return (
    <svg viewBox="0 0 400 240" className="w-full" aria-label={`${subtype} solar eclipse diagram`}>
      {/* Space background */}
      <rect x="0" y="0" width="400" height="240" fill="#0a0a1a" rx="16" />
      
      {/* Stars */}
      {[...Array(20)].map((_, i) => (
        <circle
          key={i}
          cx={15 + (i * 73) % 370}
          cy={10 + (i * 47) % 220}
          r="0.8"
          fill="white"
          opacity={0.4 + (i % 3) * 0.2}
        />
      ))}

      {/* Sun corona */}
      {isTotalOrHybrid && (
        <circle cx={cx} cy={cy} r={sunR + 20} fill="none" stroke="#FF8C00" strokeWidth="8" opacity="0.15" />
      )}
      
      {/* Sun */}
      <circle cx={cx} cy={cy} r={sunR} fill="#FF8C00" opacity="0.9" />
      <circle cx={cx} cy={cy} r={sunR - 5} fill="#FFAA00" opacity="0.5" />

      {/* Moon (overlay) */}
      <circle
        cx={cx + (isTotalOrHybrid ? 0 : isAnnular ? 0 : -5)}
        cy={cy}
        r={moonR}
        fill="#1a1a2e"
        opacity="0.95"
      />

      {/* Annular ring effect */}
      {isAnnular && (
        <circle cx={cx} cy={cy} r={moonR + 2} fill="none" stroke="#FF8C00" strokeWidth="4" opacity="0.9" />
      )}

      {/* Contact phase labels */}
      <g fill="white" fontSize="9" fontFamily="monospace" opacity="0.8">
        <text x="30" y="210">P1</text>
        <text x="80" y="210">U1</text>
        <text x="195" y="210">MAX</text>
        <text x="280" y="210">U4</text>
        <text x="340" y="210">P4</text>
        {/* Dashed timeline */}
        <line x1="40" y1="200" x2="360" y2="200" stroke="rgba(255,255,255,0.3)" strokeWidth="1" strokeDasharray="4" />
        {/* Phase dots */}
        <circle cx="40" cy="200" r="3" fill="#a0a0ff" />
        <circle cx="90" cy="200" r="3" fill="#FF8C00" />
        <circle cx="200" cy="200" r="4" fill="#FFD700" />
        <circle cx="290" cy="200" r="3" fill="#FF8C00" />
        <circle cx="360" cy="200" r="3" fill="#a0a0ff" />
      </g>

      {/* Type label */}
      <text x="200" y="25" textAnchor="middle" fill="#FFD700" fontSize="11" fontWeight="bold" fontFamily="serif">
        {subtype.toUpperCase()} SOLAR ECLIPSE
      </text>
      <text x="200" y="38" textAnchor="middle" fill="#FF8C00" fontSize="8" fontFamily="monospace">
        Magnitude: {magnitude}
      </text>
    </svg>
  );
}

export default function SolarEclipse() {
  const { language } = usePanchang();
  const [searchParams] = useSearchParams();
  const targetDate = searchParams.get('date');

  const solarEclipses = eclipseData.eclipses.filter(e => e.type === 'solar');
  const now = new Date();

  // Determine which eclipse to show
  let selectedEclipse;
  if (targetDate) {
    selectedEclipse = solarEclipses.find(e => e.date === targetDate);
  }
  if (!selectedEclipse) {
    // Default to next upcoming, or last if none
    selectedEclipse = solarEclipses
      .filter(e => new Date(`${e.date}T${e.maxEclipseUTC}Z`) >= now)
      .sort((a, b) => new Date(`${a.date}T${a.maxEclipseUTC}Z`) - new Date(`${b.date}T${b.maxEclipseUTC}Z`))[0]
      || solarEclipses[solarEclipses.length - 1];
  }

  const [activeEclipse, setActiveEclipse] = useState(selectedEclipse);

  const maxTime = activeEclipse ? new Date(`${activeEclipse.date}T${activeEclipse.maxEclipseUTC}Z`) : null;
  const sutakTime = maxTime ? new Date(maxTime.getTime() - (activeEclipse.sutakHours || 12) * 60 * 60 * 1000) : null;
  const isFuture = maxTime ? now < maxTime : false;

  const formatDateTime = (dt, locale) =>
    dt.toLocaleString(locale, {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit', timeZoneName: 'short'
    });

  const typeColors = {
    total: 'from-gray-900 to-black',
    annular: 'from-amber-900 to-orange-950',
    hybrid: 'from-purple-900 to-indigo-950',
    partial: 'from-slate-800 to-gray-900'
  };

  return (
    <PlanetsLayout
      title={language === 'hi' ? 'सूर्य ग्रहण विवरण' : 'Solar Eclipse Details'}
      titleHindi="सूर्य ग्रहण — स्पर्श, मध्य, मोक्ष"
      subtitle={language === 'hi' ? 'संपूर्ण सूर्य ग्रहण गणना' : 'Contact phases, visibility, and observance guidelines'}
      description={
        language === 'hi'
          ? 'सूर्य ग्रहण की स्पर्श, मध्य और मोक्ष की गणना, सूतक काल, दृश्यता क्षेत्र, और ग्रहण के दौरान आचरण के नियम।'
          : 'Full contact phase timeline (P1→U1→Max→U4→P4), Sutak start time, visibility regions, magnitude, and Hindu observance rules for each solar eclipse.'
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
          {solarEclipses.map((e, idx) => (
            <button
              key={idx}
              onClick={() => setActiveEclipse(e)}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-black border transition-all ${
                activeEclipse?.date === e.date
                  ? 'bg-gradient-to-r from-saffron-900 to-amber-700 text-gold border-saffron-900 shadow-sm'
                  : 'bg-bg-secondary border-border-color text-text-secondary hover:text-text-primary'
              }`}
            >
              {e.date.substring(0, 7)} ({e.subtype})
            </button>
          ))}
        </div>

        {activeEclipse && (
          <>
            {/* Main Eclipse Banner */}
            <div className={`rounded-3xl p-8 bg-gradient-to-br ${typeColors[activeEclipse.subtype] || 'from-gray-900 to-black'} text-white shadow-2xl space-y-6`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-saffron-900 text-gold px-3 py-1 rounded-full">
                    {activeEclipse.subtype.toUpperCase()} SOLAR ECLIPSE
                  </span>
                  <h2 className="text-2xl font-serif font-black">
                    Surya Grahan (सूर्य ग्रहण)
                  </h2>
                  <p className="text-sm text-amber-200">
                    {new Date(activeEclipse.date).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', {
                      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                    })}
                  </p>
                </div>
                {isFuture && (
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                    <p className="text-[9px] uppercase tracking-wider text-amber-300 font-black mb-2 flex items-center gap-1">
                      <ShieldAlert className="w-3 h-3 animate-pulse" />
                      {language === 'hi' ? 'आगामी ग्रहण' : 'Upcoming Eclipse'}
                    </p>
                    <CountdownTimer targetDate={`${activeEclipse.date}T${activeEclipse.maxEclipseUTC}Z`} />
                  </div>
                )}
              </div>

              {/* SVG Diagram */}
              <div className="max-w-md">
                <SolarEclipseSVG subtype={activeEclipse.subtype} magnitude={activeEclipse.magnitude} />
              </div>
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Timing Details */}
              <div className="bg-card-bg border border-border-color rounded-3xl p-6 space-y-4 shadow-sm">
                <h3 className="text-sm font-bold text-saffron-900 font-serif flex items-center gap-1.5 border-b border-border-color/20 pb-2">
                  <Clock className="w-4 h-4 text-saffron-900" />
                  {language === 'hi' ? 'समय विवरण' : 'Timing Details'}
                </h3>
                <div className="space-y-3 text-xs text-text-secondary">
                  <div className="flex justify-between py-1.5 border-b border-border-color/20">
                    <span className="font-semibold">{language === 'hi' ? 'अधिकतम ग्रहण (UTC)' : 'Maximum Eclipse (UTC)'}</span>
                    <span className="font-black text-text-primary font-mono">{activeEclipse.maxEclipseUTC}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-border-color/20">
                    <span className="font-semibold">{language === 'hi' ? 'IST' : 'IST'}</span>
                    <span className="font-black text-text-primary font-mono">
                      {(() => {
                        const utcTime = new Date(`${activeEclipse.date}T${activeEclipse.maxEclipseUTC}Z`);
                        const istHours = utcTime.getUTCHours() + 5;
                        const istMins = utcTime.getUTCMinutes() + 30;
                        return `${String((istHours + Math.floor(istMins / 60)) % 24).padStart(2, '0')}:${String(istMins % 60).padStart(2, '0')}`;
                      })()}
                    </span>
                  </div>
                  {sutakTime && (
                    <div className="flex justify-between py-1.5 border-b border-border-color/20">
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
                  <div className="flex justify-between py-1.5 border-b border-border-color/20">
                    <span className="font-semibold">{language === 'hi' ? 'तिथि' : 'Tithi'}</span>
                    <span className="font-black text-text-primary">{activeEclipse.tithi}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-border-color/20">
                    <span className="font-semibold">{language === 'hi' ? 'सूर्य राशि' : 'Sun Rashi'}</span>
                    <span className="font-black text-saffron-900">{activeEclipse.sunRashi}</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="font-semibold">{language === 'hi' ? 'परिमाण (Magnitude)' : 'Magnitude'}</span>
                    <span className="font-black text-text-primary font-mono">{activeEclipse.magnitude}</span>
                  </div>
                </div>
              </div>

              {/* Visibility */}
              <div className="bg-card-bg border border-border-color rounded-3xl p-6 space-y-4 shadow-sm">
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

                <div className="border-t border-border-color/20 pt-4 space-y-3 text-xs text-text-secondary">
                  <h4 className="font-bold text-text-primary">{language === 'hi' ? 'ग्रहण देखने के नियम' : 'Viewing Safety Rules'}</h4>
                  <ul className="space-y-1.5 list-disc pl-4 leading-relaxed">
                    <li>{language === 'hi' ? 'आँखों से सीधे सूर्य ग्रहण न देखें।' : 'Never look directly at a solar eclipse.'}</li>
                    <li>{language === 'hi' ? 'विशेष Solar Eclipse Glasses उपयोग करें।' : 'Use certified ISO 12312-2 solar eclipse glasses.'}</li>
                    <li>{language === 'hi' ? 'टोटल ग्रहण के समय Totality Phase में नंगी आँखों से देख सकते हैं।' : 'During totality only, safe to view without glasses.'}</li>
                    <li>{language === 'hi' ? 'पिन-होल कैमरा से अप्रत्यक्ष देखना सुरक्षित।' : 'Pinhole projection is always safe for all phases.'}</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Mantras / Observance */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/20 border border-amber-200 dark:border-amber-800/40 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-saffron-900 font-serif flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-saffron-900" />
                {language === 'hi' ? 'ग्रहण के समय आचरण और मंत्र' : 'Observances & Mantras During Eclipse'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-text-secondary leading-relaxed">
                <div className="space-y-2">
                  <p className="font-bold text-saffron-900">{language === 'hi' ? 'क्या करें' : "Do's"}</p>
                  <ul className="space-y-1.5 list-disc pl-4">
                    <li>{language === 'hi' ? 'गायत्री मंत्र, महामृत्युंजय मंत्र का जप करें।' : 'Chant Gayatri Mantra, Mahamrityunjaya Mantra.'}</li>
                    <li>{language === 'hi' ? 'ग्रहण के बाद स्नान और दान करें।' : 'Take a bath and give charity after the eclipse.'}</li>
                    <li>{language === 'hi' ? 'पेड़-पौधों में पानी डालें।' : 'Water plants after the eclipse ends.'}</li>
                    <li>{language === 'hi' ? 'तुलसी दल को खाने में रखें।' : 'Place Tulsi leaves in cooked food to purify it.'}</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <p className="font-bold text-saffron-900">{language === 'hi' ? 'क्या न करें' : "Don'ts"}</p>
                  <ul className="space-y-1.5 list-disc pl-4">
                    <li>{language === 'hi' ? 'सूतक काल में भोजन न पकाएं।' : 'Do not cook food during Sutak.'}</li>
                    <li>{language === 'hi' ? 'ग्रहण काल में सोना वर्जित है।' : 'Avoid sleeping during the eclipse.'}</li>
                    <li>{language === 'hi' ? 'कोई नई वस्तु या कार्य न शुरू करें।' : 'Do not start new activities or purchases.'}</li>
                    <li>{language === 'hi' ? 'नाखून और बाल काटने से बचें।' : 'Avoid cutting nails or hair.'}</li>
                  </ul>
                </div>
              </div>

              {/* Surya Grahan Mantra */}
              <div className="bg-white/50 dark:bg-black/20 border border-amber-300/50 rounded-2xl p-4 text-center space-y-2">
                <p className="text-[10px] uppercase tracking-widest font-black text-saffron-900/60">
                  {language === 'hi' ? 'सूर्य ग्रहण मंत्र' : 'Surya Grahan Mantra'}
                </p>
                <p className="font-devanagari text-base font-bold text-saffron-900 leading-relaxed">
                  ॐ सूर्याय नमः। ॐ आदित्याय विद्महे सहस्रकिरणाय धीमहि तन्नो भानुः प्रचोदयात्॥
                </p>
                <p className="text-[10px] text-text-secondary/70 italic">
                  Oṃ Sūryāya Namaḥ — Gayatri Mantra of the Sun
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </PlanetsLayout>
  );
}
