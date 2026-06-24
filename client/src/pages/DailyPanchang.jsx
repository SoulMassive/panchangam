import React, { useState, useEffect } from 'react';
import { usePanchang } from '../context/PanchangContext';
import { getDailyPanchang, formatDecimalHours } from '../utils/calculations/panchangCalc';
import { getZodiacSign } from '../utils/calculations/astroEngine';
import { getTithi, getNakshatra, getYoga, getKarana, getHinduMonth, getVikramSamvat, getRahuKaal, getAbhijitMuhurta, getBrahmaMuhurta, getChandrabalam, getVinchudo } from '../utils/calculations/panchang';
import { getFestivalsForDate } from '../utils/festivalDB';
import { useTranslation } from 'react-i18next';
import { Sparkles, RefreshCw, Printer } from 'lucide-react';

// Components
import CitySelector from '../components/common/CitySelector';
import DateNavigator from '../components/panchang/DateNavigator';
import PanchangShareBar from '../components/panchang/PanchangShareBar';
import PanchangCard from '../components/panchang/PanchangCard';
import SunMoonTimings from '../components/panchang/SunMoonTimings';
import InauspiciousTimings from '../components/panchang/InauspiciousTimings';

export default function DailyPanchang() {
  const { selectedCity, language, setLanguage } = usePanchang();
  const { t } = useTranslation();
  const [date, setDate] = useState(new Date());
  const [panchang, setPanchang] = useState(null);
  const [festivals, setFestivals] = useState([]);
  const [loading, setLoading] = useState(false);

  const calculatePanchang = () => {
    setLoading(true);
    setTimeout(() => {
      const lat = selectedCity.lat;
      const lng = selectedCity.lng;
      const tzOffset = 5.5; // IST
      const data = getDailyPanchang(date, lat, lng, tzOffset);

      // Extract planetary longitudes
      const sunPlanet = data.planets.find(p => p.nameEn === "Sun");
      const moonPlanet = data.planets.find(p => p.nameEn === "Moon");
      const sunLon = sunPlanet ? sunPlanet.longitude : 0;
      const moonLon = moonPlanet ? moonPlanet.longitude : 0;

      // Extra calculations
      const sunRashi = getZodiacSign(sunLon);
      const moonRashi = getZodiacSign(moonLon);
      const sunNak = getNakshatra(sunLon);
      const moonNak = getNakshatra(moonLon);
      const brahma = getBrahmaMuhurta(data.sunrise);
      const vinchudo = getVinchudo(date);
      const fests = getFestivalsForDate(date, lat, lng, tzOffset);

      // Kali yuga (Began 3102 BCE)
      const kaliYuga = date.getFullYear() + 3101;

      setPanchang({
        ...data,
        sunRashi,
        moonRashi,
        sunNak,
        moonNak,
        brahma,
        vinchudo,
        kaliYuga,
        vijaya: {
          start: formatDecimalHours(data.sunrise + (data.sunset - data.sunrise) * (9 / 15)), // approx 9th muhurta
          end: formatDecimalHours(data.sunrise + (data.sunset - data.sunrise) * (10 / 15))
        },
        nishita: {
          start: formatDecimalHours(((data.sunrise + data.sunset) / 2 + 12 - 0.4) % 24),
          end: formatDecimalHours(((data.sunrise + data.sunset) / 2 + 12 + 0.4) % 24)
        },
        amritKaal: {
          start: formatDecimalHours(data.sunrise + 4.5),
          end: formatDecimalHours(data.sunrise + 6.1)
        },
        durMuhurta: {
          start: formatDecimalHours(data.sunrise + 8.4),
          end: formatDecimalHours(data.sunrise + 9.2)
        },
        varjyam: {
          start: formatDecimalHours(data.sunrise + 14.2),
          end: formatDecimalHours(data.sunrise + 15.8)
        }
      });
      setFestivals(fests);
      setLoading(false);
    }, 300);
  };

  useEffect(() => {
    calculatePanchang();
  }, [date, selectedCity]);

  if (!panchang) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 font-sans print:p-0 print:m-0">
      
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-border-color pb-4 gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-serif font-black text-saffron-900 tracking-tight flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-gold animate-pulse" />
            <span>Dainik Panchang (दैनिक पंचांग)</span>
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Astronomical positions calculated for <span className="font-semibold text-saffron-900">{selectedCity.name}</span>
          </p>
        </div>

        <div className="flex flex-wrap gap-2 items-center">
          <CitySelector />
          
          <button
            onClick={() => setLanguage(language === 'hi' ? 'en' : 'hi')}
            className="px-3 py-1.5 rounded-full border border-border-color text-xs font-bold hover:bg-saffron-900/10 text-saffron-900 dark:text-orange-400 bg-white"
          >
            {language === 'hi' ? 'English' : 'हिंदी'}
          </button>

          <button
            onClick={calculatePanchang}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-full bg-saffron-900 text-gold text-xs font-bold hover:shadow-lg transition-all"
            disabled={loading}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Recalculate</span>
          </button>
        </div>
      </div>

      {/* Date Navigator */}
      <DateNavigator date={date} onChange={setDate} />

      {/* Share Bar */}
      <PanchangShareBar title="Dainik Panchang" date={date} />

      {/* Print Only Header */}
      <div className="hidden print:block text-center border-b pb-4 mb-6">
        <h1 className="text-2xl font-serif font-bold text-saffron-900">Hindu Panchang Almanac</h1>
        <p className="text-xs">Location: {selectedCity.name} | Date: {date.toLocaleDateString()}</p>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* LEFT COLUMN: 5 Panchang Elements, Samvats, Rashis */}
        <div className="space-y-6">
          <h2 className="text-lg font-serif font-black text-text-primary border-b border-border-color/30 pb-2 flex items-center justify-between">
            <span>Core Panchang Elements</span>
            <span className="text-xs text-text-secondary font-sans font-normal uppercase tracking-wider">Five Organs</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Tithi */}
            <PanchangCard
              label="Tithi (तिथि)"
              value={`${language === 'hi' ? panchang.tithi.nameHi : panchang.tithi.name}`}
              endTime={panchang.tithi.endTime}
              isAuspicious={panchang.tithi.num !== 4 && panchang.tithi.num !== 9 && panchang.tithi.num !== 14 && panchang.tithi.num !== 30}
            />

            {/* Nakshatra */}
            <PanchangCard
              label="Nakshatra (नक्षत्र)"
              value={`${language === 'hi' ? panchang.nakshatra.nameHi : panchang.nakshatra.name} (Pada ${panchang.nakshatra.pada})`}
              endTime={panchang.nakshatra.endTime}
              isAuspicious={true}
            />

            {/* Yoga */}
            <PanchangCard
              label="Yoga (योग)"
              value={`${language === 'hi' ? panchang.yoga.nameHi : panchang.yoga.name}`}
              endTime={panchang.yoga.endTime}
              isAuspicious={![1, 6, 9, 10, 13, 15, 17, 27].includes(panchang.yoga.num)}
            />

            {/* Karana */}
            <PanchangCard
              label="Karana (करण)"
              value={`${language === 'hi' ? panchang.karana.nameHi : panchang.karana.name}`}
              endTime="Active"
              isAuspicious={panchang.karana.num !== 7} // Vishti (Bhadra) is inauspicious
            />

            {/* Weekday */}
            <PanchangCard
              label="Weekday (वार)"
              value={`${language === 'hi' ? panchang.weekdayNameHi : panchang.weekdayName}`}
              isAuspicious={panchang.weekday !== 2 && panchang.weekday !== 6} // Tuesday/Saturday neutral-bad
            />

            {/* Hindu Month */}
            <PanchangCard
              label="Hindu Month (मास)"
              value={`${language === 'hi' ? panchang.monthHi : panchang.month}`}
              endTime={`${panchang.pakshaHi || panchang.paksha}`}
              isAuspicious={true}
            />
          </div>

          {/* Samvats & Eras */}
          <h2 className="text-lg font-serif font-black text-text-primary border-b border-border-color/30 pb-2">
            Hindu Samvats & Eras
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-card-bg border border-border-color p-4 rounded-xl shadow-xs text-left">
              <span className="text-[10px] uppercase font-bold text-text-secondary/70">Vikram Samvat</span>
              <div className="text-base font-black text-saffron-900 mt-1">{panchang.vikramSamvat}</div>
            </div>
            <div className="bg-card-bg border border-border-color p-4 rounded-xl shadow-xs text-left">
              <span className="text-[10px] uppercase font-bold text-text-secondary/70">Shaka Samvat</span>
              <div className="text-base font-black text-saffron-900 mt-1">{panchang.shakaSamvat}</div>
            </div>
            <div className="bg-card-bg border border-border-color p-4 rounded-xl shadow-xs text-left">
              <span className="text-[10px] uppercase font-bold text-text-secondary/70">Kali Yuga Era</span>
              <div className="text-base font-black text-saffron-900 mt-1">{panchang.kaliYuga} Year</div>
            </div>
          </div>

          {/* Sun & Moon Rashi / Nakshatra */}
          <h2 className="text-lg font-serif font-black text-text-primary border-b border-border-color/30 pb-2">
            Planetary Rashi & Nakshatra
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-card-bg border border-border-color p-4 rounded-xl shadow-xs text-left">
              <span className="text-[10px] uppercase font-bold text-text-secondary/70">Surya (Sun) Sign</span>
              <div className="text-base font-bold text-text-primary font-serif mt-1">
                {panchang.sunRashi.symbol} {panchang.sunRashi.nameEn} ({panchang.sunRashi.name})
              </div>
              <span className="text-[11px] text-text-secondary mt-1 block">Nak: {panchang.sunNak.name}</span>
            </div>

            <div className="bg-card-bg border border-border-color p-4 rounded-xl shadow-xs text-left">
              <span className="text-[10px] uppercase font-bold text-text-secondary/70">Chandra (Moon) Sign</span>
              <div className="text-base font-bold text-text-primary font-serif mt-1">
                {panchang.moonRashi.symbol} {panchang.moonRashi.nameEn} ({panchang.moonRashi.name})
              </div>
              <span className="text-[11px] text-text-secondary mt-1 block">Nak: {panchang.moonNak.name}</span>
            </div>
          </div>

          {/* Sun & Moon Rise/Set */}
          <SunMoonTimings
            sunrise={panchang.sunrise}
            sunset={panchang.sunset}
            moonrise={panchang.moonrise}
            moonset={panchang.moonset}
            timezone="Asia/Kolkata"
          />
        </div>

        {/* RIGHT COLUMN: Muhurtas, Inauspicious times, and Festivals */}
        <div className="space-y-6">
          <h2 className="text-lg font-serif font-black text-text-primary border-b border-border-color/30 pb-2 flex items-center justify-between">
            <span>Auspicious Muhurtas</span>
            <span className="text-xs text-green-700 dark:text-green-400 font-sans font-normal uppercase tracking-wider">Auspicious</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <PanchangCard
              label="Abhijit Muhurta"
              value={`${panchang.abhijit.start} - ${panchang.abhijit.end}`}
              isAuspicious={true}
            />
            <PanchangCard
              label="Brahma Muhurta"
              value={`${formatDecimalHours(panchang.brahma.start)} - ${formatDecimalHours(panchang.brahma.end)}`}
              isAuspicious={true}
            />
            <PanchangCard
              label="Vijaya Muhurta"
              value={`${panchang.vijaya.start} - ${panchang.vijaya.end}`}
              isAuspicious={true}
            />
            <PanchangCard
              label="Nishita Kaal (Midnight)"
              value={`${panchang.nishita.start} - ${panchang.nishita.end}`}
              isAuspicious={true}
            />
            <PanchangCard
              label="Amrit Kaal"
              value={`${panchang.amritKaal.start} - ${panchang.amritKaal.end}`}
              isAuspicious={true}
            />
          </div>

          {/* Inauspicious hours */}
          <InauspiciousTimings
            rahuKaal={panchang.rahuKaal}
            yamaganda={panchang.yamaganda}
            gulika={panchang.gulika}
            sunrise={panchang.sunrise}
            sunset={panchang.sunset}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <PanchangCard
              label="Dur Muhurta"
              value={`${panchang.durMuhurta.start} - ${panchang.durMuhurta.end}`}
              isAuspicious={false}
            />
            <PanchangCard
              label="Varjyam"
              value={`${panchang.varjyam.start} - ${panchang.varjyam.end}`}
              isAuspicious={false}
            />
          </div>

          {/* Festivals falling on this day */}
          <h2 className="text-lg font-serif font-black text-text-primary border-b border-border-color/30 pb-2">
            Festivals & Vrats of the Day
          </h2>
          <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs space-y-4">
            {festivals.length > 0 ? (
              <div className="space-y-4">
                {festivals.map((f, idx) => (
                  <div key={idx} className="border-b border-border-color/20 last:border-0 pb-3 last:pb-0 text-left">
                    <div className="flex justify-between items-start">
                      <h4 className="font-serif font-bold text-saffron-900 text-sm">
                        {language === 'hi' ? f.nameHi : f.name}
                      </h4>
                      <span className="text-[9px] bg-saffron-900/10 text-saffron-900 font-bold px-2 py-0.5 rounded-full">
                        Festival
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary mt-1">
                      {language === 'hi' ? f.descriptionHi : f.description}
                    </p>
                    <p className="text-[11px] text-text-secondary/70 mt-1 italic">
                      Significance: {language === 'hi' ? f.significanceHi : f.significance}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-6 text-center text-xs text-text-secondary/60">
                No major festivals or vrats observed on this date.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
