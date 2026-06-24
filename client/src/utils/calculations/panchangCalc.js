import {
  getJulianDate,
  getCenturies,
  getAyanamsha,
  getSunLongitude,
  getMoonLongitude,
  getSunriseSunset,
  getMoonriseMoonset,
  getPlanetaryPositions,
  normalize360,
  d2r,
  r2d
} from "./astroEngine.js";

// List of Names in English and Hindi
export const tithiNames = [
  { en: "Pratipada", hi: "प्रतिपदा" },
  { en: "Dwitiya", hi: "द्वितीया" },
  { en: "Tritiya", hi: "तृतीया" },
  { en: "Chaturthi", hi: "चतुर्थी" },
  { en: "Panchami", hi: "पंचमी" },
  { en: "Shashti", hi: "षष्ठी" },
  { en: "Saptami", hi: "सप्तमी" },
  { en: "Ashtami", hi: "अष्टमी" },
  { en: "Navami", hi: "नवमी" },
  { en: "Dashami", hi: "दशमी" },
  { en: "Ekadashi", hi: "एकादशी" },
  { en: "Dwadashi", hi: "द्वादशी" },
  { en: "Trayodashi", hi: "त्रयोदशी" },
  { en: "Chaturdashi", hi: "चतुर्दशी" },
  { en: "Purnima", hi: "पूर्णिमा" }, // 15
  { en: "Pratipada", hi: "प्रतिपदा" },
  { en: "Dwitiya", hi: "द्वितीया" },
  { en: "Tritiya", hi: "तृतीया" },
  { en: "Chaturthi", hi: "चतुर्थी" },
  { en: "Panchami", hi: "पंचमी" },
  { en: "Shashti", hi: "षष्ठी" },
  { en: "Saptami", hi: "सप्तमी" },
  { en: "Ashtami", hi: "अष्टमी" },
  { en: "Navami", hi: "नवमी" },
  { en: "Dashami", hi: "दशमी" },
  { en: "Ekadashi", hi: "एकादशी" },
  { en: "Dwadashi", hi: "द्वादशी" },
  { en: "Trayodashi", hi: "त्रयोदशी" },
  { en: "Chaturdashi", hi: "चतुर्दशी" },
  { en: "Amavasya", hi: "अमावस्या" } // 30
];

export const nakshatraNames = [
  { en: "Ashwini", hi: "अश्विनी" }, { en: "Bharani", hi: "भरणी" }, { en: "Krittika", hi: "कृत्तिका" },
  { en: "Rohini", hi: "रोहिणी" }, { en: "Mrigashirsha", hi: "मृगशिरा" }, { en: "Ardra", hi: "आर्द्रा" },
  { en: "Punarvasu", hi: "पुनर्वसु" }, { en: "Pushya", hi: "पुष्य" }, { en: "Ashlesha", hi: "आश्लेषा" },
  { en: "Magha", hi: "मघा" }, { en: "Purva Phalguni", hi: "पूर्वाफाल्गुनी" }, { en: "Uttara Phalguni", hi: "उत्तराफाल्गुनी" },
  { en: "Hasta", hi: "हस्त" }, { en: "Chitra", hi: "चित्रा" }, { en: "Swati", hi: "स्वाती" },
  { en: "Vishakha", hi: "विशाखा" }, { en: "Anuradha", hi: "अनुराधा" }, { en: "Jyeshtha", hi: "ज्येष्ठा" },
  { en: "Mula", hi: "मूल" }, { en: "Purva Ashadha", hi: "पूर्वाषाढ़ा" }, { en: "Uttara Ashadha", hi: "उत्तराषाढ़ा" },
  { en: "Shravana", hi: "श्रवण" }, { en: "Dhanishta", hi: "धनिष्ठा" }, { en: "Shatabhisha", hi: "शतभिषा" },
  { en: "Purva Bhadrapada", hi: "पूर्वाभाद्रपद" }, { en: "Uttara Bhadrapada", hi: "उत्तराभाद्रपद" }, { en: "Revati", hi: "रेवती" }
];

export const yogaNames = [
  { en: "Vishkumbha", hi: "विष्कम्भ" }, { en: "Preeti", hi: "प्रीति" }, { en: "Ayushman", hi: "आयुष्मान" },
  { en: "Saubhagya", hi: "सौभाग्य" }, { en: "Shobhana", hi: "शोभन" }, { en: "Atiganda", hi: "अतिगण्ड" },
  { en: "Sukarma", hi: "सुकर्मा" }, { en: "Dhriti", hi: "धृति" }, { en: "Shoola", hi: "शूल" },
  { en: "Ganda", hi: "गण्ड" }, { en: "Vriddhi", hi: "वृद्धि" }, { en: "Dhruva", hi: "ध्रुव" },
  { en: "Vyaghata", hi: "व्याघात" }, { en: "Harshana", hi: "हर्षण" }, { en: "Vajra", hi: "वज्र" },
  { en: "Siddhi", hi: "सिद्धि" }, { en: "Vyatipata", hi: "व्यतिपात" }, { en: "Variyan", hi: "वरीयान" },
  { en: "Parigha", hi: "परिघ" }, { en: "Shiva", hi: "शिव" }, { en: "Siddha", hi: "सिद्ध" },
  { en: "Sadhya", hi: "साध्य" }, { en: "Shubha", hi: "शुभ" }, { en: "Shukla", hi: "शुक्ल" },
  { en: "Brahma", hi: "ब्रह्म" }, { en: "Indra", hi: "इन्द्र" }, { en: "Vaidhriti", hi: "वैधृति" }
];

export const karanaNames = [
  { en: "Bava", hi: "बव" }, { en: "Balava", hi: "बालव" }, { en: "Kaulava", hi: "कौलव" },
  { en: "Taitila", hi: "तैतिल" }, { en: "Gara", hi: "गर" }, { en: "Vanija", hi: "वणिज" },
  { en: "Vishti (Bhadra)", hi: "विष्टि (भद्रा)" }, { en: "Shakuni", hi: "शकुनि" },
  { en: "Chatushpada", hi: "चतुष्पद" }, { en: "Naga", hi: "नाग" }, { en: "Kinstughna", hi: "किस्तुघ्न" }
];

export const monthNames = [
  { en: "Chaitra", hi: "चैत्र" }, { en: "Vaisakha", hi: "वैशाख" }, { en: "Jyeshtha", hi: "ज्येष्ठ" },
  { en: "Ashadha", hi: "आषाढ़" }, { en: "Shravana", hi: "श्रावण" }, { en: "Bhadrapada", hi: "भाद्रपद" },
  { en: "Ashvina", hi: "अश्विन" }, { en: "Kartika", hi: "कार्तिक" }, { en: "Margashirsha", hi: "मार्गशीर्ष" },
  { en: "Pausha", hi: "पौष" }, { en: "Magha", hi: "माघ" }, { en: "Phalguna", hi: "फाल्गुन" }
];

export const weekdayNames = [
  { en: "Ravivara (Sunday)", hi: "रविवार" },
  { en: "Somavara (Monday)", hi: "सोमवार" },
  { en: "Mangalavara (Tuesday)", hi: "मंगलवार" },
  { en: "Budhavara (Wednesday)", hi: "बुधवार" },
  { en: "Guruvara (Thursday)", hi: "गुरुवार" },
  { en: "Shukravara (Friday)", hi: "शुक्रवार" },
  { en: "Shanivara (Saturday)", hi: "शनिवार" }
];

// Helper: Format decimal hours (e.g. 6.25 -> "06:15 AM/PM")
export function formatDecimalHours(decimalHours, is24h = false) {
  if (decimalHours === null || decimalHours === undefined) return "--:--";
  let h = Math.floor(decimalHours);
  let m = Math.floor((decimalHours - h) * 60);
  let s = Math.floor(((decimalHours - h) * 60 - m) * 60);
  
  if (m >= 60) {
    h += 1;
    m -= 60;
  }
  h = h % 24;
  
  if (is24h) {
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  }
  
  const ampm = h >= 12 ? 'PM' : 'AM';
  let h12 = h % 12;
  if (h12 === 0) h12 = 12;
  return `${h12.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')} ${ampm}`;
}

// Calculate Sunrise and Sunset times
export function getSunrise(lat, lng, date, tzOffset) {
  const times = getSunriseSunset(date, lat, lng, tzOffset);
  return times.rise;
}

export function getSunset(lat, lng, date, tzOffset) {
  const times = getSunriseSunset(date, lat, lng, tzOffset);
  return times.set;
}

// Calculate Moonrise and Moonset times
export function getMoonrise(lat, lng, date, tzOffset) {
  const times = getMoonriseMoonset(date, lat, lng, tzOffset);
  return times.rise;
}

export function getMoonset(lat, lng, date, tzOffset) {
  const times = getMoonriseMoonset(date, lat, lng, tzOffset);
  return times.set;
}

// Calculate Tithi at a given time
export function getTithiValue(jd) {
  const t = getCenturies(jd);
  const sunLon = getSunLongitude(t).lon;
  const moonLon = getMoonLongitude(t);
  
  // Angle diff (Moon - Sun) normalized
  const diff = normalize360(moonLon - sunLon);
  const value = diff / 12;
  const tithiNum = Math.floor(value) + 1; // 1 to 30
  
  return {
    num: tithiNum > 30 ? 30 : tithiNum,
    fraction: value % 1,
    diff
  };
}

// Search for boundary crossing of Tithi, Nakshatra, or Yoga to find end time
function findEndTime(startDate, lat, lng, tzOffset, getValueFn, targetBoundary) {
  let lowTime = 0; // Hours from start of day (sunrise or 00:00)
  let highTime = 30; // Max search window 30 hours
  let currentVal = getValueFn(startDate, lowTime, lat, lng, tzOffset);
  
  // Linear search in 30-minute intervals first to narrow down boundary
  let found = false;
  let prevHour = 0;
  let prevVal = currentVal;
  
  for (let h = 0.5; h <= 30; h += 0.5) {
    const val = getValueFn(startDate, h, lat, lng, tzOffset);
    if (Math.floor(val) !== Math.floor(prevVal)) {
      // Boundary crossed
      lowTime = prevHour;
      highTime = h;
      found = true;
      break;
    }
    prevHour = h;
    prevVal = val;
  }
  
  if (!found) return null;
  
  // Bisection search for precise boundary crossing
  for (let iter = 0; iter < 10; iter++) {
    const mid = (lowTime + highTime) / 2;
    const val = getValueFn(startDate, mid, lat, lng, tzOffset);
    if (Math.floor(val) === Math.floor(prevVal)) {
      lowTime = mid;
    } else {
      highTime = mid;
    }
  }
  
  return (lowTime + highTime) / 2; // Hours relative to starting date/time
}

export function getTithi(date, lat, lng, tzOffset) {
  const baseDate = new Date(date);
  baseDate.setHours(0, 0, 0, 0); // Start of day
  const baseJd = getJulianDate(baseDate);
  const tithiInfo = getTithiValue(baseJd);
  
  const getTithiFloatVal = (d, h) => {
    const searchDate = new Date(d.getTime() + h * 3600 * 1000);
    const jd = getJulianDate(searchDate);
    const t = getCenturies(jd);
    const s = getSunLongitude(t).lon;
    const m = getMoonLongitude(t);
    return normalize360(m - s) / 12;
  };
  
  const relEndTime = findEndTime(baseDate, lat, lng, tzOffset, getTithiFloatVal);
  
  let endStr = "Full Day";
  let endDecimal = null;
  if (relEndTime !== null) {
    endDecimal = relEndTime;
    endStr = formatDecimalHours(relEndTime);
  }
  
  const index = tithiInfo.num - 1;
  const name = tithiNames[index].en;
  const nameHi = tithiNames[index].hi;
  const paksha = tithiInfo.num <= 15 ? "Shukla" : "Krishna";
  const pakshaHi = tithiInfo.num <= 15 ? "शुक्ल पक्ष" : "कृष्ण पक्ष";
  
  return {
    num: tithiInfo.num,
    name,
    nameHi,
    paksha,
    pakshaHi,
    endTime: endStr,
    endDecimal
  };
}

// Calculate Nakshatra at a given Julian Date
export function getNakshatraValue(jd) {
  const t = getCenturies(jd);
  const moonLon = getMoonLongitude(t);
  const ayanamsha = getAyanamsha(jd);
  const siderealMoon = normalize360(moonLon - ayanamsha);
  
  const value = siderealMoon / (360 / 27);
  const nakNum = Math.floor(value) + 1;
  const pada = Math.floor((siderealMoon % (360 / 27)) / (360 / 108)) + 1; // 4 Padas per Nakshatra
  
  return {
    num: nakNum > 27 ? 27 : nakNum,
    pada,
    fraction: value % 1
  };
}

export function getNakshatra(date, lat, lng, tzOffset) {
  const baseDate = new Date(date);
  baseDate.setHours(0, 0, 0, 0);
  const baseJd = getJulianDate(baseDate);
  const nakInfo = getNakshatraValue(baseJd);
  
  const getNakFloatVal = (d, h) => {
    const searchDate = new Date(d.getTime() + h * 3600 * 1000);
    const jd = getJulianDate(searchDate);
    const t = getCenturies(jd);
    const m = getMoonLongitude(t);
    const aya = getAyanamsha(jd);
    return normalize360(m - aya) / (360 / 27);
  };
  
  const relEndTime = findEndTime(baseDate, lat, lng, tzOffset, getNakFloatVal);
  let endStr = "Full Day";
  let endDecimal = null;
  if (relEndTime !== null) {
    endDecimal = relEndTime;
    endStr = formatDecimalHours(relEndTime);
  }
  
  const index = nakInfo.num - 1;
  return {
    num: nakInfo.num,
    name: nakshatraNames[index].en,
    nameHi: nakshatraNames[index].hi,
    pada: nakInfo.pada,
    endTime: endStr,
    endDecimal
  };
}

// Calculate Yoga at a given Julian Date
export function getYogaValue(jd) {
  const t = getCenturies(jd);
  const sunLon = getSunLongitude(t).lon;
  const moonLon = getMoonLongitude(t);
  const ayanamsha = getAyanamsha(jd);
  
  const siderealSun = normalize360(sunLon - ayanamsha);
  const siderealMoon = normalize360(moonLon - ayanamsha);
  
  const total = normalize360(siderealSun + siderealMoon);
  const value = total / (360 / 27);
  const yogaNum = Math.floor(value) + 1;
  
  return {
    num: yogaNum > 27 ? 27 : yogaNum,
    fraction: value % 1
  };
}

export function getYoga(date, lat, lng, tzOffset) {
  const baseDate = new Date(date);
  baseDate.setHours(0, 0, 0, 0);
  const baseJd = getJulianDate(baseDate);
  const yogaInfo = getYogaValue(baseJd);
  
  const getYogaFloatVal = (d, h) => {
    const searchDate = new Date(d.getTime() + h * 3600 * 1000);
    const jd = getJulianDate(searchDate);
    const t = getCenturies(jd);
    const s = getSunLongitude(t).lon;
    const m = getMoonLongitude(t);
    const aya = getAyanamsha(jd);
    const ss = normalize360(s - aya);
    const sm = normalize360(m - aya);
    return normalize360(ss + sm) / (360 / 27);
  };
  
  const relEndTime = findEndTime(baseDate, lat, lng, tzOffset, getYogaFloatVal);
  let endStr = "Full Day";
  let endDecimal = null;
  if (relEndTime !== null) {
    endDecimal = relEndTime;
    endStr = formatDecimalHours(relEndTime);
  }
  
  const index = yogaInfo.num - 1;
  return {
    num: yogaInfo.num,
    name: yogaNames[index].en,
    nameHi: yogaNames[index].hi,
    endTime: endStr,
    endDecimal
  };
}

// Calculate Karana
export function getKarana(date) {
  const jd = getJulianDate(date);
  const tithiInfo = getTithiValue(jd);
  
  // Karana is half-tithi (6 degrees division)
  // Index from 0 to 59
  const karanaIndex = Math.floor(tithiInfo.diff / 6);
  
  let name = "";
  let nameHi = "";
  let num = 0;
  
  if (karanaIndex === 0) {
    num = 11; // Kinstughna
  } else if (karanaIndex >= 57) {
    num = karanaIndex - 50; // Shakuni (57), Chatushpada (58), Naga (59)
  } else {
    num = ((karanaIndex - 1) % 7) + 1; // Bava to Vishti repeating
  }
  
  // Karana index mapping:
  // 1=Bava, 2=Balava, 3=Kaulava, 4=Taitila, 5=Gara, 6=Vanija, 7=Vishti
  // 8=Shakuni, 9=Chatushpada, 10=Naga, 11=Kinstughna
  const kInfo = karanaNames[num - 1];
  return {
    num,
    name: kInfo.en,
    nameHi: kInfo.hi
  };
}

// Rahu Kaal, Yamaganda, Gulika Kaal (based on Sunrise & Sunset and weekday)
export function getRahuKaal(sunrise, sunset, weekday) {
  const length = sunset - sunrise;
  const part = length / 8;
  
  // Weekday mapping (0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday)
  // Part slots (1-indexed)
  const slots = [8, 2, 7, 5, 6, 4, 3]; // Sun, Mon, Tue, Wed, Thu, Fri, Sat
  const activeSlot = slots[weekday];
  
  const start = sunrise + (activeSlot - 1) * part;
  const end = sunrise + activeSlot * part;
  
  return { start, end, label: `Part ${activeSlot}` };
}

export function getYamaganda(sunrise, sunset, weekday) {
  const length = sunset - sunrise;
  const part = length / 8;
  
  // Weekday mapping for Yamaganda:
  const slots = [5, 4, 3, 2, 1, 7, 6]; // Sun, Mon, Tue, Wed, Thu, Fri, Sat
  const activeSlot = slots[weekday];
  
  const start = sunrise + (activeSlot - 1) * part;
  const end = sunrise + activeSlot * part;
  
  return { start, end };
}

export function getGulikaKaal(sunrise, sunset, weekday) {
  const length = sunset - sunrise;
  const part = length / 8;
  
  // Weekday mapping for Gulika:
  const slots = [7, 6, 5, 4, 3, 2, 1]; // Sun, Mon, Tue, Wed, Thu, Fri, Sat
  const activeSlot = slots[weekday];
  
  const start = sunrise + (activeSlot - 1) * part;
  const end = sunrise + activeSlot * part;
  
  return { start, end };
}

// Abhijit Muhurta (Solar noon midpoint)
export function getAbhijitMuhurta(sunrise, sunset) {
  const solarNoon = (sunrise + sunset) / 2;
  const dayLength = sunset - sunrise;
  
  // Abhijit duration is 1/15th of day length (approx 48 mins)
  const duration = dayLength / 15;
  const start = solarNoon - duration / 2;
  const end = solarNoon + duration / 2;
  
  return { start, end };
}

// Choghadiya Table Calculations
export function getChoghadiya(sunrise, sunset, weekday) {
  const dayLength = sunset - sunrise;
  const dayPart = dayLength / 8;
  
  // Choghadiya Names: Amrit (Good), Shubh (Good), Labh (Good), Char (Neutral), Rog (Bad), Kaal (Bad), Udveg (Bad)
  // Returns list of 8 periods for day
  const choghadiyaInfo = {
    Amrit: { type: "Good", color: "bg-green-100 dark:bg-green-900 border-green-300 dark:border-green-800 text-green-800 dark:text-green-200", hi: "अमृत" },
    Shubh: { type: "Good", color: "bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-900 text-green-700 dark:text-green-300", hi: "शुभ" },
    Labh:  { type: "Good", color: "bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300", hi: "लाभ" },
    Char:  { type: "Neutral", color: "bg-yellow-50 dark:bg-yellow-950 border-yellow-200 dark:border-yellow-900 text-yellow-700 dark:text-yellow-300", hi: "चर" },
    Rog:   { type: "Bad", color: "bg-orange-50 dark:bg-orange-950 border-orange-200 dark:border-orange-900 text-orange-700 dark:text-orange-300", hi: "रोग" },
    Kaal:  { type: "Bad", color: "bg-red-100 dark:bg-red-950 border-red-200 dark:border-red-900 text-red-800 dark:text-red-200", hi: "काल" },
    Udveg: { type: "Bad", color: "bg-red-50 dark:bg-red-950 border-red-100 dark:border-red-900 text-red-700 dark:text-red-300", hi: "उद्वेग" }
  };
  
  // Day Sequences for each weekday (0=Sun, 1=Mon, ..., 6=Sat)
  const daySequences = [
    ["Udveg", "Char", "Labh", "Amrit", "Kaal", "Shubh", "Rog", "Udveg"], // Sun
    ["Amrit", "Kaal", "Shubh", "Rog", "Udveg", "Char", "Labh", "Amrit"], // Mon
    ["Rog", "Udveg", "Char", "Labh", "Amrit", "Kaal", "Shubh", "Rog"],   // Tue
    ["Char", "Labh", "Amrit", "Kaal", "Shubh", "Rog", "Udveg", "Char"],   // Wed
    ["Shubh", "Rog", "Udveg", "Char", "Labh", "Amrit", "Kaal", "Shubh"], // Thu
    ["Char", "Labh", "Amrit", "Kaal", "Shubh", "Rog", "Udveg", "Char"],   // Fri (Wait, Fri starts with Char/Chal)
    ["Kaal", "Shubh", "Rog", "Udveg", "Char", "Labh", "Amrit", "Kaal"]    // Sat
  ];
  
  // Night Sequences
  const nightSequences = [
    ["Shubh", "Amrit", "Char", "Rog", "Kaal", "Labh", "Udveg", "Shubh"], // Sun night
    ["Char", "Rog", "Kaal", "Labh", "Udveg", "Shubh", "Amrit", "Char"],   // Mon night
    ["Kaal", "Labh", "Udveg", "Shubh", "Amrit", "Char", "Rog", "Kaal"],   // Tue night
    ["Udveg", "Shubh", "Amrit", "Char", "Rog", "Kaal", "Labh", "Udveg"], // Wed night
    ["Amrit", "Char", "Rog", "Kaal", "Labh", "Udveg", "Shubh", "Amrit"], // Thu night
    ["Rog", "Kaal", "Labh", "Udveg", "Shubh", "Amrit", "Char", "Rog"],   // Fri night
    ["Labh", "Udveg", "Shubh", "Amrit", "Char", "Rog", "Kaal", "Labh"]    // Sat night
  ];
  
  const daySeq = daySequences[weekday];
  const dayChoghadiya = daySeq.map((name, i) => {
    const start = sunrise + i * dayPart;
    const end = sunrise + (i + 1) * dayPart;
    return {
      name,
      hindiName: choghadiyaInfo[name].hi,
      start,
      end,
      type: choghadiyaInfo[name].type,
      color: choghadiyaInfo[name].color
    };
  });
  
  // Night is sunset to next sunrise (approx. sunrise + 24)
  const nextSunrise = sunrise + 24;
  const nightLength = nextSunrise - sunset;
  const nightPart = nightLength / 8;
  const nightSeq = nightSequences[weekday];
  const nightChoghadiya = nightSeq.map((name, i) => {
    const start = sunset + i * nightPart;
    const end = sunset + (i + 1) * nightPart;
    return {
      name,
      hindiName: choghadiyaInfo[name].hi,
      start: start % 24,
      end: end % 24,
      type: choghadiyaInfo[name].type,
      color: choghadiyaInfo[name].color
    };
  });
  
  return { day: dayChoghadiya, night: nightChoghadiya };
}

// Today's Hora (Planetary Hours)
export function getHora(sunrise, sunset, weekday) {
  const dayLength = sunset - sunrise;
  const dayPart = dayLength / 12;
  
  const nextSunrise = sunrise + 24;
  const nightLength = nextSunrise - sunset;
  const nightPart = nightLength / 12;
  
  // Planets order by decreasing orbital speed: Sun, Venus, Mercury, Moon, Saturn, Jupiter, Mars
  // (In Hora sequence: Sun, Venus, Mercury, Moon, Saturn, Jupiter, Mars, and it loops)
  // Order of planets in Horas: 1. Sun (Surya), 2. Venus (Shukra), 3. Mercury (Budha), 4. Moon (Chandra), 5. Saturn (Shani), 6. Jupiter (Guru), 7. Mars (Mangal)
  const planets = [
    { name: "Surya (Sun)", nameHi: "सूर्य", planet: "Sun" },
    { name: "Shukra (Venus)", nameHi: "शुक्र", planet: "Venus" },
    { name: "Budha (Mercury)", nameHi: "बुध", planet: "Mercury" },
    { name: "Chandra (Moon)", nameHi: "चन्द्र", planet: "Moon" },
    { name: "Shani (Saturn)", nameHi: "शनि", planet: "Saturn" },
    { name: "Guru (Jupiter)", nameHi: "गुरु", planet: "Jupiter" },
    { name: "Mangal (Mars)", nameHi: "मंगल", planet: "Mars" }
  ];
  
  // Weekday starting planet index
  // 0=Sun (Index 0), 1=Mon (Index 3 - Moon), 2=Tue (Index 6 - Mars), 3=Wed (Index 2 - Mercury), 4=Thu (Index 5 - Jupiter), 5=Fri (Index 1 - Venus), 6=Sat (Index 4 - Saturn)
  const weekdayStarts = [0, 3, 6, 2, 5, 1, 4];
  const startIdx = weekdayStarts[weekday];
  
  const dayHoras = [];
  for (let i = 0; i < 12; i++) {
    const planetIdx = (startIdx + i) % 7;
    dayHoras.push({
      hour: i + 1,
      start: sunrise + i * dayPart,
      end: sunrise + (i + 1) * dayPart,
      ruler: planets[planetIdx].name,
      rulerHi: planets[planetIdx].nameHi
    });
  }
  
  const nightHoras = [];
  // Night Hora starts after 12 day Horas, so index is offset by 12
  for (let i = 0; i < 12; i++) {
    const planetIdx = (startIdx + 12 + i) % 7;
    nightHoras.push({
      hour: i + 1,
      start: (sunset + i * nightPart) % 24,
      end: (sunset + (i + 1) * nightPart) % 24,
      ruler: planets[planetIdx].name,
      rulerHi: planets[planetIdx].nameHi
    });
  }
  
  return { day: dayHoras, night: nightHoras };
}

// Convert Gregorian Date to Hindu Calendar parameters (Vikram & Shaka Samvat, Hindu Month, Paksha)
export function convertToHinduCalendar(date) {
  const year = date.getFullYear();
  const jd = getJulianDate(date);
  const tithiInfo = getTithiValue(jd);
  
  // Vikram Samvat is Gregorian Year + 57 (approx)
  // Shaka Samvat is Gregorian Year - 78 (approx)
  // Samvat shifts around Chaitra Pratipada (Mid-March/April)
  // Let's approximate the Month name by calculating the Sun's sidereal position (Sankranti)
  const t = getCenturies(jd);
  const sunLon = getSunLongitude(t).lon;
  const ayanamsha = getAyanamsha(jd);
  const siderealSun = normalize360(sunLon - ayanamsha);
  
  // Sun sign determines the Solar Month (and lunar month is named after the solar transition)
  // 0 = Mesha (Aries) -> Chaitra
  // 1 = Vrishabha (Taurus) -> Vaisakha, etc.
  const monthIdx = Math.floor(siderealSun / 30) % 12;
  const currentMonth = monthNames[monthIdx];
  
  const vikramSamvat = year + 57 + (monthIdx >= 11 || (monthIdx === 0 && tithiInfo.num >= 1) ? 0 : -1);
  const shakaSamvat = year - 78 - (monthIdx < 2 || (monthIdx === 2 && tithiInfo.num < 15) ? 1 : 0);
  
  const paksha = tithiInfo.num <= 15 ? "Shukla" : "Krishna";
  const pakshaHi = tithiInfo.num <= 15 ? "शुक्ल पक्ष" : "कृष्ण पक्ष";
  
  return {
    vikramSamvat,
    shakaSamvat,
    month: currentMonth.en,
    monthHi: currentMonth.hi,
    paksha,
    pakshaHi,
    monthIndex: monthIdx
  };
}

// Main daily panchang compiler
export function getDailyPanchang(date, lat, lng, tzOffset) {
  const localDate = new Date(date);
  const weekday = localDate.getDay(); // 0 = Sun, 1 = Mon, ...
  
  const sunrise = getSunrise(lat, lng, localDate, tzOffset);
  const sunset = getSunset(lat, lng, localDate, tzOffset);
  const moonrise = getMoonrise(lat, lng, localDate, tzOffset);
  const moonset = getMoonset(lat, lng, localDate, tzOffset);
  
  const tithi = getTithi(localDate, lat, lng, tzOffset);
  const nakshatra = getNakshatra(localDate, lat, lng, tzOffset);
  const yoga = getYoga(localDate, lat, lng, tzOffset);
  const karana = getKarana(localDate);
  const hinduCal = convertToHinduCalendar(localDate);
  
  const rahu = getRahuKaal(sunrise, sunset, weekday);
  const yama = getYamaganda(sunrise, sunset, weekday);
  const gulika = getGulikaKaal(sunrise, sunset, weekday);
  const abhijit = getAbhijitMuhurta(sunrise, sunset);
  
  const planets = getPlanetaryPositions(localDate);
  const weekdayName = weekdayNames[weekday];
  
  return {
    date: localDate,
    weekday,
    weekdayName: weekdayName.en,
    weekdayNameHi: weekdayName.hi,
    sunrise,
    sunset,
    moonrise,
    moonset,
    tithi,
    nakshatra,
    yoga,
    karana,
    ...hinduCal,
    rahuKaal: {
      start: formatDecimalHours(rahu.start),
      end: formatDecimalHours(rahu.end)
    },
    yamaganda: {
      start: formatDecimalHours(yama.start),
      end: formatDecimalHours(yama.end)
    },
    gulika: {
      start: formatDecimalHours(gulika.start),
      end: formatDecimalHours(gulika.end)
    },
    abhijit: {
      start: formatDecimalHours(abhijit.start),
      end: formatDecimalHours(abhijit.end)
    },
    planets
  };
}
