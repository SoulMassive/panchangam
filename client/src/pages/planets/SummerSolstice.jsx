import React, { useState } from 'react';
import { usePanchang } from '../../context/PanchangContext';
import solsticeData from '../../data/planets/solstice_equinox_2020_2030.json';
import PlanetsLayout from '../../components/planets/PlanetsLayout';
import { getSunriseSunset } from '../../utils/calculations/astroEngine';
import CountdownTimer from '../../components/planets/CountdownTimer';
import { Sun, ShieldAlert, Sparkles } from 'lucide-react';

// Animated daylight bar for summer solstice
function LongDayBar({ daylightHours, language }) {
  const totalHours = 24;
  const daylightPct = (daylightHours / totalHours) * 100;
  const nightPct = 100 - daylightPct;
  const daylightH = Math.floor(daylightHours);
  const daylightM = Math.round((daylightHours - daylightH) * 60);

  return (
    <div className="space-y-3">
      <div className="w-full h-8 rounded-xl overflow-hidden flex">
        <div
          className="h-full bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 flex items-center justify-center transition-all duration-700"
          style={{ width: `${daylightPct}%` }}
        >
          <span className="text-[9px] font-black text-amber-900 whitespace-nowrap px-1">
            ☀️ {daylightH}h {daylightM}m
          </span>
        </div>
        <div
          className="h-full bg-gradient-to-r from-indigo-900 to-slate-900 flex items-center justify-center"
          style={{ width: `${nightPct}%` }}
        >
          <span className="text-[9px] font-black text-indigo-200 whitespace-nowrap px-1">
            🌙 {(24 - daylightHours).toFixed(1)}h
          </span>
        </div>
      </div>
      <div className="flex justify-between text-[10px] text-text-secondary font-semibold">
        <span>0:00</span>
        <span className="text-saffron-900 font-bold">
          {language === 'hi' ? 'सूर्योदय' : 'Sunrise'} ~{String(Math.floor(12 - daylightHours / 2)).padStart(2,'0')}:{String(Math.round((12 - daylightHours / 2 - Math.floor(12 - daylightHours / 2)) * 60)).padStart(2,'0')}
        </span>
        <span className="text-saffron-900 font-bold">
          {language === 'hi' ? 'सूर्यास्त' : 'Sunset'} ~{String(Math.floor(12 + daylightHours / 2)).padStart(2,'0')}:{String(Math.round((12 + daylightHours / 2 - Math.floor(12 + daylightHours / 2)) * 60)).padStart(2,'0')}
        </span>
        <span>24:00</span>
      </div>
    </div>
  );
}

export default function SummerSolstice() {
  const { language, selectedCity } = usePanchang();
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);

  const solstice = solsticeData.solstices.find(s => s.year === selectedYear);
  const now = new Date();

  const summerDate = solstice ? new Date(`${solstice.summerDate}T${solstice.summerTimeUTC}Z`) : null;
  const isFuture = summerDate ? now < summerDate : false;

  // Daylight hours on the summer solstice
  const lat = selectedCity?.lat ?? 28.6139;
  let daylightHours = null;
  if (solstice) {
    const solsticeDay = new Date(`${solstice.summerDate}T12:00:00Z`);
    const { rise, set } = getSunriseSunset(solsticeDay, lat, selectedCity?.lng ?? 77.2090, 5.5);
    if (rise !== null && set !== null) {
      daylightHours = set - rise;
    }
  }

  const formatDateTime = (dt) =>
    dt.toLocaleString(language === 'hi' ? 'hi-IN' : 'en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit', timeZoneName: 'short'
    });

  return (
    <PlanetsLayout
      title={language === 'hi' ? 'ग्रीष्मकालीन संक्रांति (कर्क संक्रांति / दक्षिणायन)' : 'Summer Solstice (Karka Sankranti / Dakshinayana)'}
      titleHindi="दक्षिणायन — ग्रीष्मकालीन संक्रांति"
      subtitle={language === 'hi' ? 'वर्ष का सबसे लंबा दिन और सूर्य का दक्षिण दिशा में गमन' : 'Longest day of the year & Sun\'s southward transition'}
      description={
        language === 'hi'
          ? 'ग्रीष्मकालीन संक्रांति वह खगोलीय क्षण है जब सूर्य अपनी उत्तरतम स्थिति पर पहुँचता है और दक्षिण की ओर मुड़ता है। इसे दक्षिणायन का प्रारंभ कहा जाता है।'
          : 'The summer solstice marks the astronomical moment when the Sun reaches its northernmost declination (+23.44°) and begins its southward journey. This marks the start of Dakshinayana (southern path of the Sun).'
      }
      selectedYear={selectedYear}
      setSelectedYear={setSelectedYear}
    >
      <div className="space-y-8">

        {/* Key Info Banner */}
        {solstice && (
          <div className="bg-gradient-to-br from-amber-500 via-orange-600 to-amber-700 text-white rounded-3xl p-8 space-y-6 shadow-2xl">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Sun className="w-5 h-5 text-amber-200 animate-spin-slow" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-amber-200">
                    {selectedYear} {language === 'hi' ? 'ग्रीष्मकालीन संक्रांति' : 'Summer Solstice'}
                  </span>
                </div>
                <h2 className="text-2xl font-serif font-black text-white">
                  {language === 'hi' ? 'दक्षिणायन — कर्क संक्रांति' : 'Dakshinayana — Karka Sankranti'}
                </h2>
                <p className="text-lg font-bold text-amber-100">
                  {summerDate ? formatDateTime(summerDate) : '—'}
                </p>
                <p className="text-xs text-amber-200/70">
                  {language === 'hi'
                    ? 'सूर्य की खगोलीय स्थिति: कर्क राशि में प्रवेश (सायण देशांतर ≈ 90°)'
                    : 'Sun\'s astronomical position: Cancer entry (Tropical longitude ≈ 90°)'}
                </p>
              </div>
              {isFuture && summerDate && (
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                  <p className="text-[9px] uppercase tracking-wider text-amber-100 font-black mb-2 flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" />
                    {language === 'hi' ? 'अगला दक्षिणायन' : 'Countdown'}
                  </p>
                  <CountdownTimer targetDate={summerDate.toISOString()} />
                </div>
              )}
            </div>

            {/* Daylight bar */}
            {daylightHours && (
              <div className="space-y-2">
                <p className="text-xs font-bold text-amber-100">
                  {language === 'hi' ? `${selectedCity?.name || 'स्थान'} में प्रकाश की अवधि` : `Daylight at ${selectedCity?.name || 'location'} on Summer Solstice`}
                </p>
                <LongDayBar daylightHours={daylightHours} language={language} />
              </div>
            )}
          </div>
        )}

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-saffron-900 font-serif border-b border-border-color/20 pb-2">
              {language === 'hi' ? 'खगोलीय तथ्य' : 'Astronomical Facts'}
            </h3>
            <div className="space-y-3 text-xs text-text-secondary">
              {[
                { en: 'Solar Longitude', hi: 'सायण देशांतर', val: '90° (Cancer)', mono: true },
                { en: 'Sun Declination', hi: 'सूर्य उत्तरान्त', val: '+23.44° (Maximum North)', mono: true },
                { en: 'Earth Distance', hi: 'पृथ्वी-सूर्य दूरी', val: '~152.1 million km (Aphelion)' },
                { en: 'Day Length (Tropic N)', hi: 'कर्क रेखा पर दिन', val: '~13h 30m', mono: true },
                { en: 'Night (Same)', hi: 'रात्रि', val: '~10h 30m', mono: true }
              ].map((row, idx) => (
                <div key={idx} className="flex justify-between border-b border-border-color/20 pb-2">
                  <span className="font-semibold">{language === 'hi' ? row.hi : row.en}</span>
                  <span className={`font-bold text-text-primary ${row.mono ? 'font-mono' : ''}`}>{row.val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-saffron-900 font-serif border-b border-border-color/20 pb-2">
              {language === 'hi' ? 'धार्मिक एवं सांस्कृतिक महत्व' : 'Religious & Cultural Significance'}
            </h3>
            <div className="space-y-3 text-xs text-text-secondary leading-relaxed">
              <p><strong className="text-saffron-900">{language === 'hi' ? 'दक्षिणायन:' : 'Dakshinayana:'}</strong> {language === 'hi' ? 'भगवद्गीता में दक्षिणायन में मृत्यु प्राप्त होने वाले को पुनर्जन्म बताया गया है। रात्रि की प्रतीकात्मक विजय।' : 'In the Bhagavad Gita, death during Dakshinayana leads to rebirth. Symbolically represents the night-cycle.'}</p>
              <p><strong className="text-saffron-900">{language === 'hi' ? 'कर्क संक्रांति:' : 'Karka Sankranti:'}</strong> {language === 'hi' ? 'सूर्य कर्क राशि में प्रवेश करता है। इस समय से वर्षा ऋतु का आगमन होता है।' : 'Sun enters Cancer (Karka). Marks the commencement of the monsoon season (Varsha Ritu).'}</p>
              <p><strong className="text-saffron-900">{language === 'hi' ? 'गुरु पूर्णिमा:' : 'Guru Purnima:'}</strong> {language === 'hi' ? 'दक्षिणायन के आसपास गुरु पूर्णिमा का पर्व मनाया जाता है। गुरु को सर्वोच्च महत्व दिया जाता है।' : 'Guru Purnima festival falls around the summer solstice period, honoring teachers and spiritual guides.'}</p>
            </div>
          </div>
        </div>

        {/* Comparison with Winter Solstice */}
        <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-saffron-900 font-serif flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-saffron-900" />
            {language === 'hi' ? 'उत्तरायण vs दक्षिणायन तुलना' : 'Uttarayana vs Dakshinayana Comparison'}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-bg-secondary text-[10px] uppercase tracking-wider text-text-secondary">
                  <th className="py-2 px-4 text-left rounded-l-xl">{language === 'hi' ? 'पक्ष' : 'Aspect'}</th>
                  <th className="py-2 px-4 text-center text-sky-700">
                    {language === 'hi' ? 'उत्तरायण (शीतकालीन संक्रांति)' : 'Uttarayana (Winter Solstice)'}
                  </th>
                  <th className="py-2 px-4 text-center text-amber-700 rounded-r-xl">
                    {language === 'hi' ? 'दक्षिणायन (ग्रीष्मकालीन संक्रांति)' : 'Dakshinayana (Summer Solstice)'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-color/20">
                {[
                  { aspect: language === 'hi' ? 'सायण देशांतर' : 'Solar Longitude', winter: '270° (Capricorn)', summer: '90° (Cancer)' },
                  { aspect: language === 'hi' ? 'सूर्य दिशा' : 'Sun Direction', winter: language === 'hi' ? 'उत्तर की ओर (↑)' : 'Northward ↑', summer: language === 'hi' ? 'दक्षिण की ओर (↓)' : 'Southward ↓' },
                  { aspect: language === 'hi' ? 'दिन की अवधि' : 'Day Length', winter: language === 'hi' ? 'वर्ष का सबसे छोटा दिन' : 'Shortest day of year', summer: language === 'hi' ? 'वर्ष का सबसे लंबा दिन' : 'Longest day of year' },
                  { aspect: language === 'hi' ? 'ऋतु' : 'Season (N. India)', winter: language === 'hi' ? 'शिशिर ऋतु' : 'Shishira (Winter)', summer: language === 'hi' ? 'ग्रीष्म ऋतु' : 'Grishma (Summer)' },
                  { aspect: language === 'hi' ? 'भगवद्गीता फल' : 'Bhagavad Gita', winter: language === 'hi' ? 'मोक्ष (मुक्ति)' : 'Moksha (Liberation)', summer: language === 'hi' ? 'पुनर्जन्म' : 'Reincarnation' },
                  { aspect: language === 'hi' ? 'पर्व' : 'Festivals', winter: language === 'hi' ? 'मकर संक्रांति, पोंगल, लोहड़ी' : 'Makar Sankranti, Pongal, Lohri', summer: language === 'hi' ? 'कर्क संक्रांति, गुरु पूर्णिमा' : 'Karka Sankranti, Guru Purnima' }
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-bg-secondary/50 transition-all">
                    <td className="py-3 px-4 font-bold text-text-secondary">{row.aspect}</td>
                    <td className="py-3 px-4 text-center text-sky-700 font-semibold">{row.winter}</td>
                    <td className="py-3 px-4 text-center text-amber-700 font-semibold">{row.summer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* All years table */}
        <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-saffron-900 font-serif">
            {language === 'hi' ? '2020–2030 ग्रीष्मकालीन संक्रांति सारिणी' : '2020–2030 Summer Solstice Table'}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-saffron-900 text-white text-[10px] uppercase tracking-wider">
                  <th className="py-3 px-4 text-left rounded-l-xl">{language === 'hi' ? 'वर्ष' : 'Year'}</th>
                  <th className="py-3 px-4 text-left">{language === 'hi' ? 'तिथि' : 'Date'}</th>
                  <th className="py-3 px-4 text-left rounded-r-xl">{language === 'hi' ? 'UTC समय' : 'UTC Time'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-color/20">
                {solsticeData.solstices.map(s => (
                  <tr
                    key={s.year}
                    className={`hover:bg-bg-secondary transition-all cursor-pointer ${s.year === selectedYear ? 'bg-saffron-900/5 font-bold' : ''}`}
                    onClick={() => setSelectedYear(s.year)}
                  >
                    <td className="py-3 px-4 font-black text-saffron-900">{s.year}</td>
                    <td className="py-3 px-4 text-text-primary">{s.summerDate}</td>
                    <td className="py-3 px-4 font-mono text-text-secondary">{s.summerTimeUTC}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </PlanetsLayout>
  );
}
