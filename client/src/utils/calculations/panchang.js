import { 
  getJulianDate, 
  getCenturies, 
  getSunLongitude, 
  getMoonLongitude, 
  getAyanamsha, 
  normalize360,
  getPlanetaryPositions
} from "./astroEngine.js";

import { 
  tithiNames, 
  nakshatraNames, 
  yogaNames, 
  karanaNames, 
  monthNames, 
  weekdayNames,
  formatDecimalHours,
  getSunrise,
  getSunset
} from "./panchangCalc.js";

// 1. Tithi calculations
export function getTithi(jd) {
  const t = getCenturies(jd);
  const sunLon = getSunLongitude(t).lon;
  const moonLon = getMoonLongitude(t);
  
  const diff = normalize360(moonLon - sunLon);
  const val = diff / 12;
  const tithiNum = Math.min(30, Math.floor(val) + 1);
  const index = tithiNum - 1;
  
  const name = tithiNames[index].en;
  const nameHi = tithiNames[index].hi;
  const paksha = tithiNum <= 15 ? "Shukla" : "Krishna";
  const isAuspicious = ![4, 9, 14, 30].includes(tithiNum); // Rikta and Amavasya
  
  return {
    number: tithiNum,
    name,
    nameHi,
    paksha,
    isAuspicious,
    diff
  };
}

// 2. Nakshatra calculations
const nakshatraDetails = [
  { deity: "Ashwini Kumaras", symbol: "Horse's head", gana: "Deva", nadi: "Adi" },
  { deity: "Yama", symbol: "Yoni (Birth portal)", gana: "Manushya", nadi: "Madhya" },
  { deity: "Agni", symbol: "Knife or razor", gana: "Rakshasa", nadi: "Antya" },
  { deity: "Brahma", symbol: "Cart or chariot", gana: "Manushya", nadi: "Antya" },
  { deity: "Soma (Moon)", symbol: "Deer's head", gana: "Deva", nadi: "Madhya" },
  { deity: "Rudra (Shiva)", symbol: "Teardrop", gana: "Manushya", nadi: "Adi" },
  { deity: "Aditi", symbol: "Bow and quiver", gana: "Deva", nadi: "Adi" },
  { deity: "Brihaspati", symbol: "Flower or circle", gana: "Deva", nadi: "Madhya" },
  { deity: "Nagas (Serpents)", symbol: "Coiled serpent", gana: "Rakshasa", nadi: "Antya" },
  { deity: "Pitris (Ancestors)", symbol: "Royal throne", gana: "Rakshasa", nadi: "Antya" },
  { deity: "Bhaga", symbol: "Front legs of bed", gana: "Manushya", nadi: "Madhya" },
  { deity: "Aryaman", symbol: "Four legs of bed", gana: "Manushya", nadi: "Adi" },
  { deity: "Savitr (Sun)", symbol: "Hand or fist", gana: "Deva", nadi: "Adi" },
  { deity: "Vishwakarma", symbol: "Bright jewel", gana: "Rakshasa", nadi: "Madhya" },
  { deity: "Vayu", symbol: "Shoot of plant", gana: "Deva", nadi: "Antya" },
  { deity: "Indra & Agni", symbol: "Triumphal arch", gana: "Rakshasa", nadi: "Antya" },
  { deity: "Mitra", symbol: "Lotus flower", gana: "Deva", nadi: "Madhya" },
  { deity: "Indra", symbol: "Umbrella or earring", gana: "Rakshasa", nadi: "Adi" },
  { deity: "Nirriti", symbol: "Coiled roots", gana: "Rakshasa", nadi: "Adi" },
  { deity: "Apah (Water)", symbol: "Winnowing basket", gana: "Manushya", nadi: "Madhya" },
  { deity: "Vishvadevas", symbol: "Elephant's tusk", gana: "Manushya", nadi: "Antya" },
  { deity: "Vishnu", symbol: "Three footprints", gana: "Deva", nadi: "Antya" },
  { deity: "Eight Vasus", symbol: "Drum or flute", gana: "Rakshasa", nadi: "Madhya" },
  { deity: "Varuna", symbol: "Empty circle", gana: "Rakshasa", nadi: "Adi" },
  { deity: "Aja Ekapada", symbol: "Sword", gana: "Manushya", nadi: "Adi" },
  { deity: "Ahirbudhnya", symbol: "Twins", gana: "Manushya", nadi: "Madhya" },
  { deity: "Pushan", symbol: "Fish", gana: "Deva", nadi: "Antya" }
];

export function getNakshatra(moonLongitude) {
  const value = moonLongitude / (360 / 27);
  const nakNum = Math.min(27, Math.floor(value) + 1);
  const pada = Math.floor((moonLongitude % (360 / 27)) / (360 / 108)) + 1;
  const index = nakNum - 1;
  
  return {
    number: nakNum,
    name: nakshatraNames[index].en,
    nameHi: nakshatraNames[index].hi,
    pada,
    deity: nakshatraDetails[index].deity,
    symbol: nakshatraDetails[index].symbol,
    gana: nakshatraDetails[index].gana,
    nadi: nakshatraDetails[index].nadi
  };
}

// 3. Yoga calculations
export function getYoga(sunLongitude, moonLongitude) {
  const total = normalize360(sunLongitude + moonLongitude);
  const value = total / (360 / 27);
  const yogaNum = Math.min(27, Math.floor(value) + 1);
  const index = yogaNum - 1;
  
  // Inauspicious Yogas
  const inauspiciousYogas = [1, 6, 9, 10, 13, 15, 17, 27]; // Vishkumbha, Atiganda, Shoola, Ganda, Vyaghata, Vajra, Vyatipata, Vaidhriti
  const nature = inauspiciousYogas.includes(yogaNum) ? "Inauspicious" : "Auspicious";
  
  return {
    number: yogaNum,
    name: yogaNames[index].en,
    nameHi: yogaNames[index].hi,
    nature
  };
}

// 4. Karana calculations
export function getKarana(tithiNum, diff) {
  // Karana is half-tithi (6 degrees division)
  const karanaIndex = Math.floor(diff / 6);
  let num = 0;
  
  if (karanaIndex === 0) {
    num = 11; // Kinstughna
  } else if (karanaIndex >= 57) {
    num = karanaIndex - 50; // Shakuni (57), Chatushpada (58), Naga (59)
  } else {
    num = ((karanaIndex - 1) % 7) + 1; // Bava to Vishti repeating
  }
  
  const kInfo = karanaNames[num - 1];
  return {
    num,
    name: kInfo.en,
    nameHi: kInfo.hi
  };
}

// 5. Hindu Month calculations (Amanta and Purnimanta)
export function getHinduMonth(sunLongitude, moonLongitude, paksha) {
  const monthIdx = Math.floor(sunLongitude / 30) % 12;
  const amantaName = monthNames[monthIdx].en;
  const amantaNameHi = monthNames[monthIdx].hi;
  
  let purnimantaName = amantaName;
  let purnimantaNameHi = amantaNameHi;
  
  if (paksha === "Krishna") {
    const nextIdx = (monthIdx + 1) % 12;
    purnimantaName = monthNames[nextIdx].en;
    purnimantaNameHi = monthNames[nextIdx].hi;
  }
  
  return {
    amanta: amantaName,
    amantaHi: amantaNameHi,
    purnimanta: purnimantaName,
    purnimantaHi: purnimantaNameHi,
    monthIndex: monthIdx
  };
}

// 6. Vikram Samvat calculations
export function getVikramSamvat(gregorianYear, monthIndex) {
  // Increments around Chaitra (month index 0, mid March)
  return gregorianYear + 57 + (monthIndex >= 2 ? 0 : -1);
}

// 7. Rahu Kaal calculations
export function getRahuKaal(sunrise, sunset, weekday) {
  const length = sunset - sunrise;
  const part = length / 8;
  // Weekday order for Rahu: Mon=2, Tue=7, Wed=5, Thu=6, Fri=4, Sat=3, Sun=8
  const slots = [8, 2, 7, 5, 6, 4, 3]; // Sun=0, Mon=1, Tue=2, Wed=3, Thu=4, Fri=5, Sat=6
  const activeSlot = slots[weekday];
  
  const start = sunrise + (activeSlot - 1) * part;
  const end = sunrise + activeSlot * part;
  
  return { start, end };
}

// 8. Abhijit Muhurta
export function getAbhijitMuhurta(sunrise, sunset) {
  const solarNoon = (sunrise + sunset) / 2;
  const dayLength = sunset - sunrise;
  const duration = dayLength / 15; // 48 minutes approx
  return {
    start: solarNoon - duration / 2,
    end: solarNoon + duration / 2
  };
}

// 9. Brahma Muhurta
export function getBrahmaMuhurta(sunrise) {
  // Starts 1 hour 36 minutes (1.6 hours) before sunrise
  // Ends 48 minutes (0.8 hours) before sunrise
  return {
    start: sunrise - 1.6,
    end: sunrise - 0.8
  };
}

// 10. Chandrabalam & Tarabalam calculations
export function getChandrabalam(birthNakshatraNum, currentNakshatraNum) {
  // Tara number is (current - birth + 27) % 9 + 1
  const taraNum = ((currentNakshatraNum - birthNakshatraNum + 27) % 9) + 1;
  
  const taras = [
    { name: "Janma", nameHi: "जन्म", description: "Body, health, and mind", isAuspicious: false },
    { name: "Sampat", nameHi: "सम्पत", description: "Wealth, prosperity, and gains", isAuspicious: true },
    { name: "Vipat", nameHi: "विपत", description: "Losses, accidents, and hurdles", isAuspicious: false },
    { name: "Kshema", nameHi: "क्षेम", description: "Comfort, protection, and wellness", isAuspicious: true },
    { name: "Pratyak", nameHi: "प्रत्यक", description: "Opposition, delays, and obstacles", isAuspicious: false },
    { name: "Sadhana", nameHi: "साधना", description: "Success, execution, and spiritual realization", isAuspicious: true },
    { name: "Naidhana", nameHi: "निधन", description: "Extreme danger, losses, and termination", isAuspicious: false },
    { name: "Mitra", nameHi: "मित्र", description: "Friendly support, happiness, and allies", isAuspicious: true },
    { name: "Parama Mitra", nameHi: "परम मित्र", description: "Supreme connection, great gains, and alliances", isAuspicious: true }
  ];
  
  const taraInfo = taras[taraNum - 1];
  
  // Calculate house distance (for Chandrabalam)
  // Nakshatras belong to zodiac houses (Rashis)
  // Let's approximate the Rashi from Nakshatra: Each Rashi spans 2.25 nakshatras (9 padas)
  const birthRashiIdx = Math.floor((birthNakshatraNum - 1) / 2.25);
  const currentRashiIdx = Math.floor((currentNakshatraNum - 1) / 2.25);
  const rashiDiff = (currentRashiIdx - birthRashiIdx + 12) % 12 + 1;
  
  // Chandrabalam is auspicious in 1, 3, 6, 7, 10, 11 houses from Janma Rashi
  const auspiciousHouses = [1, 3, 6, 7, 10, 11];
  const isChandraAuspicious = auspiciousHouses.includes(rashiDiff);
  
  return {
    taraNum,
    taraName: taraInfo.name,
    taraNameHi: taraInfo.nameHi,
    description: taraInfo.description,
    isAuspicious: taraInfo.isAuspicious,
    rashiDiff,
    isChandraAuspicious
  };
}

// 11. Vinchudo calculations
// Vinchudo is active when the Moon is in Scorpio (Vrishchika Rashi),
// which spans from 224 degrees to 240 degrees (Vishakha 4th pada to Jyeshtha 4th pada).
export function getVinchudo(date) {
  const jd = getJulianDate(date);
  const t = getCenturies(jd);
  const moonLon = getMoonLongitude(t);
  const ayanamsha = getAyanamsha(jd);
  const siderealMoon = normalize360(moonLon - ayanamsha);
  
  // Scorpio (Vrishchika) boundaries: 210 degrees to 240 degrees
  const isInScorpio = (siderealMoon >= 210 && siderealMoon < 240);
  
  return {
    longitude: siderealMoon,
    isInScorpio,
    rashi: "Vrishchika (Scorpio)",
    rashiHi: "वृश्चिक राशि"
  };
}
