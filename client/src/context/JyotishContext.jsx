import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  getPlanetaryPositions, 
  getJulianDate, 
  getCenturies, 
  getAyanamsha, 
  getZodiacSign,
  getObliquity,
  d2r,
  r2d,
  normalize360 
} from '../utils/calculations/astroEngine';

const JyotishContext = createContext();

// Constants
const RASHIS = [
  { name: "Mesha", nameHi: "मेष", ruler: "Mars" },
  { name: "Vrishabha", nameHi: "वृषभ", ruler: "Venus" },
  { name: "Mithuna", nameHi: "मिथुन", ruler: "Mercury" },
  { name: "Karka", nameHi: "कर्क", ruler: "Moon" },
  { name: "Simha", nameHi: "सिंह", ruler: "Sun" },
  { name: "Kanya", nameHi: "कन्या", ruler: "Mercury" },
  { name: "Tula", nameHi: "तुला", ruler: "Venus" },
  { name: "Vrishchika", nameHi: "वृश्चिक", ruler: "Mars" },
  { name: "Dhanu", nameHi: "धनु", ruler: "Jupiter" },
  { name: "Makara", nameHi: "मकर", ruler: "Saturn" },
  { name: "Kumbha", nameHi: "कुंभ", ruler: "Saturn" },
  { name: "Meena", nameHi: "मीन", ruler: "Jupiter" }
];

const NAKSHATRAS = [
  { name: "Ashwini", ruler: "Ketu", deity: "Ashwini Kumaras", symbol: "Horse Head" },
  { name: "Bharani", ruler: "Venus", deity: "Yama", symbol: "Yoni" },
  { name: "Krittika", ruler: "Sun", deity: "Agni", symbol: "Knife" },
  { name: "Rohini", ruler: "Moon", deity: "Brahma", symbol: "Cart" },
  { name: "Mrigashirsha", ruler: "Mars", deity: "Soma", symbol: "Deer Head" },
  { name: "Ardra", ruler: "Rahu", deity: "Rudra", symbol: "Tear Drop" },
  { name: "Punarvasu", ruler: "Jupiter", deity: "Aditi", symbol: "Quiver" },
  { name: "Pushya", ruler: "Saturn", deity: "Brihaspati", symbol: "Flower" },
  { name: "Ashlesha", ruler: "Mercury", deity: "Nagas", symbol: "Coiled Serpent" },
  { name: "Magha", ruler: "Ketu", deity: "Pitrus", symbol: "Throne" },
  { name: "Purva Phalguni", ruler: "Venus", deity: "Bhaga", symbol: "Bed" },
  { name: "Uttara Phalguni", ruler: "Sun", deity: "Aryaman", symbol: "Bed Legs" },
  { name: "Hasta", ruler: "Moon", deity: "Savitr", symbol: "Hand" },
  { name: "Chitra", ruler: "Mars", deity: "Vishvakarma", symbol: "Pearl" },
  { name: "Swati", ruler: "Rahu", deity: "Vayu", symbol: "Shoot of plant" },
  { name: "Vishakha", ruler: "Jupiter", deity: "Indra-Agni", symbol: "Archway" },
  { name: "Anuradha", ruler: "Saturn", deity: "Mitra", symbol: "Lotus" },
  { name: "Jyeshtha", ruler: "Mercury", deity: "Indra", symbol: "Umbrella" },
  { name: "Mula", ruler: "Ketu", deity: "Nirriti", symbol: "Tied roots" },
  { name: "Purva Ashadha", ruler: "Venus", deity: "Apah", symbol: "Fan" },
  { name: "Uttara Ashadha", ruler: "Sun", deity: "Vishwadevas", symbol: "Elephant tusk" },
  { name: "Shravana", ruler: "Moon", deity: "Vishnu", symbol: "Three footprints" },
  { name: "Dhanishta", ruler: "Mars", deity: "Vasus", symbol: "Drum" },
  { name: "Shatabhisha", ruler: "Rahu", deity: "Varuna", symbol: "Empty circle" },
  { name: "Purva Bhadrapada", ruler: "Jupiter", deity: "Aja Ekapada", symbol: "Sword" },
  { name: "Uttara Bhadrapada", ruler: "Saturn", deity: "Ahirbudhnya", symbol: "Twins" },
  { name: "Revati", ruler: "Mercury", deity: "Pushan", symbol: "Fish" }
];

export function JyotishProvider({ children }) {
  const [birthDetails, setBirthDetailsState] = useState(() => {
    try {
      const saved = localStorage.getItem('jyotish_birth_details');
      if (saved && saved !== 'undefined' && saved !== 'null') {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.dob && parsed.tob) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn("Failed to load birth details from local storage.", e);
    }
    return {
      name: 'Shruti',
      dob: '1996-08-25',
      tob: '14:35',
      pob: 'New Delhi, India',
      lat: 28.6139,
      lng: 77.2090,
      timezoneOffset: 5.5,
      gender: 'female'
    };
  });

  const [calculationResult, setCalculationResult] = useState(null);

  const setBirthDetails = (details) => {
    setBirthDetailsState(details);
    localStorage.setItem('jyotish_birth_details', JSON.stringify(details));
  };

  useEffect(() => {
    if (!birthDetails.dob || !birthDetails.tob) return;

    try {
      // Calculate Julian Date in UTC
      const [year, month, day] = birthDetails.dob.split('-').map(Number);
      const [hours, minutes] = birthDetails.tob.split(':').map(Number);
      const tzOffset = birthDetails.timezoneOffset || 5.5;

      // Construct birth datetime object
      const localBirthTime = new Date(year, month - 1, day, hours, minutes);
      // Subtract timezone offset to get UTC time
      const utcBirthTime = new Date(localBirthTime.getTime() - tzOffset * 60 * 60 * 1000);

      const jd = getJulianDate(utcBirthTime);
      const t = getCenturies(jd);
      const ayanamsha = getAyanamsha(jd);

      // Obliquity of ecliptic
      const eps = getObliquity(t);
      const epsRad = d2r(eps);

      // Local Sidereal Time (LST) calculation
      const jd0 = Math.floor(jd - 0.5) + 0.5;
      const t0 = (jd0 - 2451545.0) / 36525.0;
      let gst = 280.46061837 + 360.98564736629 * (jd - 2451545.0) + 389.84413 * t0 * t0;
      gst = gst % 360;
      const lst = normalize360(gst + birthDetails.lng);
      const lstRad = d2r(lst);

      // Oblique Ascension Ascendant (Lagna) calculation
      const latRad = d2r(birthDetails.lat);
      const ascRad = Math.atan2(
        Math.cos(lstRad),
        - (Math.sin(lstRad) * Math.cos(epsRad) + Math.tan(latRad) * Math.sin(epsRad))
      );
      let ascSayana = r2d(ascRad);
      if (ascSayana < 0) ascSayana += 360;
      const lagnaLongitude = normalize360(ascSayana - ayanamsha);

      // Get Ascendant sign details
      const lagnaZodiac = getZodiacSign(lagnaLongitude);
      const lagnaSignIdx = lagnaZodiac.index;
      
      const lagnaDetails = {
        name: "Lagna",
        nameEn: "Ascendant",
        longitude: lagnaLongitude,
        degree: lagnaLongitude % 30,
        signIdx: lagnaSignIdx,
        signName: lagnaZodiac.name,
        signNameHi: RASHIS[lagnaSignIdx].nameHi,
        lord: RASHIS[lagnaSignIdx].ruler,
        nakshatra: NAKSHATRAS[Math.floor(lagnaLongitude / (360 / 27))].name,
        pada: Math.floor((lagnaLongitude % (360 / 27)) / (360 / 108)) + 1
      };

      // Raw planet positions from astroEngine
      const rawPlanets = getPlanetaryPositions(utcBirthTime, jd);
      const sun = rawPlanets.find(p => p.nameEn === "Sun");

      // Detailed Nirayana planet mapping
      const planetsList = rawPlanets.map(p => {
        const lon = p.longitude;
        const signIdx = Math.floor(lon / 30) % 12;
        const degInSign = lon % 30;
        const nakIdx = Math.floor(lon / (360 / 27)) % 27;
        const pada = Math.floor((lon % (360 / 27)) / (360 / 108)) + 1;

        // Calculate combustion
        let isCombust = false;
        if (p.nameEn !== "Sun" && p.nameEn !== "Rahu" && p.nameEn !== "Ketu") {
          let diff = Math.abs(lon - sun.longitude);
          if (diff > 180) diff = 360 - diff;
          const combustionThresholds = {
            "Moon": 12, "Mars": 17, "Mercury": 14, "Jupiter": 11, "Venus": 10, "Saturn": 15
          };
          const limit = combustionThresholds[p.nameEn] || 15;
          isCombust = diff < limit;
        }

        // Calculate Dignity (Exaltation / Debilitation / Own)
        let dignity = "Neutral";
        const dignityTable = {
          "Sun": { exalt: 0, debilit: 6, own: [4] },
          "Moon": { exalt: 1, debilit: 7, own: [3] },
          "Mars": { exalt: 9, debilit: 3, own: [0, 7] },
          "Mercury": { exalt: 5, debilit: 11, own: [2, 5] },
          "Jupiter": { exalt: 3, debilit: 9, own: [8, 11] },
          "Venus": { exalt: 11, debilit: 5, own: [1, 6] },
          "Saturn": { exalt: 6, debilit: 0, own: [9, 10] }
        };

        const rule = dignityTable[p.nameEn];
        if (rule) {
          if (signIdx === rule.exalt) dignity = "Exalted";
          else if (signIdx === rule.debilit) dignity = "Debilitated";
          else if (rule.own.includes(signIdx)) dignity = "Own Sign";
        }

        return {
          ...p,
          longitude: lon,
          signIdx,
          signName: RASHIS[signIdx].name,
          signNameHi: RASHIS[signIdx].nameHi,
          degree: degInSign,
          nakshatraIdx: nakIdx,
          nakshatraName: NAKSHATRAS[nakIdx].name,
          deity: NAKSHATRAS[nakIdx].deity,
          symbol: NAKSHATRAS[nakIdx].symbol,
          rulingPlanet: NAKSHATRAS[nakIdx].ruler,
          pada,
          combust: isCombust,
          dignity
        };
      });

      // Chart Calculations (12 Houses distribution starting from Lagna)
      // D1 Chart (Lagna Chart)
      const d1Houses = Array.from({ length: 12 }, () => []);
      planetsList.forEach(p => {
        const houseIdx = (p.signIdx - lagnaSignIdx + 12) % 12;
        d1Houses[houseIdx].push(p.nameEn.substring(0, 2));
      });

      // D2 Chart (Hora Chart)
      // Odd signs: first 15° Sun (Leo = sign 4), second 15° Moon (Cancer = sign 3)
      // Even signs: first 15° Moon (Cancer = sign 3), second 15° Sun (Leo = sign 4)
      const d2Houses = Array.from({ length: 12 }, () => []);
      const getHoraSign = (signIdx, degree) => {
        const isOdd = signIdx % 2 !== 0;
        if (isOdd) {
          return degree < 15 ? 4 : 3;
        } else {
          return degree < 15 ? 3 : 4;
        }
      };

      const lagnaHoraSign = getHoraSign(lagnaSignIdx, lagnaDetails.degree);
      planetsList.forEach(p => {
        const pD2Sign = getHoraSign(p.signIdx, p.degree);
        const houseIdx = (pD2Sign - lagnaHoraSign + 12) % 12;
        d2Houses[houseIdx].push(p.nameEn.substring(0, 2));
      });

      // D3 Chart (Drekkana Chart)
      // 0-10°: Same sign
      // 10-20°: 5th sign from it
      // 20-30°: 9th sign from it
      const d3Houses = Array.from({ length: 12 }, () => []);
      const getDrekkanaSign = (signIdx, degree) => {
        const part = Math.floor(degree / 10);
        return (signIdx + part * 4) % 12;
      };

      const lagnaD3Sign = getDrekkanaSign(lagnaSignIdx, lagnaDetails.degree);
      planetsList.forEach(p => {
        const pD3Sign = getDrekkanaSign(p.signIdx, p.degree);
        const houseIdx = (pD3Sign - lagnaD3Sign + 12) % 12;
        d3Houses[houseIdx].push(p.nameEn.substring(0, 2));
      });

      // D9 Chart (Navamsha Chart)
      const d9Houses = Array.from({ length: 12 }, () => []);
      const getNavamshaSign = (signIdx, lon) => {
        const degInSign = lon % 30;
        const divIdx = Math.floor(degInSign / (30 / 9));
        let baseSign = 0;
        const signGroup = signIdx % 4;
        if (signGroup === 0) baseSign = 0; // Fire -> starts from Aries
        else if (signGroup === 1) baseSign = 9; // Earth -> starts from Capricorn
        else if (signGroup === 2) baseSign = 6; // Air -> starts from Libra
        else if (signGroup === 3) baseSign = 3; // Water -> starts from Cancer
        return (baseSign + divIdx) % 12;
      };

      const lagnaD9Sign = getNavamshaSign(lagnaSignIdx, lagnaLongitude);
      planetsList.forEach(p => {
        const pD9Sign = getNavamshaSign(p.signIdx, p.longitude);
        const houseIdx = (pD9Sign - lagnaD9Sign + 12) % 12;
        d9Houses[houseIdx].push(p.nameEn.substring(0, 2));
      });

      setCalculationResult({
        ayanamsha,
        lagna: lagnaDetails,
        planets: planetsList,
        d1: { houses: d1Houses, firstSign: lagnaSignIdx },
        d2: { houses: d2Houses, firstSign: lagnaHoraSign },
        d3: { houses: d3Houses, firstSign: lagnaD3Sign },
        d9: { houses: d9Houses, firstSign: lagnaD9Sign },
        utcBirthTime,
        julianDate: jd
      });

    } catch (e) {
      console.error("Error in Jyotish planetary calculations", e);
    }
  }, [birthDetails]);

  return (
    <JyotishContext.Provider value={{
      birthDetails,
      setBirthDetails,
      calculationResult,
      rashisList: RASHIS
    }}>
      {children}
    </JyotishContext.Provider>
  );
}

export function useJyotish() {
  return useContext(JyotishContext);
}
