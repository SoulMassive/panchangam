import { getJulianDate, getCenturies, getSunLongitude, getMoonLongitude, getAyanamsha, normalize360 } from "./astroEngine.js";
import { getDailyPanchang, monthNames } from "./panchangCalc.js";

// Auspicious Tithis, Nakshatras, Lagnas, Yogas
export const AUSPICIOUS_TITHIS = [2, 3, 5, 7, 10, 11, 12, 13, 15]; // Shukla Paksha
export const AUSPICIOUS_NAKSHATRAS_MARRIAGE = [
  "Rohini", "Mrigashirsha", "Magha", "Uttara Phalguni", "Hasta", "Swati", 
  "Anuradha", "Mula", "Uttara Ashadha", "Uttara Bhadrapada", "Revati"
];
export const AUSPICIOUS_LAGNAS = ["Taurus", "Gemini", "Cancer", "Virgo", "Libra", "Sagittarius", "Pisces"];
export const AUSPICIOUS_YOGAS = ["Preeti", "Ayushman", "Saubhagya", "Shobhana", "Sukarma", "Dhriti", "Vriddhi", "Dhruva", "Harshana", "Siddhi", "Sidhya", "Shubha", "Shukla", "Brahma", "Indra"];

// ---- CHOGHADIYA SEQUENCE ----
const CHOGHADIYA_DAY_ORDER = {
  0: ['Udveg','Char','Labh','Amrit','Kaal','Shubh','Rog','Udveg'], // Sun
  1: ['Amrit','Kaal','Shubh','Rog','Udveg','Char','Labh','Amrit'], // Mon
  2: ['Rog','Udveg','Char','Labh','Amrit','Kaal','Shubh','Rog'],   // Tue
  3: ['Labh','Amrit','Kaal','Shubh','Rog','Udveg','Char','Labh'],  // Wed
  4: ['Shubh','Rog','Udveg','Char','Labh','Amrit','Kaal','Shubh'], // Thu
  5: ['Char','Labh','Amrit','Kaal','Shubh','Rog','Udveg','Char'],  // Fri
  6: ['Kaal','Shubh','Rog','Udveg','Char','Labh','Amrit','Kaal']   // Sat
};

const CHOGHADIYA_NIGHT_ORDER = {
  0: ['Shubh','Amrit','Char','Rog','Kaal','Labh','Udveg','Shubh'],
  1: ['Char','Rog','Kaal','Labh','Udveg','Shubh','Amrit','Char'],
  2: ['Kaal','Labh','Udveg','Shubh','Amrit','Char','Rog','Kaal'],
  3: ['Udveg','Shubh','Amrit','Char','Rog','Kaal','Labh','Udveg'],
  4: ['Amrit','Char','Rog','Kaal','Labh','Udveg','Shubh','Amrit'],
  5: ['Rog','Kaal','Labh','Udveg','Shubh','Amrit','Char','Rog'],
  6: ['Labh','Udveg','Shubh','Amrit','Char','Rog','Kaal','Labh']
};

export const CHOGHADIYA_INFO = {
  Amrit: { name: "Amrit", nameHi: "अमृत", type: "Good", color: "bg-emerald-100 dark:bg-emerald-950 border-emerald-300 dark:border-emerald-900 text-emerald-800 dark:text-emerald-200", planet: "Moon" },
  Shubh: { name: "Shubh", nameHi: "शुभ", type: "Good", color: "bg-green-100 dark:bg-green-950 border-green-300 dark:border-green-900 text-green-800 dark:text-green-200", planet: "Jupiter" },
  Labh:  { name: "Labh", nameHi: "लाभ", type: "Good", color: "bg-blue-100 dark:bg-blue-950 border-blue-300 dark:border-blue-900 text-blue-800 dark:text-blue-200", planet: "Mercury" },
  Char:  { name: "Char", nameHi: "चर", type: "Neutral", color: "bg-cyan-100 dark:bg-cyan-950 border-cyan-300 dark:border-cyan-900 text-cyan-800 dark:text-cyan-200", planet: "Venus" },
  Udveg: { name: "Udveg", nameHi: "उद्वेग", type: "Bad", color: "bg-orange-100 dark:bg-orange-950 border-orange-300 dark:border-orange-900 text-orange-850 dark:text-orange-200", planet: "Sun" },
  Kaal:  { name: "Kaal", nameHi: "काल", type: "Bad", color: "bg-neutral-200 dark:bg-neutral-850 border-neutral-350 dark:border-neutral-800 text-neutral-900 dark:text-neutral-200", planet: "Saturn" },
  Rog:   { name: "Rog", nameHi: "रोग", type: "Bad", color: "bg-red-100 dark:bg-red-950 border-red-300 dark:border-red-900 text-red-800 dark:text-red-200", planet: "Mars" }
};

export function getChoghadiyaSlots(sunrise, sunset, weekday) {
  const safeSunrise = (typeof sunrise === 'number' && !isNaN(sunrise)) ? sunrise : 6.0;
  const safeSunset = (typeof sunset === 'number' && !isNaN(sunset)) ? sunset : 18.0;
  const safeWeekday = (typeof weekday === 'number' && !isNaN(weekday)) ? Math.floor(weekday) % 7 : 0;

  const dayLength = safeSunset - safeSunrise;
  const dayPart = dayLength / 8;
  
  const nextSunrise = safeSunrise + 24;
  const nightLength = nextSunrise - safeSunset;
  const nightPart = nightLength / 8;

  const daySeq = CHOGHADIYA_DAY_ORDER[safeWeekday] || CHOGHADIYA_DAY_ORDER[0];
  const nightSeq = CHOGHADIYA_NIGHT_ORDER[safeWeekday] || CHOGHADIYA_NIGHT_ORDER[0];

  const day = daySeq.map((name, i) => {
    const start = safeSunrise + i * dayPart;
    const end = safeSunrise + (i + 1) * dayPart;
    return {
      name,
      ...CHOGHADIYA_INFO[name],
      start: start % 24,
      end: end % 24,
      duration: dayPart
    };
  });

  const night = nightSeq.map((name, i) => {
    const start = safeSunset + i * nightPart;
    const end = safeSunset + (i + 1) * nightPart;
    return {
      name,
      ...CHOGHADIYA_INFO[name],
      start: start % 24,
      end: end % 24,
      duration: nightPart
    };
  });

  return { day, night };
}

// ---- HORA ----
const HORA_PLANETS = [
  { name: "Sun", nameHi: "सूर्य", quality: "Authority & Health", goodFor: "Government, health, gold purchase" },
  { name: "Venus", nameHi: "शुक्र", quality: "Luxury & Love", goodFor: "Marriage, beauty, vehicles, art" },
  { name: "Mercury", nameHi: "बुध", quality: "Business & Study", goodFor: "Business, writing, education, logic" },
  { name: "Moon", nameHi: "चंद्र", quality: "Travel & Peace", goodFor: "Travel, home, liquids, emotions" },
  { name: "Saturn", nameHi: "शनि", quality: "Hard Work", goodFor: "Labor, iron, legal matters, agriculture" },
  { name: "Jupiter", nameHi: "गुरु", quality: "Wisdom & Wealth", goodFor: "Wealth, education, guru worship, charity" },
  { name: "Mars", nameHi: "मंगल", quality: "Courage & Action", goodFor: "Surgery, sports, property disputes, machinery" }
];
const HORA_DAY_START = [0, 3, 6, 2, 5, 1, 4]; // Sun=0, Mon=3 (Moon), Tue=6 (Mars)...

export function getHoraSlots(sunrise, sunset, weekday) {
  const safeSunrise = (typeof sunrise === 'number' && !isNaN(sunrise)) ? sunrise : 6.0;
  const safeSunset = (typeof sunset === 'number' && !isNaN(sunset)) ? sunset : 18.0;
  const safeWeekday = (typeof weekday === 'number' && !isNaN(weekday)) ? Math.floor(weekday) % 7 : 0;

  const dayLength = safeSunset - safeSunrise;
  const dayPart = dayLength / 12;

  const nextSunrise = safeSunrise + 24;
  const nightLength = nextSunrise - safeSunset;
  const nightPart = nightLength / 12;

  const startIdx = HORA_DAY_START[safeWeekday] ?? HORA_DAY_START[0];

  const day = Array.from({ length: 12 }, (_, i) => {
    const planetIdx = (startIdx + i) % 7;
    return {
      hour: i + 1,
      start: (safeSunrise + i * dayPart) % 24,
      end: (safeSunrise + (i + 1) * dayPart) % 24,
      planet: HORA_PLANETS[planetIdx].name,
      planetHi: HORA_PLANETS[planetIdx].nameHi,
      goodFor: HORA_PLANETS[planetIdx].goodFor,
      quality: HORA_PLANETS[planetIdx].quality
    };
  });

  const night = Array.from({ length: 12 }, (_, i) => {
    const planetIdx = (startIdx + 12 + i) % 7;
    return {
      hour: i + 1,
      start: (safeSunset + i * nightPart) % 24,
      end: (safeSunset + (i + 1) * nightPart) % 24,
      planet: HORA_PLANETS[planetIdx].name,
      planetHi: HORA_PLANETS[planetIdx].nameHi,
      goodFor: HORA_PLANETS[planetIdx].goodFor,
      quality: HORA_PLANETS[planetIdx].quality
    };
  });

  return { day, night };
}

// ---- INAUSPICIOUS PERIODS (Rahu Kala, Yamaganda, Gulika) ----
const RAHU_SLOTS = [8, 2, 7, 5, 6, 4, 3]; // Sun=8th part, Mon=2nd part...
const YAMA_SLOTS = [5, 4, 3, 2, 1, 7, 6];
const GULIKA_SLOTS = [7, 6, 5, 4, 3, 2, 1];

export function getInauspiciousSlots(sunrise, sunset, weekday) {
  const safeSunrise = (typeof sunrise === 'number' && !isNaN(sunrise)) ? sunrise : 6.0;
  const safeSunset = (typeof sunset === 'number' && !isNaN(sunset)) ? sunset : 18.0;
  const safeWeekday = (typeof weekday === 'number' && !isNaN(weekday)) ? Math.floor(weekday) % 7 : 0;

  const slotLength = (safeSunset - safeSunrise) / 8;

  const getSlotTiming = (slots) => {
    const slot = slots[safeWeekday] ?? slots[0];
    return {
      start: (safeSunrise + slotLength * (slot - 1)) % 24,
      end: (safeSunrise + slotLength * slot) % 24,
      duration: slotLength
    };
  };

  return {
    rahu: getSlotTiming(RAHU_SLOTS),
    yamaganda: getSlotTiming(YAMA_SLOTS),
    gulika: getSlotTiming(GULIKA_SLOTS)
  };
}

// ---- ABHIJIT & BRAHMA MUHURAT ----
export function getAbhijitMuhuratTimes(sunrise, sunset) {
  const safeSunrise = (typeof sunrise === 'number' && !isNaN(sunrise)) ? sunrise : 6.0;
  const safeSunset = (typeof sunset === 'number' && !isNaN(sunset)) ? sunset : 18.0;

  const solarNoon = (safeSunrise + safeSunset) / 2;
  const ghati = 24 / 60; // 24 minutes in decimal hours
  return {
    start: (solarNoon - ghati) % 24,
    end: (solarNoon + ghati) % 24,
    duration: 0.8 // 48 minutes
  };
}

export function getBrahmaMuhuratTimes(sunrise) {
  const safeSunrise = (typeof sunrise === 'number' && !isNaN(sunrise)) ? sunrise : 6.0;
  return {
    start: (safeSunrise - 1.6) % 24, // 1 hour 36 minutes before sunrise
    end: (safeSunrise - 0.8) % 24,  // 48 minutes before sunrise
    duration: 0.8
  };
}

// ---- PANCHAKA CHECKER ----
export function getPanchakaDetails(date) {
  const jd = getJulianDate(date);
  const t = getCenturies(jd);
  const moonLon = getMoonLongitude(t);
  const ayanamsha = getAyanamsha(jd);
  const siderealMoon = normalize360(moonLon - ayanamsha);

  // Panchaka is when moon is in Dhanishtha (latter half), Shatabhisha, Purva Bhadrapada, Uttara Bhadrapada, Revati.
  // This corresponds exactly to Moon longitude between 300° (Aquarius 0°) and 360° (Pisces 30°).
  const isPanchakaActive = siderealMoon >= 300 && siderealMoon <= 360;

  // Panchaka type by start weekday (0=Sun, 1=Mon, ...)
  const weekday = date.getDay();
  const types = {
    0: { name: "Roga Panchaka", nameHi: "रोग पंचक", risk: "Avoid health concerns, marriages, and journeys." },
    1: { name: "Raja Panchaka", nameHi: "राज पंचक", risk: "Neutral/Favorable. Auspicious for construction and government jobs." },
    2: { name: "Agni Panchaka", nameHi: "अग्नि पंचक", risk: "Fire risk. Avoid roof repair, brickwork, or heating works." },
    3: { name: "Raja Panchaka", nameHi: "राज पंचक", risk: "Neutral/Favorable. Auspicious for construction and business." },
    4: { name: "Raja Panchaka", nameHi: "राज पंचक", risk: "Neutral/Favorable. Auspicious for business." },
    5: { name: "Mrityu Panchaka", nameHi: "मृत्यु पंचक", risk: "Death risk. Highly inauspicious. Avoid all critical work/travel." },
    6: { name: "Chora Panchaka", nameHi: "चोर पंचक", risk: "Theft risk. Avoid financial bookings, buying beds, or money transacting." }
  };

  return {
    active: isPanchakaActive,
    moonLongitude: siderealMoon,
    type: types[weekday].name,
    typeHi: types[weekday].nameHi,
    risk: types[weekday].risk
  };
}

// ---- LAGNA ASCENDANT CALCULATIONS ----
export function getLagnaTable(date, lat, lng, tzOffset) {
  const jd = getJulianDate(date);
  const t = getCenturies(jd);
  const sunLon = getSunLongitude(t).lon;
  const ayanamsha = getAyanamsha(jd);
  const siderealSun = normalize360(sunLon - ayanamsha);

  const panchang = getDailyPanchang(date, lat, lng, tzOffset);
  const sunrise = panchang.sunrise;

  const lagnaNames = [
    { en: "Aries", sa: "Mesha", hi: "मेष", symbol: "♈", nature: "Movable", element: "Fire" },
    { en: "Taurus", sa: "Vrishabha", hi: "वृषभ", symbol: "♉", nature: "Fixed", element: "Earth" },
    { en: "Gemini", sa: "Mithuna", hi: "मिथुन", symbol: "♊", nature: "Dual", element: "Air" },
    { en: "Cancer", sa: "Karka", hi: "कर्क", symbol: "♋", nature: "Movable", element: "Water" },
    { en: "Leo", sa: "Simha", hi: "सिंह", symbol: "♌", nature: "Fixed", element: "Fire" },
    { en: "Virgo", sa: "Kanya", hi: "कन्या", symbol: "♍", nature: "Dual", element: "Earth" },
    { en: "Libra", sa: "Tula", hi: "तुला", symbol: "♎", nature: "Movable", element: "Air" },
    { en: "Scorpio", sa: "Vrishchika", hi: "वृश्चिक", symbol: "♏", nature: "Fixed", element: "Water" },
    { en: "Sagittarius", sa: "Dhanu", hi: "धनु", symbol: "♐", nature: "Dual", element: "Fire" },
    { en: "Capricorn", sa: "Makara", hi: "मकर", symbol: "♑", nature: "Movable", element: "Earth" },
    { en: "Aquarius", sa: "Kumbha", hi: "कुंभ", symbol: "♒", nature: "Fixed", element: "Air" },
    { en: "Pisces", sa: "Meena", hi: "मीन", symbol: "♓", nature: "Dual", element: "Water" }
  ];

  // At sunrise, the Ascendant (Lagna) is equal to the Sun's longitude
  // The ascendant moves 360 degrees in 24 hours (~15 degrees per hour)
  const sunSign = Math.floor(siderealSun / 30) % 12;

  const lagnas = [];
  let currentStart = sunrise;

  for (let i = 0; i < 12; i++) {
    const lagnaIdx = (sunSign + i) % 12;
    // Calculate start and end times for each sign
    // The first lagna runs from sunrise until the sun sweeps to the boundary of the next sign.
    let duration = 2.0; // average 2 hours per lagna
    if (i === 0) {
      const degreesToNextSign = 30 - (siderealSun % 30);
      duration = degreesToNextSign / 15;
    }

    const end = currentStart + duration;

    lagnas.push({
      index: lagnaIdx,
      ...lagnaNames[lagnaIdx],
      start: currentStart % 24,
      end: end % 24,
      duration
    });

    currentStart = end;
  }

  return lagnas;
}

// ---- GOWRI PANCHANGAM ----
const GOWRI_DAY_ORDER = {
  0: ['Amrit', 'Maana', 'Dhaana', 'Shoola', 'Marana', 'Kaala', 'Rogam', 'Laabha'], // Sun
  1: ['Maana', 'Amrit', 'Rogam', 'Laabha', 'Shoola', 'Marana', 'Dhaana', 'Kaala'], // Mon
  2: ['Dhaana', 'Rogam', 'Shoola', 'Amrit', 'Laabha', 'Maana', 'Kaala', 'Marana'], // Tue
  3: ['Laabha', 'Shoola', 'Amrit', 'Marana', 'Kaala', 'Dhaana', 'Rogam', 'Maana'], // Wed
  4: ['Shoola', 'Laabha', 'Kaala', 'Rogam', 'Maana', 'Amrit', 'Marana', 'Dhaana'], // Thu
  5: ['Kaala', 'Marana', 'Laabha', 'Dhaana', 'Rogam', 'Shoola', 'Amrit', 'Maana'], // Fri
  6: ['Marana', 'Dhaana', 'Maana', 'Kaala', 'Amrit', 'Laabha', 'Shoola', 'Rogam']  // Sat
};

const GOWRI_INFO = {
  Amrit: { name: "Amrit", ta: "அமிர்த", quality: "Excellent", color: "bg-green-100 border-green-300 text-green-800" },
  Maana: { name: "Maana", ta: "பலம்", quality: "Good", color: "bg-emerald-50 border-emerald-300 text-emerald-800" },
  Dhaana: { name: "Dhaana", ta: "தனம்", quality: "Average", color: "bg-yellow-50 border-yellow-350 text-yellow-800" },
  Laabha: { name: "Laabha", ta: "லாபம்", quality: "Good", color: "bg-blue-100 border-blue-300 text-blue-800" },
  Shoola: { name: "Shoola", ta: "சூலம்", quality: "Bad", color: "bg-orange-100 border-orange-300 text-orange-850" },
  Marana: { name: "Marana", ta: "மரணம்", quality: "Very Bad", color: "bg-red-150 border-red-300 text-red-900" },
  Kaala: { name: "Kaala", ta: "கால", quality: "Inauspicious", color: "bg-neutral-200 border-neutral-350 text-neutral-900" },
  Rogam: { name: "Rogam", ta: "நோய்", quality: "Avoid", color: "bg-red-100 border-red-300 text-red-800" }
};

export function getGowriPanchangam(sunrise, sunset, weekday) {
  const safeSunrise = (typeof sunrise === 'number' && !isNaN(sunrise)) ? sunrise : 6.0;
  const safeSunset = (typeof sunset === 'number' && !isNaN(sunset)) ? sunset : 18.0;
  const safeWeekday = (typeof weekday === 'number' && !isNaN(weekday)) ? Math.floor(weekday) % 7 : 0;

  const slotLength = (safeSunset - safeSunrise) / 8;
  const seq = GOWRI_DAY_ORDER[safeWeekday] || GOWRI_DAY_ORDER[0];

  return seq.map((name, i) => {
    const start = safeSunrise + slotLength * i;
    const end = safeSunrise + slotLength * (i + 1);
    return {
      name,
      ...GOWRI_INFO[name],
      start: start % 24,
      end: end % 24,
      duration: slotLength
    };
  });
}

// ---- JAIN PACHCHAKKHAN ----
export function getJainPachchakkhan(sunrise, sunset) {
  const safeSunrise = (typeof sunrise === 'number' && !isNaN(sunrise)) ? sunrise : 6.0;
  const safeSunset = (typeof sunset === 'number' && !isNaN(sunset)) ? sunset : 18.0;

  const ghati = 24 / 60; // 24 minutes

  return [
    { type: "Navkarshi", timing: "48 minutes after sunrise", start: safeSunrise, end: (safeSunrise + 2 * ghati) % 24, vow: "Take food or water only after reciting Navkar Mantra twice after 48 minutes of sunrise." },
    { type: "Poriisi", timing: "3 hours after sunrise", start: safeSunrise, end: (safeSunrise + 3.0) % 24, vow: "Fasting vow up to the first quarter (3 hours) of the day." },
    { type: "Sadh Poriisi", timing: "4.5 hours after sunrise", start: safeSunrise, end: (safeSunrise + 4.5) % 24, vow: "Fasting vow up to 4.5 hours after sunrise." },
    { type: "Purimuddh", timing: "Sunset time (evening pratikraman)", start: (safeSunset - 1.5) % 24, end: safeSunset % 24, vow: "Fasting vow up to sunset. No eating after sunset." },
    { type: "Avaddh", timing: "48 minutes before sunset", start: (safeSunset - 2 * ghati) % 24, end: safeSunset % 24, vow: "Vow of stopping all food/water intake 48 minutes before sunset." }
  ];
}

// ---- AUSPICIOUS YOGAS CHECKER ----
export function getAuspiciousYogas(date, tithiName, nakshatraName) {
  const weekday = date.getDay(); // 0=Sun, 1=Mon, ...
  const yogas = [];

  // 1. Amrit Siddhi Combinations
  const amritCombos = [
    { day: 0, nak: "Hasta" },
    { day: 1, nak: "Mrigashirsha" },
    { day: 2, nak: "Ashwini" },
    { day: 3, nak: "Anuradha" },
    { day: 4, nak: "Pushya" },
    { day: 5, nak: "Revati" },
    { day: 6, nak: "Rohini" }
  ];

  const hasAmrit = amritCombos.some(c => c.day === weekday && nakshatraName.includes(c.nak));
  if (hasAmrit) {
    yogas.push({
      id: "amrit_siddhi",
      name: "Amrit Siddhi Yoga",
      nameHi: "अमृत सिद्धि योग",
      significance: "Highly auspicious for travel, business deals, starting new work, and purchasing gold.",
      bestFor: "Travel & Business Transactions"
    });
  }

  // 2. Sarvartha Siddhi Combinations
  const sarvarthaCombos = [
    { day: 0, naks: ["Hasta", "Mula", "Uttara Phalguni", "Uttara Ashadha", "Uttara Bhadrapada", "Pushya"] },
    { day: 1, naks: ["Rohini", "Mrigashirsha", "Anuradha", "Pushya", "Shravana"] },
    { day: 2, naks: ["Ashwini", "Krittika", "Aslesha", "Uttara Bhadrapada"] },
    { day: 3, naks: ["Rohini", "Anuradha", "Hasta", "Krittika", "Mrigashirsha"] },
    { day: 4, naks: ["Pushya", "Anuradha", "Revati", "Punarvasu"] },
    { day: 5, naks: ["Revati", "Anuradha", "Ashwini", "Punarvasu", "Shravana"] },
    { day: 6, naks: ["Rohini", "Swati", "Hasta", "Anuradha"] }
  ];

  const hasSarvartha = sarvarthaCombos.some(c => c.day === weekday && c.naks.some(n => nakshatraName.includes(n)));
  if (hasSarvartha) {
    yogas.push({
      id: "sarvartha_siddhi",
      name: "Sarvartha Siddhi Yoga",
      nameHi: "सर्वार्थ सिद्धि योग",
      significance: "Fulfills all desires. Excellent for entering new contracts, job joining, and buying property.",
      bestFor: "Buying Property, Contracts & Job Joining"
    });
  }

  // 3. Ravi Yoga
  const raviCombos = [
    { day: 0, naks: ["Hasta", "Rohini"] },
    { day: 1, naks: ["Shravana", "Mrigashirsha"] }
  ];
  const hasRavi = raviCombos.some(c => c.day === weekday && c.naks.some(n => nakshatraName.includes(n))) || (weekday === 4 && nakshatraName.includes("Pushya"));
  if (hasRavi) {
    yogas.push({
      id: "ravi_yoga",
      name: "Ravi Yoga",
      nameHi: "रवि योग",
      significance: "Sun power shields against bad planetary influences. Good for starting health treatments.",
      bestFor: "Health treatments, education"
    });
  }

  // 4. Dwipushkar / Tripushkar
  // Dwipushkar: formed on (Sunday, Tuesday, Saturday) + (Dwitiya, Saptami, Dwadashi) + (Mrigashirsha, Chitra, Dhanishtha)
  const isDwiDay = [0, 2, 6].includes(weekday);
  const isDwiTithi = tithiName.includes("Dwitiya") || tithiName.includes("Saptami") || tithiName.includes("Dwadashi");
  const isDwiNak = nakshatraName.includes("Mrigashirsha") || nakshatraName.includes("Chitra") || nakshatraName.includes("Dhanishta");
  if (isDwiDay && isDwiTithi && isDwiNak) {
    yogas.push({
      id: "dwipushkar",
      name: "Dwipushkar Yoga",
      nameHi: "द्विपुष्कर योग",
      significance: "Doubles the impact of actions. Excellent for profit, investments, and acquiring wealth.",
      bestFor: "Investments & Gold Purchase"
    });
  }

  return yogas;
}

// ---- MUHURAT SCORER ----
export function calculateMuhuratScore({ tithi, nakshatra, lagna, yoga, weekday, hasRahuKaal, hasBhadra }) {
  let score = 0;

  // 1. Tithi (20 points)
  if (AUSPICIOUS_TITHIS.includes(tithi)) {
    score += 20;
  } else if (tithi === 4 || tithi === 9 || tithi === 14) {
    score += 5; // Rikta tithis (less points)
  } else {
    score += 12;
  }

  // 2. Nakshatra (20 points)
  if (AUSPICIOUS_NAKSHATRAS_MARRIAGE.includes(nakshatra)) {
    score += 20;
  } else {
    score += 10;
  }

  // 3. Lagna (20 points)
  if (AUSPICIOUS_LAGNAS.includes(lagna)) {
    score += 20;
  } else {
    score += 10;
  }

  // 4. Yoga (20 points)
  if (AUSPICIOUS_YOGAS.includes(yoga)) {
    score += 20;
  } else {
    score += 10;
  }

  // 5. Inauspicious Avoidance (20 points)
  if (!hasRahuKaal) score += 10;
  if (!hasBhadra) score += 10;

  return score;
}

export const getScoreBadgeColor = (score) => {
  if (score >= 80) return "bg-[var(--excellent)] text-white";
  if (score >= 60) return "bg-[var(--good)] text-white";
  if (score >= 40) return "bg-[var(--average)] text-white";
  return "bg-[var(--avoid)] text-white";
};
