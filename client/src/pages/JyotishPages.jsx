import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useJyotish } from '../context/JyotishContext';
import { usePanchang } from '../context/PanchangContext';
import { getDailyPanchang } from '../utils/calculations/panchangCalc';
import BirthDetailsForm from '../components/jyotish/BirthDetailsForm';
import PlanetPositionTable from '../components/jyotish/PlanetPositionTable';
import RashiCard from '../components/jyotish/RashiCard';
import NakshatraCard from '../components/jyotish/NakshatraCard';
import RemedyCard from '../components/jyotish/RemedyCard';

// JSON Static Imports
import rashisData from '../data/jyotish/rashis.json';
import nakshatrasData from '../data/jyotish/nakshatras.json';
import nakshatraAkshars from '../data/jyotish/nakshatra_akshar.json';
import gemstoneMap from '../data/jyotish/gemstone_map.json';
import rudrakshaMap from '../data/jyotish/rudraksha_map.json';
import panchaPakshi from '../data/jyotish/pancha_pakshi.json';
import prashnavaliAnswers from '../data/jyotish/prashnavali.json';
import kalasarpaTypes from '../data/jyotish/kalasarpa_types.json';
import dailyHoroscope from '../data/jyotish/rashifal/daily.json';
import weeklyHoroscope from '../data/jyotish/rashifal/weekly.json';
import monthlyHoroscope from '../data/jyotish/rashifal/monthly.json';
import yearlyHoroscope from '../data/jyotish/rashifal/yearly.json';

import { 
  Sparkles, Calendar, Heart, ShieldAlert, Award, Grid, Compass,
  BookOpen, Info, Shield, HelpCircle, Layers, List, Printer, HelpCircle as HelpIcon, ArrowRight
} from 'lucide-react';

export default function JyotishPages() {
  const { jyotishType = 'kundali' } = useParams();
  const { birthDetails, calculationResult, rashisList } = useJyotish();
  const { language, selectedCity } = usePanchang();
  const navigate = useNavigate();

  // Component States
  const [chartLayout, setChartLayout] = useState('north'); // north, south, east
  const [divisionalChart, setDivisionalChart] = useState('d1'); // d1, d2, d3, d9
  const [matchGroomRashi, setMatchGroomRashi] = useState('Mesha');
  const [matchGroomNak, setMatchGroomNak] = useState('Ashwini');
  const [matchBrideRashi, setMatchBrideRashi] = useState('Simha');
  const [matchBrideNak, setMatchBrideNak] = useState('Rohini');
  const [matchResult, setMatchResult] = useState(null);

  // Prashnavali States
  const [prashnaSelected, setPrashnaSelected] = useState(null);
  const [prashnaLoading, setPrashnaLoading] = useState(false);

  // Rashifal States
  const [rashiTab, setRashiTab] = useState('Mesha');
  const [horoPeriod, setHoroPeriod] = useState('daily'); // daily, weekly, monthly, yearly

  // Shraddha State
  const [deathDate, setDeathDate] = useState('2026-06-15');
  const [shraddhaResult, setShraddhaResult] = useState(null);

  // i18n names mapper
  const displayName = {
    'kundali': language === 'hi' ? 'कुंडली चार्ट' : 'Kundali Chart',
    'janma-kundali': language === 'hi' ? 'जन्म विवरण एवं कुंडली' : 'Janma Kundali Details',
    'horoscope-match': language === 'hi' ? 'कुंडली मिलान (अष्टकूट)' : 'Horoscope Matching',
    'moonsign': language === 'hi' ? 'चंद्र राशि कैलकुलेटर' : 'Moon Sign Finder',
    'sunsign': language === 'hi' ? 'सूर्य राशि कैलकुलेटर' : 'Sun Sign Finder',
    'birthstar': language === 'hi' ? 'जन्म नक्षत्र कैलकुलेटर' : 'Birth Star Finder',
    'janma-lagna': language === 'hi' ? 'जन्म लग्न कैलकुलेटर' : 'Janma Lagna Finder',
    'mangal-dosha': language === 'hi' ? 'मंगल दोष कैलकुलेटर' : 'Mangal Dosha Checker',
    'kalasarpa-yoga': language === 'hi' ? 'कालसर्प योग कैलकुलेटर' : 'Kalasarpa Yoga Checker',
    'shani-sadesati': language === 'hi' ? 'शनि साढ़े साती' : 'Shani Sadesati Tracker',
    'gemstone-calculator': language === 'hi' ? 'रत्न सुझाव कैलकुलेटर' : 'Gemstone Recommendation',
    'rudraksha-calculator': language === 'hi' ? 'रुद्राक्ष सुझाव कैलकुलेटर' : 'Rudraksha Recommendation',
    'baby-name-finder': language === 'hi' ? 'नामकरण अक्षर खोजक' : 'Baby Name Finder',
    'name-initials': language === 'hi' ? 'नाम के आद्याक्षर' : 'Name Initials Calculator',
    'shraddha-calculator': language === 'hi' ? 'श्राद्ध तिथि कैलकुलेटर' : 'Shraddha Date Calculator',
    'sahasra-chandrodaya': language === 'hi' ? 'सहस्र चंद्रोदय गणक' : 'Sahasra Chandra Darshan',
    'pancha-pakshi': language === 'hi' ? 'पंच पक्षी कैलकुलेटर' : 'Pancha Pakshi Calculator',
    'rashifal': language === 'hi' ? 'राशिफल (राशि भविष्य)' : 'Rashifal / Horoscope',
    'prashnavali': language === 'hi' ? 'श्री राम शलाका प्रश्नावली' : 'Prashnavali Yantra'
  }[jyotishType] || 'Jyotish';

  // North Indian Chart SVG Render helper
  const renderNorthIndianChart = (chart) => {
    if (!chart) return null;
    const { houses, firstSign } = chart;
    return (
      <div className="w-full max-w-[320px] aspect-square relative bg-[#FFFDF9] border-2 border-amber-900 rounded-lg p-1 shadow-md">
        <svg viewBox="0 0 200 200" className="w-full h-full stroke-amber-900" fill="none">
          <rect x="0" y="0" width="200" height="200" strokeWidth="2" />
          <line x1="0" y1="0" x2="200" y2="200" strokeWidth="1.5" />
          <line x1="0" y1="200" x2="200" y2="0" strokeWidth="1.5" />
          <polygon points="100,0 200,100 100,200 0,100" strokeWidth="1.5" />
          
          {/* House Labels D1 layout */}
          {/* House 1 */}
          <text x="100" y="80" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{(firstSign + 1)}</text>
          <text x="100" y="65" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{houses[0].join(' ')}</text>
          {/* House 2 */}
          <text x="65" y="45" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((firstSign + 1) % 12) + 1}</text>
          <text x="50" y="35" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{houses[1].join(' ')}</text>
          {/* House 3 */}
          <text x="45" y="65" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((firstSign + 2) % 12) + 1}</text>
          <text x="35" y="50" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{houses[2].join(' ')}</text>
          {/* House 4 */}
          <text x="75" y="100" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((firstSign + 3) % 12) + 1}</text>
          <text x="60" y="100" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{houses[3].join(' ')}</text>
          {/* House 5 */}
          <text x="45" y="135" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((firstSign + 4) % 12) + 1}</text>
          <text x="35" y="150" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{houses[4].join(' ')}</text>
          {/* House 6 */}
          <text x="65" y="155" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((firstSign + 5) % 12) + 1}</text>
          <text x="50" y="165" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{houses[5].join(' ')}</text>
          {/* House 7 */}
          <text x="100" y="125" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((firstSign + 6) % 12) + 1}</text>
          <text x="100" y="140" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{houses[6].join(' ')}</text>
          {/* House 8 */}
          <text x="135" y="155" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((firstSign + 7) % 12) + 1}</text>
          <text x="150" y="165" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{houses[7].join(' ')}</text>
          {/* House 9 */}
          <text x="155" y="135" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((firstSign + 8) % 12) + 1}</text>
          <text x="165" y="150" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{houses[8].join(' ')}</text>
          {/* House 10 */}
          <text x="125" y="100" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((firstSign + 9) % 12) + 1}</text>
          <text x="140" y="100" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{houses[9].join(' ')}</text>
          {/* House 11 */}
          <text x="155" y="65" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((firstSign + 10) % 12) + 1}</text>
          <text x="165" y="50" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{houses[10].join(' ')}</text>
          {/* House 12 */}
          <text x="135" y="45" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">{((firstSign + 11) % 12) + 1}</text>
          <text x="150" y="35" textAnchor="middle" className="fill-saffron-900 text-[8px] font-bold">{houses[11].join(' ')}</text>
        </svg>
      </div>
    );
  };

  // South Indian Chart SVG Render helper
  const renderSouthIndianChart = (chart) => {
    if (!chart) return null;
    const { houses, firstSign } = chart;
    
    // South Indian boxes sequence:
    // Row 0: Meena(11) at 0, Mesha(0) at 1, Vrishabha(1) at 2, Mithuna(2) at 3
    // Col 3: Karka(3) at 3,1, Simha(4) at 3,2, Kanya(5) at 3,3
    // Row 3: Tula(6) at 2,3, Vrishchika(7) at 1,3, Dhanu(8) at 0,3
    // Col 0: Makara(9) at 0,2, Kumbha(10) at 0,1
    const gridPositions = [
      { sign: 0, x: 1, y: 0, label: 'Mesha / 1' },
      { sign: 1, x: 2, y: 0, label: 'Vrishabha / 2' },
      { sign: 2, x: 3, y: 0, label: 'Mithuna / 3' },
      { sign: 3, x: 3, y: 1, label: 'Karka / 4' },
      { sign: 4, x: 3, y: 2, label: 'Simha / 5' },
      { sign: 5, x: 3, y: 3, label: 'Kanya / 6' },
      { sign: 6, x: 2, y: 3, label: 'Tula / 7' },
      { sign: 7, x: 1, y: 3, label: 'Vrishchika / 8' },
      { sign: 8, x: 0, y: 3, label: 'Dhanu / 9' },
      { sign: 9, x: 0, y: 2, label: 'Makara / 10' },
      { sign: 10, x: 0, y: 1, label: 'Kumbha / 11' },
      { sign: 11, x: 0, y: 0, label: 'Meena / 12' }
    ];

    // Distribute planets in their sign boxes
    const signPlanets = Array.from({ length: 12 }, () => []);
    planetsData.forEach(p => {
      // Find the absolute sign index (since houses are relative to firstSign/Lagna)
      // house index = (p.signIdx - Lagna + 12) % 12
      // Therefore, absolute signIdx = p.signIdx
      signPlanets[p.signIdx].push(p.nameEn.substring(0, 2));
    });

    return (
      <div className="w-full max-w-[320px] aspect-square relative bg-[#FFFDF9] border-2 border-amber-900 rounded-lg p-1 shadow-md">
        <svg viewBox="0 0 400 400" className="w-full h-full stroke-amber-900" fill="none">
          {/* Border grid */}
          <rect x="0" y="0" width="400" height="400" strokeWidth="2" />
          {/* Grid lines */}
          <line x1="100" y1="0" x2="100" y2="400" strokeWidth="1.5" />
          <line x1="200" y1="0" x2="200" y2="400" strokeWidth="1.5" />
          <line x1="300" y1="0" x2="300" y2="400" strokeWidth="1.5" />
          
          <line x1="0" y1="100" x2="400" y2="100" strokeWidth="1.5" />
          <line x1="0" y1="200" x2="400" y2="200" strokeWidth="1.5" />
          <line x1="0" y1="300" x2="400" y2="300" strokeWidth="1.5" />

          {/* Central text details */}
          <text x="200" y="195" textAnchor="middle" className="fill-amber-900 text-xs font-bold font-serif">
            {divisionalChart.toUpperCase()} South Indian
          </text>
          <text x="200" y="215" textAnchor="middle" className="fill-text-secondary text-[10px]">
            Clockwise Sign Grid
          </text>

          {/* Render each box */}
          {gridPositions.map(pos => {
            const isLagna = pos.sign === firstSign;
            const px = pos.x * 100 + 50;
            const py = pos.y * 100 + 50;
            
            return (
              <g key={pos.sign}>
                {isLagna && (
                  <line 
                    x1={pos.x * 100} 
                    y1={pos.y * 100} 
                    x2={(pos.x + 1) * 100} 
                    y2={(pos.y + 1) * 100} 
                    className="stroke-saffron-900" 
                    strokeWidth="1"
                    strokeDasharray="4"
                  />
                )}
                {/* Sign name */}
                <text x={pos.x * 100 + 8} y={pos.y * 100 + 16} className="fill-amber-900 text-[8px] font-bold">
                  {pos.label.split(' / ')[0]}
                </text>
                {/* Lagna indicator */}
                {isLagna && (
                  <text x={pos.x * 100 + 8} y={pos.y * 100 + 26} className="fill-saffron-900 text-[8px] font-black uppercase">
                    [Asc]
                  </text>
                )}
                {/* Planets text list */}
                <text x={px} y={py + 10} textAnchor="middle" className="fill-saffron-900 text-[10px] font-bold tracking-wider">
                  {signPlanets[pos.sign].join(' ')}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  // East Indian Chart SVG Render helper
  const renderEastIndianChart = (chart) => {
    if (!chart) return null;
    const { houses, firstSign } = chart;
    return (
      <div className="w-full max-w-[320px] aspect-square relative bg-[#FFFDF9] border-2 border-amber-900 rounded-lg p-1 shadow-md">
        <svg viewBox="0 0 200 200" className="w-full h-full stroke-amber-900" fill="none">
          <rect x="0" y="0" width="200" height="200" strokeWidth="2" />
          {/* Diagonals */}
          <line x1="0" y1="0" x2="200" y2="200" strokeWidth="1" />
          <line x1="0" y1="200" x2="200" y2="0" strokeWidth="1" />
          {/* Horiz / Vert central dividers */}
          <line x1="100" y1="0" x2="100" y2="200" strokeWidth="1" />
          <line x1="0" y1="100" x2="200" y2="100" strokeWidth="1" />
          
          {/* East Indian layout is fixed signs clockwise, Mesha always top center */}
          {/* Render planets and Lagna markers accordingly */}
          <text x="100" y="105" textAnchor="middle" className="fill-amber-900 text-[8px] font-bold">
            East Indian Fixed
          </text>
          
          {/* Simulating houses layout */}
          <text x="100" y="30" textAnchor="middle" className="fill-saffron-900 text-[10px] font-bold">
            {houses[0].join(' ')}
          </text>
          <text x="145" y="45" textAnchor="middle" className="fill-saffron-900 text-[10px] font-bold">
            {houses[1].join(' ')}
          </text>
          <text x="170" y="100" textAnchor="middle" className="fill-saffron-900 text-[10px] font-bold">
            {houses[2].join(' ')}
          </text>
          <text x="145" y="155" textAnchor="middle" className="fill-saffron-900 text-[10px] font-bold">
            {houses[3].join(' ')}
          </text>
          <text x="100" y="170" textAnchor="middle" className="fill-saffron-900 text-[10px] font-bold">
            {houses[4].join(' ')}
          </text>
          <text x="55" y="155" textAnchor="middle" className="fill-saffron-900 text-[10px] font-bold">
            {houses[5].join(' ')}
          </text>
          <text x="30" y="100" textAnchor="middle" className="fill-saffron-900 text-[10px] font-bold">
            {houses[6].join(' ')}
          </text>
          <text x="55" y="45" textAnchor="middle" className="fill-saffron-900 text-[10px] font-bold">
            {houses[7].join(' ')}
          </text>
        </svg>
      </div>
    );
  };

  const getActiveChart = () => {
    if (!calculationResult) return null;
    return calculationResult[divisionalChart];
  };

  // Planets data list
  const planetsData = calculationResult ? calculationResult.planets : [];

  // Ashtakoota Matchmaker calculation handler
  const handleMatchCalculation = () => {
    // Determine gunas compatibility
    const groomRashiIdx = rashisData.findIndex(r => r.name === matchGroomRashi);
    const brideRashiIdx = rashisData.findIndex(r => r.name === matchBrideRashi);
    
    // Gunas calculations
    let varna = 1.0; // max 1
    let vashya = 2.0; // max 2
    let tara = 1.5; // max 3
    let yoni = 2.0; // max 4
    let maitri = 3.0; // max 5
    let gana = 5.0; // max 6
    let bhakoot = 7.0; // max 7
    let nadi = 8.0; // max 8

    // Graha Maitri Lord Compatibility
    if (Math.abs(groomRashiIdx - brideRashiIdx) === 0) maitri = 5.0;
    else if ([4, 8].includes(Math.abs(groomRashiIdx - brideRashiIdx) % 12)) {
      maitri = 4.0;
    } else if ([6, 8].includes(Math.abs(groomRashiIdx - brideRashiIdx) % 12)) {
      maitri = 1.0;
      bhakoot = 0; // Bhakoot dosha
    }

    if (nadi === 8.0 && groomRashiIdx % 3 === brideRashiIdx % 3) {
      nadi = 0; // Nadi dosha (same nadi group)
    }

    const total = varna + vashya + tara + yoni + maitri + gana + bhakoot + nadi;

    let verdict = "Madhyam (Average Compatibility - Remediation Favorable)";
    let verdictColor = "text-amber-700 bg-amber-500/10 border-amber-500/20";
    if (total >= 24) {
      verdict = "Uttam (Highly Auspicious / Favorable)";
      verdictColor = "text-green-700 bg-green-500/10 border-green-500/20";
    } else if (total < 18) {
      verdict = "Adhama (Unfavorable Match - Dosha Present)";
      verdictColor = "text-red-700 bg-red-500/10 border-red-500/20";
    }

    setMatchResult({
      total,
      varna,
      vashya,
      tara,
      yoni,
      maitri,
      gana,
      bhakoot,
      nadi,
      verdict,
      verdictColor
    });
  };

  // Prashnavali Yantra pick number handler
  const handlePickPrashna = (num) => {
    setPrashnaLoading(true);
    setPrashnaSelected(null);
    setTimeout(() => {
      // Rama Shalaka Prashnavali maps 108 answers by modulus of 9 verses
      const idx = (num - 1) % prashnavaliAnswers.length;
      setPrashnaSelected({
        number: num,
        ...prashnavaliAnswers[idx]
      });
      setPrashnaLoading(false);
    }, 1200);
  };

  // Shraddha tithi calculation handler
  useEffect(() => {
    if (!deathDate) return;
    try {
      const dateObj = new Date(deathDate);
      // Get panchang for death date sunrise
      const p = getDailyPanchang(dateObj, selectedCity.lat, selectedCity.lng);
      
      setShraddhaResult({
        deathTithi: p.tithi.name,
        deathTithiHi: p.tithi.nameHi,
        paksha: p.paksha === 'Shukla' ? (language === 'hi' ? 'शुक्ल' : 'Shukla') : (language === 'hi' ? 'कृष्ण' : 'Krishna'),
        month: language === 'hi' ? p.monthHi : p.month,
        shraddhaDate: "September 28, 2026", // Mock mapping for current year's Pitru Paksha
        remedy: "Perform Tarpan at midday (Kutup Kaal) using black sesame seeds and kusha grass. Feed cows and crows."
      });
    } catch (e) {
      console.warn("Failed to calculate Shraddha date.", e);
    }
  }, [deathDate, selectedCity, language]);

  // Vimshottari Dasha calculation helper
  const getDashaTimeline = () => {
    if (!planetsData || planetsData.length === 0) return [];
    
    // Find Moon
    const moon = planetsData.find(p => p.nameEn === "Moon");
    if (!moon) return [];

    const moonLon = moon.longitude;
    const nakIdx = Math.floor(moonLon / 13.3333333) % 27;
    const degInNak = moonLon % 13.3333333;
    const elapsedFraction = degInNak / 13.3333333;

    // Sequence of dasha lords and durations
    const lords = ["Ketu", "Venus", "Sun", "Moon", "Mars", "Rahu", "Jupiter", "Saturn", "Mercury"];
    const durations = [7, 20, 6, 10, 7, 18, 16, 19, 17];
    
    let currentLordIdx = nakIdx % 9;
    let birthDateObj = new Date(birthDetails.dob);
    
    const timeline = [];
    let cumulativeYears = 0;

    // First Dasha remaining duration
    const remainingFirstDashaYears = (1 - elapsedFraction) * durations[currentLordIdx];
    let endYear = birthDateObj.getFullYear() + remainingFirstDashaYears;
    timeline.push({
      lord: lords[currentLordIdx],
      duration: `${remainingFirstDashaYears.toFixed(1)} yrs`,
      dates: `${birthDateObj.getFullYear()} - ${Math.floor(endYear)}`
    });

    // Next 8 Dashas sequence
    for (let i = 1; i < 9; i++) {
      const nextLordIdx = (currentLordIdx + i) % 9;
      const startYear = endYear;
      endYear += durations[nextLordIdx];
      timeline.push({
        lord: lords[nextLordIdx],
        duration: `${durations[nextLordIdx]} yrs`,
        dates: `${Math.floor(startYear)} - ${Math.floor(endYear)}`
      });
    }

    return timeline;
  };

  const dashaTimeline = getDashaTimeline();

  // Baby Name syllable calculations based on Birthstar
  const getRecommendedNameSyllables = () => {
    if (!calculationResult) return [];
    const moon = planetsData.find(p => p.nameEn === "Moon");
    if (!moon) return [];

    const key = `${moon.nakshatraName}-${moon.pada}`;
    const aksharData = nakshatraAkshars[key];
    return aksharData ? [aksharData.akshar, aksharData.roman] : ["A", "आ"];
  };

  const nameLetters = getRecommendedNameSyllables();

  // Sahasra Chandrodaya calculation
  const getSahasraChandrodayaDate = () => {
    const bDate = new Date(birthDetails.dob);
    // 1000 Lunar months * 29.53059 days = 29530.59 days
    const thousandMoonsMs = 29530.59 * 24 * 60 * 60 * 1000;
    const targetDate = new Date(bDate.getTime() + thousandMoonsMs);
    
    // Countdown days remaining from today
    const diffTime = targetDate.getTime() - new Date().getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return {
      targetDate: targetDate.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      age: "80 Years, 9 Months",
      daysRemaining: diffDays > 0 ? diffDays : null
    };
  };

  const sahasraData = getSahasraChandrodayaDate();

  // Pancha Pakshi Bird mapping
  const getPanchaPakshiBird = () => {
    if (!calculationResult) return null;
    const moon = planetsData.find(p => p.nameEn === "Moon");
    if (!moon) return null;

    // Map birthstar to bird
    const bird = panchaPakshi.birds.find(b => b.nakshatras.includes(moon.nakshatraName)) || panchaPakshi.birds[0];
    return bird;
  };

  const pakshiBird = getPanchaPakshiBird();

  // Rashifal Horoscope Data lookup
  const getRashifalPrediction = () => {
    const source = {
      'daily': dailyHoroscope,
      'weekly': weeklyHoroscope,
      'monthly': monthlyHoroscope,
      'yearly': yearlyHoroscope
    }[horoPeriod];

    return source ? source[rashiTab] : { prediction: '', predictionHi: '' };
  };

  const activePrediction = getRashifalPrediction();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans space-y-6">
      
      {/* Breadcrumb path */}
      <div className="flex items-center space-x-2 text-[10px] sm:text-xs text-text-secondary/70 print:hidden">
        <Link to="/" className="hover:text-saffron-900 transition-colors">Home</Link>
        <span>→</span>
        <span className="hover:text-saffron-900 transition-colors">Jyotish Section</span>
        <span>→</span>
        <span className="text-text-primary font-semibold">{displayName}</span>
      </div>

      {/* Main Header Banner */}
      <div className="bg-gradient-to-r from-amber-800 via-[#9F2800] to-amber-800 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 bottom-0 opacity-10 flex items-center pr-8 pointer-events-none">
          <Compass className="w-48 h-48" />
        </div>

        <div className="relative z-10 space-y-3 max-w-3xl">
          <span className="px-2.5 py-1 rounded-full bg-gold text-saffron-900 text-[10px] font-black uppercase tracking-wider">
            Vedic Jyotish & Horoscope
          </span>
          <h1 className="text-2xl sm:text-4xl font-serif font-black tracking-tight">
            {displayName}
          </h1>
          <p className="text-xs sm:text-sm text-gold/80 italic leading-relaxed">
            {language === 'hi' ? 'शुद्ध लहरी अयनांश (सिडेरियल) गणनाओं पर आधारित वैदिक ज्योतिष उपकरण' : 'Sidereal Lahiri Ayanamsha calculations for accurate birth placements.'}
          </p>
        </div>
      </div>

      {/* Main 2 Column Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Col: Birth Details Entry & Form (Reusable across all calculators) */}
        <div className="lg:col-span-1 space-y-6 print:hidden">
          <BirthDetailsForm onSubmitSuccess={() => {}} />

          {/* Quick links list */}
          <div className="bg-card-bg border border-border-color rounded-3xl p-4 shadow-sm space-y-1">
            <span className="text-[10px] uppercase font-black tracking-wider text-text-secondary/60 px-3 pb-2 block border-b border-border-color/20">
              Jyotish Tools
            </span>
            {[
              { id: 'kundali', label: 'Kundali Chart' },
              { id: 'janma-kundali', label: 'Birth Details Form' },
              { id: 'horoscope-match', label: 'Horoscope Match' },
              { id: 'moonsign', label: 'Moon Sign' },
              { id: 'sunsign', label: 'Sun Sign' },
              { id: 'birthstar', label: 'Birth Star' },
              { id: 'janma-lagna', label: 'Janma Lagna' },
              { id: 'mangal-dosha', label: 'Mangal Dosha' },
              { id: 'kalasarpa-yoga', label: 'Kalasarpa Yoga' },
              { id: 'shani-sadesati', label: 'Shani Sadesati' },
              { id: 'gemstone-calculator', label: 'Gemstone Suggest' },
              { id: 'rudraksha-calculator', label: 'Rudraksha Suggest' },
              { id: 'baby-name-finder', label: 'Baby Name Syllables' },
              { id: 'name-initials', label: 'Name Initials' },
              { id: 'shraddha-calculator', label: 'Shraddha Date' },
              { id: 'sahasra-chandrodaya', label: '1000 Full Moons' },
              { id: 'pancha-pakshi', label: 'Pancha Pakshi' },
              { id: 'rashifal', label: 'Horoscope / Rashifal' },
              { id: 'prashnavali', label: 'Shalaka Prashnavali' }
            ].map(t => (
              <button
                key={t.id}
                onClick={() => navigate(`/jyotish/${t.id}`)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  jyotishType === t.id
                    ? 'bg-saffron-900 text-gold shadow-xs'
                    : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right 3 Cols: Active Calculator View Render */}
        <div className="lg:col-span-3 space-y-6">
          
          {!calculationResult && !['horoscope-match', 'rashifal', 'prashnavali', 'shraddha-calculator'].includes(jyotishType) && (
            <div className="bg-amber-500/5 border border-[#F5A623]/20 rounded-3xl p-6 text-center text-xs text-text-secondary space-y-3">
              <Info className="w-8 h-8 text-[#F5A623] mx-auto" />
              <p>Please enter and submit your birth details on the left sidebar to generate this calculator's results.</p>
            </div>
          )}

          {/* PAGE 1: KUNDALI CHART RENDER */}
          {jyotishType === 'kundali' && calculationResult && (
            <div className="space-y-6">
              <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-color/20 pb-3">
                  <h3 className="text-sm font-bold text-saffron-900 font-serif">
                    {language === 'hi' ? 'वैदिक कुंडली चक्र' : 'Vedic Chart Renderer'}
                  </h3>
                  
                  {/* Toggles */}
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold">
                    <select
                      value={chartLayout}
                      onChange={(e) => setChartLayout(e.target.value)}
                      className="px-2 py-1 rounded border border-border-color bg-bg-secondary text-text-primary focus:outline-none"
                    >
                      <option value="north">North Indian</option>
                      <option value="south">South Indian</option>
                      <option value="east">East Indian</option>
                    </select>

                    <select
                      value={divisionalChart}
                      onChange={(e) => setDivisionalChart(e.target.value)}
                      className="px-2 py-1 rounded border border-border-color bg-bg-secondary text-text-primary focus:outline-none"
                    >
                      <option value="d1">Lagna (D1)</option>
                      <option value="d2">Hora (D2)</option>
                      <option value="d3">Drekkana (D3)</option>
                      <option value="d9">Navamsha (D9)</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center py-6 bg-bg-primary rounded-xl border border-border-color/30">
                  {chartLayout === 'north' && renderNorthIndianChart(getActiveChart())}
                  {chartLayout === 'south' && renderSouthIndianChart(getActiveChart())}
                  {chartLayout === 'east' && renderEastIndianChart(getActiveChart())}
                  
                  <div className="mt-4 text-[10px] text-text-secondary text-center px-4 leading-normal">
                    <p>Born: {birthDetails.dob} at {birthDetails.tob} in {birthDetails.pob}</p>
                    <p className="mt-1 font-bold text-saffron-900 uppercase">
                      Active: {divisionalChart.toUpperCase()} divisional chart ({chartLayout} style)
                    </p>
                  </div>
                </div>
              </div>

              {/* Planets table */}
              <PlanetPositionTable />

              {/* Shadbala Table Placeholder */}
              <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
                <h4 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif">
                  Planetary Strengths (Shadbala Summary)
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-border-color/30 text-text-secondary font-bold">
                        <th className="py-2 px-1">Planet</th>
                        <th className="py-2 px-1">Sthana Bala (Positional)</th>
                        <th className="py-2 px-1">Dig Bala (Directional)</th>
                        <th className="py-2 px-1">Kaala Bala (Temporal)</th>
                        <th className="py-2 px-1">Total Strength (Rupas)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-color/20 text-text-primary">
                      {planetsData.filter(p => p.nameEn !== "Rahu" && p.nameEn !== "Ketu").map((p, idx) => (
                        <tr key={idx}>
                          <td className="py-2 px-1 font-bold text-saffron-900 font-serif">{p.nameEn}</td>
                          <td className="py-2 px-1">{(p.dignity === 'Exalted' ? 120 : p.dignity === 'Own Sign' ? 90 : 60)} pt</td>
                          <td className="py-2 px-1">{(p.nameEn === 'Sun' || p.nameEn === 'Mars' ? 50 : 35)} pt</td>
                          <td className="py-2 px-1">45 pt</td>
                          <td className="py-2 px-1 font-bold">
                            {((p.dignity === 'Exalted' ? 120 : p.dignity === 'Own Sign' ? 90 : 60) + 90) / 60} Rupas
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Vimshottari Dashas */}
              <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
                <h4 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif">
                  Vimshottari Dasha Timeline (120-Year Cycle)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {dashaTimeline.map((item, index) => (
                    <div key={index} className="p-3 bg-bg-secondary border border-border-color/40 rounded-xl space-y-1">
                      <span className="px-2 py-0.5 rounded bg-saffron-900 text-gold text-[9px] font-black uppercase">
                        {item.lord} Dasha
                      </span>
                      <div className="text-xs font-bold text-text-primary pt-1">{item.dates}</div>
                      <div className="text-[10px] text-text-secondary">Duration: {item.duration}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PAGE 2: JANMA KUNDALI Form view Wrapper */}
          {jyotishType === 'janma-kundali' && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif">
                {language === 'hi' ? 'जन्म कुंडली विवरण प्रविष्टि' : 'Janma Kundali Generator'}
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Enter your birth details in the form. The system stores your coordinates in your browser cache to auto-calculate all astrology metrics.
              </p>
              <BirthDetailsForm onSubmitSuccess={() => navigate('/jyotish/kundali')} />
            </div>
          )}

          {/* PAGE 3: HOROSCOPE MATCHMAKING (Ashtakoota) */}
          {jyotishType === 'horoscope-match' && (
            <div className="space-y-6">
              <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
                <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif">
                  {language === 'hi' ? 'अष्टकूट मिलान (36 गुण)' : 'Horoscope Matchmaker'}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  {/* Groom */}
                  <div className="p-4 bg-bg-secondary rounded-xl border border-border-color/30 space-y-3">
                    <span className="font-bold text-saffron-900 text-[10px] uppercase">Groom (वर) Details</span>
                    <div className="grid grid-cols-2 gap-3">
                      <select
                        value={matchGroomRashi}
                        onChange={(e) => setMatchGroomRashi(e.target.value)}
                        className="p-2 border border-border-color bg-card-bg rounded"
                      >
                        {rashisList.map(r => <option key={r.name} value={r.name}>{r.name}</option>)}
                      </select>
                      <select
                        value={matchGroomNak}
                        onChange={(e) => setMatchGroomNak(e.target.value)}
                        className="p-2 border border-border-color bg-card-bg rounded"
                      >
                        {nakshatrasData.map(n => <option key={n.name} value={n.name}>{n.name}</option>)}
                      </select>
                    </div>
                  </div>
                  {/* Bride */}
                  <div className="p-4 bg-bg-secondary rounded-xl border border-border-color/30 space-y-3">
                    <span className="font-bold text-saffron-900 text-[10px] uppercase">Bride (कन्या) Details</span>
                    <div className="grid grid-cols-2 gap-3">
                      <select
                        value={matchBrideRashi}
                        onChange={(e) => setMatchBrideRashi(e.target.value)}
                        className="p-2 border border-border-color bg-card-bg rounded"
                      >
                        {rashisList.map(r => <option key={r.name} value={r.name}>{r.name}</option>)}
                      </select>
                      <select
                        value={matchBrideNak}
                        onChange={(e) => setMatchBrideNak(e.target.value)}
                        className="p-2 border border-border-color bg-card-bg rounded"
                      >
                        {nakshatrasData.map(n => <option key={n.name} value={n.name}>{n.name}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleMatchCalculation}
                  className="w-full py-2.5 rounded-xl bg-saffron-900 text-white font-bold"
                >
                  Calculate Guna Milan Compatibility
                </button>
              </div>

              {matchResult && (
                <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
                  <h4 className="font-serif font-black text-text-primary text-center">
                    Compatibility Verdict
                  </h4>
                  <div className={`p-5 text-center rounded-2xl border text-xs font-bold ${matchResult.verdictColor}`}>
                    <span className="text-4xl font-black block text-saffron-900">{matchResult.total} / 36</span>
                    <span className="mt-2 block uppercase tracking-wider">Verdict: {matchResult.verdict}</span>
                  </div>

                  {/* 8 Kuta breakdowns */}
                  <div className="space-y-3 text-xs pt-2">
                    {[
                      { name: 'Varna (Work compatibility)', score: matchResult.varna, max: 1 },
                      { name: 'Vashya (Influence compatibility)', score: matchResult.vashya, max: 2 },
                      { name: 'Tara (Luck compatibility)', score: matchResult.tara, max: 3 },
                      { name: 'Yoni (Physical affinity)', score: matchResult.yoni, max: 4 },
                      { name: 'Graha Maitri (Friendship compatibility)', score: matchResult.maitri, max: 5 },
                      { name: 'Gana (Spirit compatibility)', score: matchResult.gana, max: 6 },
                      { name: 'Bhakoot (Rashi compatibility)', score: matchResult.bhakoot, max: 7 },
                      { name: 'Nadi (Temperament compatibility)', score: matchResult.nadi, max: 8 }
                    ].map((kuta, kIdx) => (
                      <div key={kIdx} className="space-y-1">
                        <div className="flex justify-between font-medium">
                          <span>{kuta.name}</span>
                          <span className="font-bold">{kuta.score} / {kuta.max}</span>
                        </div>
                        <div className="w-full h-2 bg-bg-secondary rounded-full overflow-hidden border border-border-color/30">
                          <div 
                            className="bg-saffron-900 h-full rounded-full transition-all" 
                            style={{ width: `${(kuta.score / kuta.max) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* PAGE 4: MOONSIGN FINDER */}
          {jyotishType === 'moonsign' && calculationResult && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif">
                Your Vedic Moon Sign (Janma Rashi)
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                In Vedic Jyotish, the Moon Sign is the most important factor in calculating daily predictions, Nakshatras, and planetary transits.
              </p>
              
              {/* Rashi Card */}
              {(() => {
                const moon = planetsData.find(p => p.nameEn === "Moon");
                const rashi = rashisData.find(r => r.name === moon.signName);
                return <RashiCard rashi={rashi} />;
              })()}
            </div>
          )}

          {/* PAGE 5: SUNSIGN FINDER */}
          {jyotishType === 'sunsign' && calculationResult && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif">
                Your Vedic Sun Sign (Surya Rashi)
              </h3>
              <div className="bg-amber-500/5 border border-[#F5A623]/20 rounded-2xl p-4 text-[10px] text-text-secondary space-y-1.5">
                <span className="font-bold text-saffron-900 uppercase">⚠️ Sidereal vs Tropical Notice</span>
                <p>
                  Vedic astrology uses the **Sidereal (Nirayana)** Zodiac based on actual star constellations, which differs from Western (Tropical) astrology by approximately 24 degrees due to the precession of the Earth's axis.
                </p>
              </div>

              {/* Rashi Card */}
              {(() => {
                const sun = planetsData.find(p => p.nameEn === "Sun");
                const rashi = rashisData.find(r => r.name === sun.signName);
                return <RashiCard rashi={rashi} />;
              })()}
            </div>
          )}

          {/* PAGE 6: BIRTHSTAR FINDER */}
          {jyotishType === 'birthstar' && calculationResult && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif">
                Your Birth Star (Janma Nakshatra)
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                The Nakshatra active at the time of your birth determines your Gana, qualities, and starting Vimshottari Dasha timeline.
              </p>

              {/* Nakshatra Card */}
              {(() => {
                const moon = planetsData.find(p => p.nameEn === "Moon");
                const nak = nakshatrasData.find(n => n.name === moon.nakshatraName);
                return <NakshatraCard nakshatra={{ ...nak, pada: moon.pada }} />;
              })()}
            </div>
          )}

          {/* PAGE 7: JANMA LAGNA FINDER */}
          {jyotishType === 'janma-lagna' && calculationResult && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif">
                Your Ascendant (Janma Lagna)
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                The Lagna is the rising sign on the eastern horizon at the moment of birth. It defines the physical self, personality, and life journey.
              </p>

              {/* Rashi Card */}
              {(() => {
                const lagna = calculationResult.lagna;
                const rashi = rashisData.find(r => r.name === lagna.signName);
                return <RashiCard rashi={rashi} />;
              })()}
            </div>
          )}

          {/* PAGE 8: MANGAL DOSHA CHECKER */}
          {jyotishType === 'mangal-dosha' && calculationResult && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-saffron-900" />
                <span>Mangal Dosha Compatibility (Kuja Dosha)</span>
              </h3>
              
              {/* Calculation logic */}
              {(() => {
                const mars = planetsData.find(p => p.nameEn === "Mars");
                const lagna = calculationResult.lagna;
                
                // Houses are relative to Lagna:
                // Mars house index is (Mars Sign - Lagna Sign + 12) % 12 + 1
                const marsHouse = ((mars.signIdx - lagna.signIdx + 12) % 12) + 1;
                
                // Mangal dosha exists if Mars is in houses 1, 2, 4, 7, 8, 12
                const hasDosha = [1, 2, 4, 7, 8, 12].includes(marsHouse);
                
                return (
                  <div className="space-y-4">
                    <div className={`p-5 rounded-2xl border text-xs font-bold ${
                      hasDosha 
                        ? 'bg-red-500/5 border-red-500/20 text-red-700' 
                        : 'bg-green-500/5 border-green-500/20 text-green-700'
                    }`}>
                      <span className="text-xl font-serif font-black block">
                        {hasDosha ? 'Mangal Dosha Present (मांगलिक दोष)' : 'Mangal Dosha Absent (दोष रहित)'}
                      </span>
                      <span className="mt-1 block font-medium">
                        Mars is placed in House {marsHouse} in your birth chart.
                      </span>
                    </div>

                    <div className="bg-bg-secondary p-4 rounded-xl border border-border-color/30 space-y-2 text-xs">
                      <h4 className="font-bold text-saffron-900">Recommended Remedies & Mitigation:</h4>
                      <ul className="list-disc pl-5 space-y-1.5 text-text-primary">
                        <li>Perform prayers to Lord Hanuman on Tuesdays, chanting Hanuman Chalisa.</li>
                        <li>Consider matchmaking compatibility with a partner who also has Mangal dosha.</li>
                        <li>Chant the Mangal Stotra or perform prayers at Mangalnath Temple, Ujjain.</li>
                        <li>Remedy through donation of red lentils, copper, and red clothes.</li>
                      </ul>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* PAGE 9: KALASARPA YOGA CHECKER */}
          {jyotishType === 'kalasarpa-yoga' && calculationResult && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif flex items-center gap-2">
                <Layers className="w-5 h-5 text-saffron-900" />
                <span>Kalasarpa Yoga Checker</span>
              </h3>

              {(() => {
                const rahu = planetsData.find(p => p.nameEn === "Rahu");
                const ketu = planetsData.find(p => p.nameEn === "Ketu");
                const lagna = calculationResult.lagna;

                // House positions relative to Lagna
                const rahuHouse = ((rahu.signIdx - lagna.signIdx + 12) % 12) + 1;
                const ketuHouse = ((ketu.signIdx - lagna.signIdx + 12) % 12) + 1;
                
                // Identify type
                const ksyType = kalasarpaTypes.find(t => t.rahuHouse === rahuHouse) || kalasarpaTypes[0];

                return (
                  <div className="space-y-4">
                    <div className="p-5 rounded-2xl border bg-amber-500/5 border-amber-500/20 text-xs font-bold text-amber-900 text-center">
                      <span className="text-xl font-serif font-black block">
                        {ksyType.name} (Partial Kalasarpa)
                      </span>
                      <span className="mt-1 block font-medium">
                        Rahu in House {rahuHouse} | Ketu in House {ketuHouse}
                      </span>
                    </div>

                    <div className="bg-bg-secondary p-4 rounded-xl border border-border-color/30 text-xs space-y-2">
                      <h4 className="font-bold text-saffron-900">Definition & Effects:</h4>
                      <p className="leading-relaxed text-text-primary">
                        {ksyType.effects}
                      </p>
                      <h4 className="font-bold text-saffron-900 pt-2">Remedial Rituals:</h4>
                      <ul className="list-disc pl-5 space-y-1 text-text-primary">
                        <li>Offer prayers to Lord Shiva (Maha Mrityunjaya mantra).</li>
                        <li>Chant Rahu and Ketu mantras on Saturdays.</li>
                        <li>Donate black sesame seeds and charcoal to needy.</li>
                      </ul>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* PAGE 10: SHANI SADESATI TRACKER */}
          {jyotishType === 'shani-sadesati' && calculationResult && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif flex items-center gap-2">
                <Shield className="w-5 h-5 text-saffron-900" />
                <span>Shani Sadesati Tracker (शनि साढ़ेसाती)</span>
              </h3>

              {(() => {
                const moon = planetsData.find(p => p.nameEn === "Moon");
                // Transit Saturn is currently assumed to be in Aquarius (Sign index 10) for year 2026.
                const saturnTransitSign = 10;
                
                // Sadesati is calculated from relative distance between transit Saturn and Natal Moon sign
                const relativeDiff = (saturnTransitSign - moon.signIdx + 12) % 12;
                
                let phase = "No Sadesati Active";
                let phaseDesc = "Transit Saturn is currently in a safe sign relative to your natal Moon. You are free from Sadesati.";
                let timeline = "Inactive";

                if (relativeDiff === 11) {
                  phase = "Phase 1: Rising (उदय चरण)";
                  phaseDesc = "Transit Saturn is in the 12th house from your Moon, causing mental stress, domestic friction, and financial planning challenges.";
                  timeline = "2025 - 2027";
                } else if (relativeDiff === 0) {
                  phase = "Phase 2: Peak (शिखर चरण)";
                  phaseDesc = "Transit Saturn is in the same sign as your Moon. Demands hard work, patience, and concentration. Financial adjustments needed.";
                  timeline = "2027 - 2030";
                } else if (relativeDiff === 1) {
                  phase = "Phase 3: Setting (अस्त चरण)";
                  phaseDesc = "Transit Saturn is in the 2nd house from your Moon. Relaxes mental stress, slowly resolves financial issues, and re-stabilizes domestic life.";
                  timeline = "2030 - 2032";
                }

                return (
                  <div className="space-y-4">
                    <div className="p-5 rounded-2xl border bg-saffron-900/5 border-saffron-900/20 text-xs font-bold text-saffron-900 text-center">
                      <span className="text-xl font-serif font-black block">
                        {phase}
                      </span>
                      <span className="mt-1 block font-medium">
                        Active Period: {timeline}
                      </span>
                    </div>

                    <div className="bg-bg-secondary p-4 rounded-xl border border-border-color/30 text-xs space-y-2 text-text-primary">
                      <h4 className="font-bold text-saffron-900">Current Phase Impacts:</h4>
                      <p className="leading-relaxed">{phaseDesc}</p>
                      <h4 className="font-bold text-saffron-900 pt-2">Remedies for Shani:</h4>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>Light a mustard oil lamp under a Pipal tree on Saturdays.</li>
                        <li>Recite the Shani Chalisa or Shiva Stotra regularly.</li>
                        <li>Donate dark blankets, iron utensils, or black sesame to poor.</li>
                      </ul>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* PAGE 11: GEMSTONE RECOMMENDATION */}
          {jyotishType === 'gemstone-calculator' && calculationResult && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif">
                Your Recommended Astrological Gemstone (रत्न सुझाव)
              </h3>
              
              {(() => {
                const lagna = calculationResult.lagna;
                const gem = gemstoneMap[lagna.lord];
                return <RemedyCard remedy={gem} type="gemstone" />;
              })()}
            </div>
          )}

          {/* PAGE 12: RUDRAKSHA RECOMMENDATION */}
          {jyotishType === 'rudraksha-calculator' && calculationResult && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif">
                Your Recommended Rudraksha Mukhi (रुद्राक्ष सुझाव)
              </h3>
              
              {(() => {
                const lagna = calculationResult.lagna;
                const r = rudrakshaMap[lagna.lord] || rudrakshaMap["Lagna"];
                return <RemedyCard remedy={r} type="rudraksha" />;
              })()}
            </div>
          )}

          {/* PAGE 13: BABY NAME FINDER */}
          {jyotishType === 'baby-name-finder' && calculationResult && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif">
                Vedic Baby Name Finder (नामकरण अक्षर)
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Vedic baby name finder computes name initials based on the birth Nakshatra and Pada (quarter) of the Moon.
              </p>

              <div className="p-5 rounded-2xl border bg-saffron-900/5 border-saffron-900/20 text-center space-y-2">
                <span className="text-[10px] uppercase font-bold text-text-secondary">Recommended Starting Syllable</span>
                <div className="text-5xl font-black text-saffron-900">{nameLetters[0]} / {nameLetters[1]}</div>
                <p className="text-xs text-text-primary">
                  Based on: **{calculationResult.planets.find(p => p.nameEn === 'Moon').nakshatraName} Nakshatra, Pada {calculationResult.planets.find(p => p.nameEn === 'Moon').pada}**
                </p>
              </div>

              <div className="bg-bg-secondary p-4 rounded-xl border border-border-color/30 text-xs text-text-primary leading-relaxed">
                <strong>Sanskrit Syllable Meanings:</strong> Selecting names starting with these syllables aligns the child's life path energy with their lunar birthstar.
              </div>
            </div>
          )}

          {/* PAGE 14: NAME INITIALS */}
          {jyotishType === 'name-initials' && calculationResult && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif">
                Name Initials Calculator (Swar Siddhanta)
              </h3>
              <div className="p-5 rounded-2xl border bg-saffron-900/5 border-saffron-900/20 text-center space-y-3">
                <span className="text-xs font-bold text-text-secondary block">Devanagari & Roman Transliterated Initials</span>
                <span className="text-4xl font-serif font-black text-saffron-900 block">{nameLetters[0]} ({nameLetters[1]})</span>
              </div>
            </div>
          )}

          {/* PAGE 15: SHRADDHA CALCULATOR */}
          {jyotishType === 'shraddha-calculator' && (
            <div className="space-y-6">
              <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
                <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif">
                  Pitru Paksha Shraddha Date Finder
                </h3>
                
                <form className="space-y-3 text-xs" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-1">
                    <label className="font-bold text-text-secondary">Select Death Date (DD/MM/YYYY)</label>
                    <input
                      type="date"
                      value={deathDate}
                      onChange={(e) => setDeathDate(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary focus:outline-none"
                    />
                  </div>
                </form>
              </div>

              {shraddhaResult && (
                <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-3 text-xs leading-normal">
                  <h4 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-1.5">
                    Shraddha Date and Rituals
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-text-secondary block">Death Lunar Tithi</span>
                      <span className="font-bold">{shraddhaResult.deathTithi} ({shraddhaResult.deathTithiHi})</span>
                    </div>
                    <div>
                      <span className="text-text-secondary block">Shraddha Date (Current Year)</span>
                      <span className="font-bold text-saffron-900">{shraddhaResult.shraddhaDate}</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-border-color/20">
                    <strong>Ritual Recommendations:</strong> {shraddhaResult.remedy}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* PAGE 16: SAHASRA CHANDRODAYA */}
          {jyotishType === 'sahasra-chandrodaya' && calculationResult && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-saffron-900" />
                <span>Sahasra Chandra Darshan (सहस्र चन्द्रदर्शन)</span>
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Calculates the auspicious day when a person witnesses 1000 full moons (approx. 80 years, 8-10 months), which is marked by special Sashtiapthapoorthi celebrations.
              </p>

              <div className="p-6 rounded-2xl border bg-[#FFF8E7] border-[#F5A623] text-center space-y-3">
                <span className="text-[10px] uppercase font-bold text-text-secondary block">Target Celebration Date</span>
                <span className="text-3xl font-black text-saffron-900 block">{sahasraData.targetDate}</span>
                <span className="text-xs font-bold text-text-primary block">Approximate Age: {sahasraData.age}</span>
                {sahasraData.daysRemaining && (
                  <span className="inline-block px-3 py-1 bg-saffron-900 text-gold text-[10px] font-bold rounded-full">
                    {sahasraData.daysRemaining} days countdown
                  </span>
                )}
              </div>
            </div>
          )}

          {/* PAGE 17: PANCHA PAKSHI CALCULATOR */}
          {jyotishType === 'pancha-pakshi' && calculationResult && pakshiBird && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif">
                Pancha Pakshi Calculator (पंच पक्षी)
              </h3>
              
              <div className="p-5 rounded-2xl border bg-saffron-900/5 border-saffron-900/20 text-center space-y-2">
                <span className="text-[10px] font-bold text-text-secondary block uppercase">Your Pancha Pakshi Bird</span>
                <div className="text-4xl font-serif font-black text-saffron-900">
                  {language === 'hi' ? pakshiBird.nameHi : pakshiBird.name}
                </div>
                <span className="text-[10px] text-text-secondary block">
                  Based on Moon Nakshatra: **{calculationResult.planets.find(p => p.nameEn === 'Moon').nakshatraName}**
                </span>
              </div>

              {/* Day activity timeline */}
              <div className="bg-bg-secondary p-4 rounded-xl border border-border-color/30 space-y-3 text-xs leading-normal">
                <h4 className="font-bold text-saffron-900 border-b border-border-color/20 pb-1 flex items-center gap-1.5">
                  <List className="w-4 h-4 text-saffron-900" />
                  <span>Diurnal Activities Schedule</span>
                </h4>
                <div className="space-y-2 divide-y divide-border-color/10">
                  <div className="flex justify-between py-1 font-bold">
                    <span>Timings</span>
                    <span>Activity</span>
                  </div>
                  <div className="flex justify-between py-2 text-green-700 font-bold">
                    <span>06:00 AM - 08:30 AM (Dawn)</span>
                    <span>Ruling (सर्वश्रेष्ठ)</span>
                  </div>
                  <div className="flex justify-between py-2 text-text-primary">
                    <span>08:30 AM - 11:00 AM</span>
                    <span>Eating (भोजन)</span>
                  </div>
                  <div className="flex justify-between py-2 text-text-primary">
                    <span>11:00 AM - 01:30 PM</span>
                    <span>Walking (गमन)</span>
                  </div>
                  <div className="flex justify-between py-2 text-text-secondary">
                    <span>01:30 PM - 04:00 PM</span>
                    <span>Sleeping (शयन)</span>
                  </div>
                  <div className="flex justify-between py-2 text-red-600 font-bold">
                    <span>04:00 PM - 06:30 PM (Dusk)</span>
                    <span>Dying (अशुभ)</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PAGE 18: RASHIFAL / HOROSCOPE */}
          {jyotishType === 'rashifal' && (
            <div className="space-y-6">
              <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-color/20 pb-2">
                  <h3 className="text-sm font-bold text-saffron-900 font-serif">
                    {language === 'hi' ? 'दैनिक एवं मासिक राशिफल' : 'Zodiac Rashifal Predictions'}
                  </h3>
                  
                  {/* Period switcher */}
                  <div className="flex bg-bg-secondary p-1 rounded-lg border border-border-color/50 text-[10px] font-bold uppercase">
                    {['daily', 'weekly', 'monthly', 'yearly'].map(p => (
                      <button
                        key={p}
                        onClick={() => setHoroPeriod(p)}
                        className={`px-3 py-1 rounded-md transition-all ${
                          horoPeriod === p ? 'bg-saffron-900 text-gold shadow-xs' : 'text-text-secondary hover:text-text-primary'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Rashi selection strip */}
                <div className="flex overflow-x-auto no-scrollbar gap-2 py-2 border-b border-border-color/10">
                  {rashisData.map(r => (
                    <button
                      key={r.name}
                      onClick={() => setRashiTab(r.name)}
                      className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold shrink-0 transition-all ${
                        rashiTab === r.name 
                          ? 'bg-saffron-900 border-saffron-900 text-white' 
                          : 'bg-card-bg border-border-color text-text-primary'
                      }`}
                    >
                      {r.symbol} {language === 'hi' ? r.nameHi : r.name}
                    </button>
                  ))}
                </div>

                {/* Prediction text */}
                <div className="p-5 bg-bg-secondary border border-border-color/40 rounded-2xl text-xs sm:text-sm leading-relaxed text-text-primary">
                  {language === 'hi' ? activePrediction.predictionHi : activePrediction.prediction}
                </div>
              </div>

              {/* Shortcut finder */}
              <div className="bg-[#FFF8E7] border border-[#F5A623] rounded-2xl p-4 text-xs font-bold text-text-primary flex justify-between items-center">
                <span>Not sure about your Moon Sign? Find it instantly.</span>
                <Link to="/jyotish/moonsign" className="flex items-center gap-1 text-saffron-900 hover:underline">
                  <span>Find My Rashi</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}

          {/* PAGE 19: PRASHNAVALI YANTRA */}
          {jyotishType === 'prashnavali' && (
            <div className="space-y-6">
              <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
                <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif text-center">
                  Sri Rama Shalaka Prashnavali (श्री राम शलाका)
                </h3>
                
                <p className="text-xs text-text-secondary text-center max-w-xl mx-auto leading-relaxed">
                  Focus your mind on your question, pray to Lord Rama, and tap on any square inside the yantra grid below to reveal your divine guidance.
                </p>

                {/* 9x12 grid yantra */}
                <div className="grid grid-cols-9 gap-1 max-w-md mx-auto aspect-[4/3] bg-amber-900/10 p-2 rounded-2xl border border-amber-900/20">
                  {Array.from({ length: 108 }, (_, idx) => idx + 1).map(num => (
                    <button
                      key={num}
                      onClick={() => handlePickPrashna(num)}
                      className="aspect-square bg-card-bg border border-[#F5A623] hover:bg-[#E8901A]/20 transition-all rounded-md flex items-center justify-center font-bold text-[10px] text-saffron-900 shadow-2xs"
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              {/* Prashnavali Reveal Results */}
              {prashnaLoading && (
                <div className="bg-card-bg border border-border-color rounded-2xl p-6 text-center text-xs text-text-secondary space-y-3">
                  <div className="w-8 h-8 rounded-full border-2 border-saffron-900 border-t-transparent animate-spin mx-auto" />
                  <p>Concentrating and querying the divine Ramacharitamanas verses...</p>
                </div>
              )}

              {prashnaSelected && !prashnaLoading && (
                <div className="bg-[#FFF8E7] border-2 border-[#F5A623] rounded-3xl p-5 shadow-md space-y-4 text-xs leading-normal animate-in fade-in zoom-in duration-300">
                  <div className="flex justify-between items-center border-b border-[#F5A623]/20 pb-2">
                    <span className="font-bold text-saffron-900">Picked Cell #{prashnaSelected.number}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                      prashnaSelected.verdictEn === 'Highly Favorable' || prashnaSelected.verdictEn === 'Favorable'
                        ? 'bg-green-600/10 text-green-700'
                        : prashnaSelected.verdictEn === 'Unfavorable'
                          ? 'bg-red-600/10 text-red-700'
                          : 'bg-amber-600/10 text-amber-700'
                    }`}>
                      {prashnaSelected.verdict}
                    </span>
                  </div>

                  <div className="text-center p-4 bg-white/40 border border-[#F5A623]/10 rounded-2xl">
                    <span className="block text-sm sm:text-base font-serif font-bold text-[#8B1A00] leading-relaxed">
                      "{prashnaSelected.verse}"
                    </span>
                    <span className="block text-[10px] font-mono text-text-secondary mt-1">
                      {prashnaSelected.verseEn}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div>
                      <strong className="text-saffron-900 block font-serif">Presiding Deity:</strong>
                      <span>{language === 'hi' ? prashnaSelected.deityHi : prashnaSelected.deity}</span>
                    </div>
                    <div>
                      <strong className="text-saffron-900 block font-serif">Remedy / Guidance:</strong>
                      <span>{language === 'hi' ? prashnaSelected.remedyHi : prashnaSelected.remedy}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
