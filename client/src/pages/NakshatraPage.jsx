import React, { useState, useEffect } from 'react';
import { usePanchang } from '../context/PanchangContext';
import { getDailyPanchang } from '../utils/calculations/panchangCalc';
import { getZodiacSign } from '../utils/calculations/astroEngine';
import { getNakshatra } from '../utils/calculations/panchang';
import { nakshatraNames } from '../utils/calculations/panchangCalc';
import { Compass, Sparkles, Search, ChevronDown, ChevronUp, UserCheck, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Components
import CitySelector from '../components/common/CitySelector';
import DateNavigator from '../components/panchang/DateNavigator';

// 27 Nakshatras detailed traits
const nakshatrasRef = [
  { id: 1, name: "Ashwini", deity: "Ashwini Kumaras", symbol: "Horse's head", rashi: "Mesha (Aries)", nature: "Light, Swift", lucky: "Red, 9", compatible: "Bharani, Pusya", career: "Medicine, transportation, military, sports", health: "Generally strong, head/brain vulnerability", personality: "Energetic, pioneering, sometimes impatient and impulsive." },
  { id: 2, name: "Bharani", deity: "Yama", symbol: "Yoni", rashi: "Mesha (Aries)", nature: "Fierce", lucky: "Pink, 6", compatible: "Ashwini, Revati", career: "Creative fields, justice, chemistry, forensics", health: "Eye strain, reproductive system issues", personality: "Passionate, determined, undergoes major transformations." },
  { id: 3, name: "Krittika", deity: "Agni", symbol: "Knife or razor", rashi: "Mesha/Vrishabha", nature: "Mixed", lucky: "Gold, 1", compatible: "Rohini, Hasta", career: "Cooking, fire departments, metallurgy, politics", health: "Fever, digestive upsets, throat irritation", personality: "Sharp intellect, critical, protective of loved ones." },
  { id: 4, name: "Rohini", deity: "Brahma", symbol: "Chariot", rashi: "Vrishabha (Taurus)", nature: "Fixed", lucky: "White, 2", compatible: "Mrigashirsha, Anuradha", career: "Agriculture, creative arts, food processing, design", health: "Throat and vocal issues, stress-related pain", personality: "Charismatic, artistic, family-oriented, highly attractive." },
  { id: 5, name: "Mrigashirsha", deity: "Soma (Moon)", symbol: "Deer's head", rashi: "Vrishabha/Mithuna", nature: "Soft", lucky: "Silver, 9", compatible: "Rohini, Punarvasu", career: "Research, writing, astronomy, communications", health: "Lungs, arms/shoulders vulnerability", personality: "Curious, wanderer, seeking truth, highly analytical." },
  { id: 6, name: "Ardra", deity: "Rudra (Shiva)", symbol: "Teardrop", rashi: "Mithuna (Gemini)", nature: "Sharp", lucky: "Green, 4", compatible: "Mrigashirsha, Shatabhisha", career: "IT, hardware, electronics, waste recycling", health: "Nerve disorders, skin allergies", personality: "Intense, handles crises well, destructive yet constructive." },
  { id: 7, name: "Punarvasu", deity: "Aditi", symbol: "Bow & quiver", rashi: "Mithuna/Karka", nature: "Movable", lucky: "Yellow, 3", compatible: "Pushya, Swati", career: "Teaching, counseling, travel, writing", health: "Lungs, stomach sensitivity", personality: "Optimistic, kind-hearted, enjoys returns to home, spiritual." },
  { id: 8, name: "Pushya", deity: "Brihaspati", symbol: "Flower", rashi: "Karka (Cancer)", nature: "Light", lucky: "Cream, 8", compatible: "Punarvasu, Ashlesha", career: "Government posts, clergy, milk/dairy business", health: "Chest, liver issues", personality: "Nurturing, highly religious, reliable, protective." },
  { id: 9, name: "Ashlesha", deity: "Nagas (Serpents)", symbol: "Coiled serpent", rashi: "Karka (Cancer)", nature: "Fierce", lucky: "Black, 5", compatible: "Pushya, Magha", career: "Law, strategy, chemical research, audits", health: "Joint pain, food poisoning", personality: "Shrewd, strategic, mystical, protective of secrets." },
  { id: 10, name: "Magha", deity: "Pitris (Ancestors)", symbol: "Royal throne", rashi: "Simha (Leo)", nature: "Fierce", lucky: "Maroon, 10", compatible: "Ashlesha, Purva Phalguni", career: "Ancestral inheritance, management, administrative services", health: "Heart problems, back aches", personality: "Dignified, values lineage, authoritative, proud." },
  { id: 11, name: "Purva Phalguni", deity: "Bhaga", symbol: "Front legs of bed", rashi: "Simha (Leo)", nature: "Fierce", lucky: "Brown, 6", compatible: "Magha, Uttara Phalguni", career: "Event managers, actors, relationship advisors", health: "Heart, blood pressure", personality: "Fun-loving, creative, highly social, enjoys comfort." },
  { id: 12, name: "Uttara Phalguni", deity: "Aryaman", symbol: "Four legs of bed", rashi: "Simha/Kanya", nature: "Fixed", lucky: "Golden-Yellow, 1", compatible: "Purva Phalguni, Hasta", career: "Charitable trust heads, public relations, hospitality", health: "Spine, nervous system", personality: "Generous, reliable, helpful, seeks lifelong alliances." },
  { id: 13, name: "Hasta", deity: "Savitr (Sun)", symbol: "Hand or fist", rashi: "Kanya (Virgo)", nature: "Light", lucky: "Green, 2", compatible: "Uttara Phalguni, Chitra", career: "Handicrafts, publishing, comedy, sales", health: "Hand/finger injuries, digestion", personality: "Clever, practical, skilled with hands, witty." },
  { id: 14, name: "Chitra", deity: "Vishwakarma", symbol: "Jewel", rashi: "Kanya/Tula", nature: "Soft", lucky: "Pink, 9", compatible: "Hasta, Swati", career: "Architecture, fashion design, surgery, sculpture", health: "Kidney, lower abdomen vulnerability", personality: "Aesthetic-oriented, loves style, sharp intellect, expressive." },
  { id: 15, name: "Swati", deity: "Vayu", symbol: "Shoot of plant", rashi: "Tula (Libra)", nature: "Movable", lucky: "Purple, 4", compatible: "Chitra, Vishakha", career: "Trade, stock market, transport, flight attendants", health: "Urinary tract, skin issues", personality: "Independent, flexible, diplomatic, values freedom." },
  { id: 16, name: "Vishakha", deity: "Indra & Agni", symbol: "Triumphal arch", rashi: "Tula/Vrishchika", nature: "Mixed", lucky: "Gold, 3", compatible: "Swati, Anuradha", career: "Politics, diplomacy, legal practice, customs officers", health: "Reproductive system, lower abdomen", personality: "Goal-oriented, competitive, determined, sometimes jealous." },
  { id: 17, name: "Anuradha", deity: "Mitra", symbol: "Lotus flower", rashi: "Vrishchika (Scorpio)", nature: "Soft", lucky: "Deep Red, 8", compatible: "Vishakha, Jyeshtha", career: "Mining, oil refining, research in distant lands", health: "Digestive area, lower back", personality: "Loyal friend, survives obstacles, spiritual, enjoys groups." },
  { id: 18, name: "Jyeshtha", deity: "Indra", symbol: "Umbrella", rashi: "Vrishchika (Scorpio)", nature: "Sharp", lucky: "Blue, 5", compatible: "Anuradha, Mula", career: "Security, defense services, investigation, analytics", health: "Joint pain, spine", personality: "Protector, proud, handles pressure, respects seniority." },
  { id: 19, name: "Mula", deity: "Nirriti", symbol: "Coiled roots", rashi: "Dhanu (Sagittarius)", nature: "Sharp", lucky: "Brown, 7", compatible: "Jyeshtha, Purva Ashadha", career: "Botany, research, yoga, philosophy, detective work", health: "Hip and thigh issues, sciatica", personality: "Philosophical, cuts through lies, starts from scratch." },
  { id: 20, name: "Purva Ashadha", deity: "Apah (Water)", symbol: "Winnowing basket", rashi: "Dhanu (Sagittarius)", nature: "Fierce", lucky: "Black, 6", compatible: "Mula, Uttara Ashadha", career: "Navy, marine logistics, pool management, writing", health: "Bladder, thighs", personality: "Determined, believes in self, improves over time, friendly." },
  { id: 21, name: "Uttara Ashadha", deity: "Vishvadevas", symbol: "Elephant tusk", rashi: "Dhanu/Makara", nature: "Fixed", lucky: "Orange, 1", compatible: "Purva Ashadha, Shravana", career: "Public office, judiciary, auditing, administration", health: "Knees, skin", personality: "Virtuous, respected, patient, focused on details." },
  { id: 22, name: "Shravana", deity: "Vishnu", symbol: "Three footprints", rashi: "Makara (Capricorn)", nature: "Movable", lucky: "White, 2", compatible: "Uttara Ashadha, Dhanishta", career: "Oratory, media, preaching, history, recording", health: "Ear pain, knees", personality: "Great listener, values learning, traditional, respected." },
  { id: 23, name: "Dhanishta", deity: "Eight Vasus", symbol: "Drum or flute", rashi: "Makara/Kumbha", nature: "Movable", lucky: "Silver, 9", compatible: "Shravana, Shatabhisha", career: "Music, real estate, metallurgy, acoustics", health: "Ankles, blood circulation", personality: "Wealthy, musically inclined, courageous, loves status." },
  { id: 24, name: "Shatabhisha", deity: "Varuna", symbol: "Empty circle", rashi: "Kumbha (Aquarius)", nature: "Movable", lucky: "Sky Blue, 4", compatible: "Dhanishta, Purva Bhadrapada", career: "Alternative therapy, electricity, aviation, space research", health: "Legs, ankles, nervous issues", personality: "Secretive, healer, independent, handles large crowds." },
  { id: 25, name: "Purva Bhadrapada", deity: "Aja Ekapada", symbol: "Sword", rashi: "Kumbha/Meena", nature: "Fierce", lucky: "Purple, 3", compatible: "Shatabhisha, Uttara Bhadrapada", career: "Priest, funeral industry, dark arts, research", health: "Foot swelling, ankles", personality: "Double personality, honest, idealistic, undergoes suffering." },
  { id: 26, name: "Uttara Bhadrapada", deity: "Ahirbudhnya", symbol: "Twins", rashi: "Meena (Pisces)", nature: "Fixed", lucky: "Deep Blue, 8", compatible: "Purva Bhadrapada, Revati", career: "Counseling, philosophy, meditation centers, charity", health: "Cold, foot pain", personality: "Calm, protective, generous, has deep dream states." },
  { id: 27, name: "Revati", deity: "Pushan", symbol: "Fish", rashi: "Meena (Pisces)", nature: "Soft", lucky: "Pink, 6", compatible: "Uttara Bhadrapada, Ashwini", career: "Travel host, harbor operations, design, pet care", health: "Foot problems, digestion", personality: "Gentle, loves animals, imaginative, seeks peace." }
];

export default function NakshatraPage() {
  const { selectedCity } = usePanchang();
  const [date, setDate] = useState(new Date());
  const [todayNak, setTodayNak] = useState(null);
  const [loading, setLoading] = useState(false);
  const [expandedId, setExpandedId] = useState(null);

  // Nakshatra Finder state
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [foundNak, setFoundNak] = useState(null);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const lat = selectedCity.lat;
      const lng = selectedCity.lng;
      const tzOffset = 5.5; // IST
      const pData = getDailyPanchang(date, lat, lng, tzOffset);

      const moonPlanet = pData.planets.find(p => p.nameEn === "Moon");
      const moonLon = moonPlanet ? moonPlanet.longitude : 0;
      const moonDegree = (moonLon % (360 / 27));

      const nakData = getNakshatra(moonLon);
      const staticRef = nakshatrasRef[nakData.number - 1];

      setTodayNak({
        ...nakData,
        ...staticRef,
        moonDegree,
        endTime: pData.nakshatra.endTime
      });
      setLoading(false);
    }, 200);
  }, [date, selectedCity]);

  // Finder Handler
  const handleFindNakshatra = (e) => {
    e.preventDefault();
    if (birthDate && birthTime) {
      const bDate = new Date(`${birthDate}T${birthTime}`);
      const lat = selectedCity.lat;
      const lng = selectedCity.lng;
      const tzOffset = 5.5;
      
      const pData = getDailyPanchang(bDate, lat, lng, tzOffset);
      const moonPlanet = pData.planets.find(p => p.nameEn === "Moon");
      const moonLon = moonPlanet ? moonPlanet.longitude : 0;
      const nakData = getNakshatra(moonLon);
      
      setFoundNak({
        ...nakData,
        ...nakshatrasRef[nakData.number - 1]
      });
    }
  };

  const toggleRow = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 font-sans">
      
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-border-color pb-4 gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-serif font-black text-saffron-900 tracking-tight flex items-center gap-2">
            <Star className="w-6 h-6 text-gold animate-pulse" />
            <span>Lunar Mansions (नक्षत्र विवरण)</span>
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Analyze Nakshatra transits, personality traits, and check your birth star.
          </p>
        </div>
        <CitySelector />
      </div>

      <DateNavigator date={date} onChange={setDate} />

      {/* Grid: Today's Nakshatra & Finder Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Today's Nakshatra Card */}
        <div className="lg:col-span-2">
          {loading ? (
            <div className="py-24 text-center text-text-secondary/70 animate-pulse font-semibold">
              Loading current star parameters...
            </div>
          ) : todayNak ? (
            <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-xs text-left space-y-6">
              <div className="flex justify-between items-center border-b border-border-color/30 pb-3">
                <div>
                  <span className="text-[10px] uppercase font-bold text-text-secondary/60">Today's Active Star</span>
                  <h2 className="text-3xl font-serif font-bold text-saffron-900 mt-1">
                    {todayNak.name} ({todayNak.nameHi})
                  </h2>
                </div>
                <div className="p-3 bg-saffron-900/10 text-saffron-900 rounded-full">
                  <Star className="w-6 h-6 fill-saffron-900" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between py-1 border-b border-border-color/10">
                    <span className="text-text-secondary/70 font-semibold">Ruler Deity</span>
                    <span className="font-bold text-text-primary">{todayNak.deity}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border-color/10">
                    <span className="text-text-secondary/70 font-semibold">Zodiac Sign (Rashi)</span>
                    <span className="font-bold text-text-primary">{todayNak.rashi}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border-color/10">
                    <span className="text-text-secondary/70 font-semibold">Gana</span>
                    <span className="font-bold text-text-primary">{todayNak.gana}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border-color/10">
                    <span className="text-text-secondary/70 font-semibold">Nadi</span>
                    <span className="font-bold text-text-primary">{todayNak.nadi}</span>
                  </div>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex justify-between py-1 border-b border-border-color/10">
                    <span className="text-text-secondary/70 font-semibold">Symbol</span>
                    <span className="font-bold text-text-primary">{todayNak.symbol}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border-color/10">
                    <span className="text-text-secondary/70 font-semibold">Active Pada</span>
                    <span className="font-bold text-text-primary">{todayNak.pada}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border-color/10">
                    <span className="text-text-secondary/70 font-semibold">Ends Today</span>
                    <span className="font-bold text-saffron-900">{todayNak.endTime}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border-color/10">
                    <span className="text-text-secondary/70 font-semibold">Moon Degree</span>
                    <span className="font-bold text-text-primary">{todayNak.moonDegree.toFixed(2)}°</span>
                  </div>
                </div>
              </div>

              {/* Personality teaser */}
              <div className="p-4 bg-bg-secondary rounded-xl border border-border-color/30 space-y-2">
                <span className="text-xs font-bold text-saffron-900 block">General Traits of {todayNak.name}:</span>
                <p className="text-xs text-text-secondary leading-relaxed">{todayNak.personality}</p>
              </div>
            </div>
          ) : null}
        </div>

        {/* Birth Nakshatra Finder */}
        <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs text-left space-y-4">
          <div className="border-b border-border-color/30 pb-2 flex items-center space-x-1.5 text-saffron-900">
            <UserCheck className="w-5 h-5" />
            <h3 className="font-serif font-bold text-base">Birth Star Finder</h3>
          </div>
          <form onSubmit={handleFindNakshatra} className="space-y-3 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-text-secondary">Birth Date</label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary focus:outline-none"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-text-secondary">Birth Time</label>
              <input
                type="time"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary focus:outline-none"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 rounded-xl bg-saffron-900 text-gold text-xs font-bold hover:shadow-md transition-shadow"
            >
              Find my Nakshatra
            </button>
          </form>

          {foundNak && (
            <div className="p-3 bg-saffron-900/5 rounded-xl border border-saffron-900/20 text-xs mt-3 text-left space-y-1">
              <span className="font-semibold text-text-secondary block">Your Birth Star:</span>
              <span className="font-bold text-saffron-900 text-sm block">{foundNak.name} ({foundNak.nameHi})</span>
              <span className="text-[10px] text-text-secondary block">Pada: {foundNak.pada} | Deity: {foundNak.deity}</span>
            </div>
          )}
        </div>
      </div>

      {/* ALL 27 NAKSHATRAS REFERENCE TABLE */}
      <h2 className="text-lg font-serif font-black text-text-primary border-b border-border-color/30 pb-2 text-left">
        27 Nakshatras Directory
      </h2>
      <div className="bg-card-bg border border-border-color rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-secondary border-b border-border-color text-[10px] uppercase font-bold tracking-wider text-text-secondary">
                <th className="px-6 py-3 w-12 text-center">#</th>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Deity</th>
                <th className="px-6 py-3">Symbol</th>
                <th className="px-6 py-3">Lucky Color/No</th>
                <th className="px-6 py-3">Zodiac Sign</th>
                <th className="px-6 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-color/30 text-xs">
              {nakshatrasRef.map((nak) => {
                const isExpanded = expandedId === nak.id;
                return (
                  <React.Fragment key={nak.id}>
                    <tr 
                      onClick={() => toggleRow(nak.id)}
                      className="hover:bg-saffron-900/5 transition-colors cursor-pointer"
                    >
                      <td className="px-6 py-3.5 text-center font-bold text-text-primary">{nak.id}</td>
                      <td className="px-6 py-3.5 font-bold text-saffron-900">{nak.name}</td>
                      <td className="px-6 py-3.5 text-text-secondary">{nak.deity}</td>
                      <td className="px-6 py-3.5 text-text-secondary">{nak.symbol}</td>
                      <td className="px-6 py-3.5 text-text-secondary">{nak.lucky}</td>
                      <td className="px-6 py-3.5 text-text-secondary font-medium">{nak.rashi}</td>
                      <td className="px-6 py-3.5 text-center">
                        <button className="text-saffron-900">
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr className="bg-bg-secondary/40">
                        <td colSpan="7" className="px-8 py-4 text-left border-l-4 border-l-saffron-900">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                            <div className="space-y-1">
                              <span className="font-bold text-saffron-900">Personality Traits:</span>
                              <p className="text-text-secondary leading-relaxed">{nak.personality}</p>
                            </div>
                            <div className="space-y-1">
                              <span className="font-bold text-saffron-900">Career & Health:</span>
                              <p className="text-text-secondary"><strong>Career:</strong> {nak.career}</p>
                              <p className="text-text-secondary mt-1"><strong>Health:</strong> {nak.health}</p>
                            </div>
                            <div className="space-y-1">
                              <span className="font-bold text-saffron-900">Compatibility:</span>
                              <p className="text-text-secondary"><strong>Compatible Stars:</strong> {nak.compatible}</p>
                              <p className="text-text-secondary mt-1"><strong>Zodiac House:</strong> {nak.rashi}</p>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
