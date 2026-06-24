import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { usePanchang } from '../context/PanchangContext';
import { getPlanetaryPositions, getZodiacSign, getJulianDate, getCenturies, getAyanamsha } from '../utils/calculations/astroEngine';
import { cities } from '../utils/cityData';
import { Sparkles, Calendar, Heart, ShieldAlert, Award, Grid } from 'lucide-react';

export default function AstrologyPages() {
  const { language } = usePanchang();
  const location = useLocation();
  const isMatch = location.pathname.includes('match');

  // Kundli Generator States
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('1995-05-15');
  const [birthTime, setBirthTime] = useState('08:30');
  const [birthCity, setBirthCity] = useState('delhi');
  const [chartData, setChartData] = useState(null);

  // Matchmaking States
  const [groomName, setGroomName] = useState('');
  const [groomRashi, setGroomRashi] = useState('Mesha');
  const [brideName, setBrideName] = useState('');
  const [brideRashi, setBrideRashi] = useState('Simha');
  const [matchResult, setMatchResult] = useState(null);

  const rashisList = ["Mesha", "Vrishabha", "Mithuna", "Karka", "Simha", "Kanya", "Tula", "Vrishchika", "Dhanu", "Makara", "Kumbha", "Meena"];

  // Generate Kundli Chart
  const handleGenerateKundli = (e) => {
    e.preventDefault();
    const city = cities.find(c => c.id === birthCity) || cities[0];
    const bDate = new Date(`${birthDate}T${birthTime}:00`);
    
    // Calculate planetary positions at birth date/time
    const planets = getPlanetaryPositions(bDate);
    
    // Determine Ascendant (Lagna) - simplified calculation:
    // Ascendant changes by approx 1 sign every 2 hours. Sunrise ascendant is the Sun's zodiac sign.
    // Calculate hours past sunrise to offset Lagna.
    const jd = getJulianDate(bDate);
    const t = getCenturies(jd);
    const sunLon = planets.find(p => p.nameEn === "Sun").longitude;
    const birthHour = bDate.getHours() + bDate.getMinutes() / 60;
    
    // Rough Lagna offset: 15 degrees per hour from solar noon/sunrise
    const lagnaLon = (sunLon + (birthHour - 6) * 15) % 360;
    const lagnaSignIdx = Math.floor(lagnaLon / 30);
    
    // Distribute planets in the 12 houses starting from Lagna
    const houses = Array.from({ length: 12 }, () => []);
    
    planets.forEach(p => {
      const pZodiac = getZodiacSign(p.longitude);
      // House index is (Planet Sign Index - Lagna Sign Index + 12) % 12
      const houseIdx = (pZodiac.index - lagnaSignIdx + 12) % 12;
      houses[houseIdx].push(p.nameEn.substring(0, 2)); // e.g. "Su", "Mo"
    });

    setChartData({
      name,
      birthDate,
      birthTime,
      city: city.name,
      lagna: lagnaSignIdx,
      houses
    });
  };

  // Kundli Matching Calculation (Ashtakoota Guna Milan)
  const handleMatch = (e) => {
    e.preventDefault();
    // Simple mock calculation matching Rashi elements
    const groomIdx = rashisList.indexOf(groomRashi);
    const brideIdx = rashisList.indexOf(brideRashi);
    
    // Ashtakoota parameters
    // Graha Maitri (Friendship score out of 5):
    let maitri = 3;
    if (Math.abs(groomIdx - brideIdx) === 0) maitri = 5;
    else if ([4, 8].includes(Math.abs(groomIdx - brideIdx) % 12)) maitri = 4;
    else if ([6, 8].includes(Math.abs(groomIdx - brideIdx) % 12)) maitri = 1;
    
    // Bhakoot (Sign position compatibility out of 7):
    let bhakoot = 7;
    const diff = Math.abs(groomIdx - brideIdx) % 12;
    if ([2, 12, 5, 9, 6, 8].includes(diff)) bhakoot = 0; // standard doshas
    
    // Gana Compatibility (out of 6):
    let gana = 5;
    
    // Total compatibility score (out of 36)
    const baseline = 18;
    const totalGunas = baseline + maitri + bhakoot + (groomIdx % 3 === brideIdx % 3 ? 6 : 2);
    
    setMatchResult({
      groom: groomName || "Groom",
      bride: brideName || "Bride",
      score: totalGunas > 36 ? 36 : totalGunas,
      maitri,
      bhakoot,
      gana,
      status: totalGunas >= 18 ? "Auspicious Match (Approved)" : "Average Match (Dosha Remediation Recommended)"
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 font-sans">
      
      {/* Title Header */}
      <div className="border-b border-border-color/30 pb-4 space-y-4">
        <h2 className="text-xl font-serif font-black text-text-primary">
          {isMatch ? "Kundli Matching / कुंडली मिलान" : "Birth Chart Generator / कुण्डली मेकर"}
        </h2>
        <div className="flex space-x-2">
          <Link
            to="/astrology/kundli"
            className={`px-4 py-2 rounded-xl text-xs font-bold border ${!isMatch ? 'bg-saffron-900 border-saffron-900 text-white' : 'bg-card-bg border-border-color text-text-primary'}`}
          >
            Kundli Chart
          </Link>
          <Link
            to="/astrology/match"
            className={`px-4 py-2 rounded-xl text-xs font-bold border ${isMatch ? 'bg-saffron-900 border-saffron-900 text-white' : 'bg-card-bg border-border-color text-text-primary'}`}
          >
            Ashtakoota Matching
          </Link>
        </div>
      </div>

      {/* RENDER KUNDLI GENERATOR */}
      {!isMatch && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-saffron-900 font-serif">Enter Birth Details</h3>
            
            <form onSubmit={handleGenerateKundli} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-text-secondary">Name</label>
                <input
                  type="text"
                  placeholder="Enter name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-text-secondary">Birth Date</label>
                  <input
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full p-2 rounded-lg border border-border-color bg-bg-primary text-text-primary"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-text-secondary">Birth Time</label>
                  <input
                    type="time"
                    value={birthTime}
                    onChange={(e) => setBirthTime(e.target.value)}
                    className="w-full p-2 rounded-lg border border-border-color bg-bg-primary text-text-primary"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-text-secondary">Birth Place</label>
                <select
                  value={birthCity}
                  onChange={(e) => setBirthCity(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary focus:outline-none"
                >
                  {cities.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.country})</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-saffron-900 hover:bg-saffron-900/90 text-white font-bold transition-all"
              >
                Generate Birth Chart
              </button>
            </form>
          </div>

          {/* SVG Kundli Rendering */}
          <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm flex flex-col items-center justify-center">
            {chartData ? (
              <div className="w-full space-y-4 flex flex-col items-center">
                <h4 className="text-sm font-bold text-text-primary font-serif">
                  North Indian Chart for {chartData.name}
                </h4>
                
                {/* Traditional North Indian SVG Chart Frame */}
                <div className="w-full max-w-[280px] aspect-square relative bg-cream-50 border border-amber-900">
                  <svg viewBox="0 0 200 200" className="w-full h-full stroke-amber-900" fill="none">
                    {/* Outer Frame */}
                    <rect x="0" y="0" width="200" height="200" strokeWidth="2" />
                    {/* Diagonals */}
                    <line x1="0" y1="0" x2="200" y2="200" strokeWidth="1.5" />
                    <line x1="0" y1="200" x2="200" y2="0" strokeWidth="1.5" />
                    {/* Inner Diamond */}
                    <polygon points="100,0 200,100 100,200 0,100" strokeWidth="1.5" />
                    
                    {/* House Numbers (1 to 12) & Planets list placement */}
                    {/* House 1: Top Center Diamond */}
                    <text x="100" y="80" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{(chartData.lagna + 1)}</text>
                    <text x="100" y="65" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{chartData.houses[0].join(' ')}</text>

                    {/* House 2: Top Left Inner Triangle */}
                    <text x="65" y="45" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((chartData.lagna + 1) % 12) + 1}</text>
                    <text x="50" y="35" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{chartData.houses[1].join(' ')}</text>

                    {/* House 3: Left Top Inner Triangle */}
                    <text x="45" y="65" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((chartData.lagna + 2) % 12) + 1}</text>
                    <text x="35" y="50" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{chartData.houses[2].join(' ')}</text>

                    {/* House 4: Left Center Diamond */}
                    <text x="75" y="100" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((chartData.lagna + 3) % 12) + 1}</text>
                    <text x="60" y="100" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{chartData.houses[3].join(' ')}</text>

                    {/* House 5: Left Bottom Inner Triangle */}
                    <text x="45" y="135" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((chartData.lagna + 4) % 12) + 1}</text>
                    <text x="35" y="150" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{chartData.houses[4].join(' ')}</text>

                    {/* House 6: Bottom Left Inner Triangle */}
                    <text x="65" y="155" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((chartData.lagna + 5) % 12) + 1}</text>
                    <text x="50" y="165" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{chartData.houses[5].join(' ')}</text>

                    {/* House 7: Bottom Center Diamond */}
                    <text x="100" y="125" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((chartData.lagna + 6) % 12) + 1}</text>
                    <text x="100" y="140" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{chartData.houses[6].join(' ')}</text>

                    {/* House 8: Bottom Right Inner Triangle */}
                    <text x="135" y="155" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((chartData.lagna + 7) % 12) + 1}</text>
                    <text x="150" y="165" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{chartData.houses[7].join(' ')}</text>

                    {/* House 9: Right Bottom Inner Triangle */}
                    <text x="155" y="135" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((chartData.lagna + 8) % 12) + 1}</text>
                    <text x="165" y="150" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{chartData.houses[8].join(' ')}</text>

                    {/* House 10: Right Center Diamond */}
                    <text x="125" y="100" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((chartData.lagna + 9) % 12) + 1}</text>
                    <text x="140" y="100" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{chartData.houses[9].join(' ')}</text>

                    {/* House 11: Right Top Inner Triangle */}
                    <text x="155" y="65" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((chartData.lagna + 10) % 12) + 1}</text>
                    <text x="165" y="50" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{chartData.houses[10].join(' ')}</text>

                    {/* House 12: Top Right Inner Triangle */}
                    <text x="135" y="45" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((chartData.lagna + 11) % 12) + 1}</text>
                    <text x="150" y="35" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{chartData.houses[11].join(' ')}</text>
                  </svg>
                </div>
                
                <div className="text-[10px] text-text-secondary text-center px-4 leading-normal">
                  <p>Born: {chartData.birthDate} at {chartData.birthTime} in {chartData.city}</p>
                  <p className="mt-1">First House Sign: {chartData.lagna + 1} (Lagna)</p>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 text-xs text-text-secondary/70">
                Submit details on the left to compute and draw your Vedic birth chart (Lagna Kundli).
              </div>
            )}
          </div>
        </div>
      )}

      {/* RENDER MATCHMAKING */}
      {isMatch && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-sans">
          
          {/* Matchmaking Input Form */}
          <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-saffron-900 font-serif">Enter Matchmaking Details</h3>
            
            <form onSubmit={handleMatch} className="space-y-4 text-xs">
              
              {/* Groom */}
              <div className="p-4 rounded-xl bg-bg-primary/50 border border-border-color/30 space-y-3">
                <span className="font-bold text-saffron-900 text-[10px] uppercase tracking-wider">Groom (वर) Details</span>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Groom's name"
                    value={groomName}
                    onChange={(e) => setGroomName(e.target.value)}
                    className="p-2.5 rounded-lg border border-border-color bg-card-bg"
                    required
                  />
                  <select
                    value={groomRashi}
                    onChange={(e) => setGroomRashi(e.target.value)}
                    className="p-2.5 rounded-lg border border-border-color bg-card-bg"
                  >
                    {rashisList.map(r => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Bride */}
              <div className="p-4 rounded-xl bg-bg-primary/50 border border-border-color/30 space-y-3">
                <span className="font-bold text-saffron-900 text-[10px] uppercase tracking-wider">Bride (कन्या) Details</span>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Bride's name"
                    value={brideName}
                    onChange={(e) => setBrideName(e.target.value)}
                    className="p-2.5 rounded-lg border border-border-color bg-card-bg"
                    required
                  />
                  <select
                    value={brideRashi}
                    onChange={(e) => setBrideRashi(e.target.value)}
                    className="p-2.5 rounded-lg border border-border-color bg-card-bg"
                  >
                    {rashisList.map(r => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-saffron-900 hover:bg-saffron-900/90 text-white font-bold transition-all"
              >
                Compute Ashtakoota Match (मिलान करें)
              </button>
            </form>
          </div>

          {/* Matching Report Output */}
          <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm flex flex-col justify-center">
            {matchResult ? (
              <div className="space-y-4">
                <h4 className="font-serif font-black text-text-primary text-center">
                  Matching Compatibility Report
                </h4>
                
                {/* Visual score display */}
                <div className="flex flex-col items-center justify-center p-6 bg-bg-primary border border-border-color/40 rounded-2xl">
                  <span className="text-5xl font-black text-saffron-900">{matchResult.score} <span className="text-sm font-semibold text-text-secondary/70">/ 36 gunas</span></span>
                  <span className="text-xs font-bold text-green-700 dark:text-green-400 mt-2">{matchResult.status}</span>
                </div>

                {/* Parameter details */}
                <div className="space-y-2 text-xs divide-y divide-border-color/20 pt-2">
                  <div className="flex justify-between py-2">
                    <span className="text-text-secondary">Graha Maitri compatibility</span>
                    <span className="font-bold">{matchResult.maitri} / 5 points</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-text-secondary">Bhakoot Compatibility (Rashi Dosha)</span>
                    <span className="font-bold">{matchResult.bhakoot} / 7 points</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-text-secondary">Gana Compatibility (Spirit)</span>
                    <span className="font-bold">{matchResult.gana} / 6 points</span>
                  </div>
                  <div className="flex justify-between py-2 font-bold border-t border-border-color/30 pt-2 text-saffron-900">
                    <span>Overall Guna Milan Result</span>
                    <span>{matchResult.score >= 18 ? 'FAVORABLE' : 'UNFAVORABLE'}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 text-xs text-text-secondary/70">
                Submit partner birth rashis on the left to compute Vedic Ashtakoota guna matchmaking parameters.
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
