import React, { useState } from 'react';
import { usePanchang } from '../../context/PanchangContext';
import solsticeData from '../../data/planets/solstice_equinox_2020_2030.json';
import PlanetsLayout from '../../components/planets/PlanetsLayout';
import { getSunriseSunset } from '../../utils/calculations/astroEngine';
import CountdownTimer from '../../components/planets/CountdownTimer';
import { Moon, ShieldAlert, AlignLeft, Sun } from 'lucide-react';

// Animated daylight bar for winter solstice
function DaylightBar({ daylightHours, language }) {
  const totalHours = 24;
  const daylightPct = (daylightHours / totalHours) * 100;
  const nightPct = 100 - daylightPct;
  const daylightH = Math.floor(daylightHours);
  const daylightM = Math.round((daylightHours - daylightH) * 60);

  return (
    <div className="space-y-3">
      <div className="w-full h-8 rounded-xl overflow-hidden flex">
        <div
          className="h-full bg-gradient-to-r from-amber-400 to-amber-600 flex items-center justify-center transition-all duration-700"
          style={{ width: `${daylightPct}%` }}
        >
          <span className="text-[9px] font-black text-white whitespace-nowrap px-1">
            ☀️ {daylightH}h {daylightM}m
          </span>
        </div>
        <div
          className="h-full bg-gradient-to-r from-indigo-900 to-slate-950 flex items-center justify-center"
          style={{ width: `${nightPct}%` }}
        >
          <span className="text-[9px] font-black text-indigo-200 whitespace-nowrap px-1">
            🌙 {Math.round(24 - daylightHours * 10) / 10}h
          </span>
        </div>
      </div>
      <div className="flex justify-between text-[10px] text-text-secondary font-semibold">
        <span>0:00</span>
        <span className="text-saffron-900 font-bold">{language === 'hi' ? 'सूर्योदय' : 'Sunrise'} ~{String(Math.floor(12 - daylightHours / 2)).padStart(2,'0')}:{String(Math.round((12 - daylightHours / 2 - Math.floor(12 - daylightHours / 2)) * 60)).padStart(2,'0')}</span>
        <span className="text-saffron-900 font-bold">{language === 'hi' ? 'सूर्यास्त' : 'Sunset'} ~{String(Math.floor(12 + daylightHours / 2)).padStart(2,'0')}:{String(Math.round((12 + daylightHours / 2 - Math.floor(12 + daylightHours / 2)) * 60)).padStart(2,'0')}</span>
        <span>24:00</span>
      </div>
    </div>
  );
}

export default function WinterSolstice() {
  const { language, selectedCity } = usePanchang();
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);

  const solstice = solsticeData.solstices.find(s => s.year === selectedYear);
  const now = new Date();

  const winterDate = solstice ? new Date(`${solstice.winterDate}T${solstice.winterTimeUTC}Z`) : null;
  const isFuture = winterDate ? now < winterDate : false;

  // Compute daylight hours on the winter solstice for selected city
  const lat = selectedCity?.lat ?? 28.6139;
  let daylightHours = null;
  if (solstice) {
    const solsticeDay = new Date(`${solstice.winterDate}T12:00:00Z`);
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

  const solsticesByYear = solsticeData.solstices;

  return (
    <PlanetsLayout
      title={language === 'hi' ? 'शीतकालीन संक्रांति (मकर संक्रांति / उत्तरायण)' : 'Winter Solstice (Makar Sankranti / Uttarayana)'}
      titleHindi="उत्तरायण — शीतकालीन संक्रांति"
      subtitle={language === 'hi' ? 'वर्ष का सबसे छोटा दिन और सूर्य का उत्तर दिशा में गमन' : 'Shortest day of the year & Sun\'s northward transition'}
      description={
        language === 'hi'
          ? 'शीतकालीन संक्रांति वह खगोलीय क्षण है जब सूर्य अपनी दक्षिणतम स्थिति (मकर संक्रांति) से उत्तर की ओर मुड़ता है। इसे उत्तरायण या दक्षिणायन परिवर्तन का प्रारंभ भी कहा जाता है।'
          : 'The winter solstice marks the astronomical moment when the Sun reaches its southernmost declination and begins its northward journey. Known as Uttarayana (the northern path of the Sun) in Hindu tradition.'
      }
      selectedYear={selectedYear}
      setSelectedYear={setSelectedYear}
    >
      <div className="space-y-8">

        {/* Key Info Banner */}
        {solstice && (
          <div className="bg-gradient-to-br from-sky-900 via-indigo-950 to-slate-950 text-white rounded-3xl p-8 space-y-6 shadow-2xl">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <AlignLeft className="w-5 h-5 text-sky-300" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-sky-300">
                    {selectedYear} {language === 'hi' ? 'शीतकालीन संक्रांति' : 'Winter Solstice'}
                  </span>
                </div>
                <h2 className="text-2xl font-serif font-black text-sky-100">
                  {language === 'hi' ? 'उत्तरायण — मकर संक्रांति' : 'Uttarayana — Makar Sankranti'}
                </h2>
                <p className="text-lg font-bold text-amber-300">
                  {winterDate ? formatDateTime(winterDate) : '—'}
                </p>
                <p className="text-xs text-sky-200/70">
                  {language === 'hi'
                    ? 'सूर्य की खगोलीय स्थिति: मकर राशि में प्रवेश (सायण देशांतर ≈ 270°)'
                    : 'Sun\'s astronomical position: Capricorn entry (Tropical longitude ≈ 270°)'}
                </p>
              </div>
              {isFuture && winterDate && (
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                  <p className="text-[9px] uppercase tracking-wider text-sky-300 font-black mb-2 flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" />
                    {language === 'hi' ? 'अगला उत्तरायण' : 'Countdown'}
                  </p>
                  <CountdownTimer targetDate={winterDate.toISOString()} />
                </div>
              )}
            </div>

            {/* Daylight bar */}
            {daylightHours && (
              <div className="space-y-2">
                <p className="text-xs font-bold text-sky-300">
                  {language === 'hi' ? `${selectedCity?.name || 'स्थान'} में प्रकाश की अवधि` : `Daylight at ${selectedCity?.name || 'location'} on Winter Solstice`}
                </p>
                <DaylightBar daylightHours={daylightHours} language={language} />
              </div>
            )}
          </div>
        )}

        {/* Astronomical Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-saffron-900 font-serif border-b border-border-color/20 pb-2">
              {language === 'hi' ? 'खगोलीय तथ्य' : 'Astronomical Facts'}
            </h3>
            <div className="space-y-3 text-xs text-text-secondary">
              {[
                { en: 'Solar Longitude', hi: 'सायण देशांतर', val: '270° (Capricorn)', mono: true },
                { en: 'Sun Declination', hi: 'सूर्य दक्षिणान्त', val: '-23.44° (Maximum South)', mono: true },
                { en: 'Earth Distance', hi: 'पृथ्वी-सूर्य दूरी', val: '~147.1 million km (Perihelion)' },
                { en: 'Day Length (Equator)', hi: 'भूमध्य रेखा पर दिन', val: '12h 00m exactly', mono: true },
                { en: 'IST Offset', hi: 'IST ऑफसेट', val: 'UTC +5:30', mono: true }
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
              <p><strong className="text-saffron-900">{language === 'hi' ? 'उत्तरायण:' : 'Uttarayana:'}</strong> {language === 'hi' ? 'भगवद्गीता में श्रीकृष्ण ने कहा है कि उत्तरायण में मृत्यु प्राप्त होने वाले को मोक्ष मिलता है।' : 'In the Bhagavad Gita, Lord Krishna says those who die during Uttarayana attain liberation (Moksha).'}</p>
              <p><strong className="text-saffron-900">{language === 'hi' ? 'मकर संक्रांति:' : 'Makar Sankranti:'}</strong> {language === 'hi' ? 'सूर्य के मकर राशि में प्रवेश पर यह पर्व मनाया जाता है। तिल-गुड़ और पतंगोत्सव इसकी विशेषताएँ हैं।' : 'Celebrated when the Sun enters Capricorn (Makara). Known for sesame-jaggery sweets and kite flying.'}</p>
              <p><strong className="text-saffron-900">{language === 'hi' ? 'पोंगल / लोहड़ी:' : 'Pongal / Lohri:'}</strong> {language === 'hi' ? 'दक्षिण भारत में पोंगल और उत्तर भारत में लोहड़ी इसी अवसर पर मनाई जाती है।' : 'Celebrated as Pongal in South India and Lohri in Punjab simultaneously with the solstice transition.'}</p>
            </div>
          </div>
        </div>

        {/* All years table */}
        <div className="bg-card-bg border border-border-color rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-saffron-900 font-serif">
            {language === 'hi' ? '2020–2030 शीतकालीन संक्रांति सारिणी' : '2020–2030 Winter Solstice Table'}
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
                {solsticesByYear.map(s => (
                  <tr
                    key={s.year}
                    className={`hover:bg-bg-secondary transition-all cursor-pointer ${s.year === selectedYear ? 'bg-saffron-900/5 font-bold' : ''}`}
                    onClick={() => setSelectedYear(s.year)}
                  >
                    <td className="py-3 px-4 font-black text-saffron-900">{s.year}</td>
                    <td className="py-3 px-4 text-text-primary">{s.winterDate}</td>
                    <td className="py-3 px-4 font-mono text-text-secondary">{s.winterTimeUTC}</td>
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
