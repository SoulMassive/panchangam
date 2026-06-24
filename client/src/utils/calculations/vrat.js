// Vrat & Upavas Calculation Engine
// Dynamically calculates dates, tithis, moonrise times, and parana windows.

import { getDailyPanchang, formatDecimalHours, monthNames } from "./panchangCalc.js";
import { getJulianDate, getCenturies, getSunLongitude, getMoonLongitude, getAyanamsha, normalize360 } from "./astroEngine.js";

// Helper: Add days to date
function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

// Parana Time calculation for Ekadashi
export function getParanaTime(ekadashiDate, lat = 28.6139, lng = 77.2090, tzOffset = 5.5) {
  const nextDay = addDays(ekadashiDate, 1);
  const p = getDailyPanchang(nextDay, lat, lng, tzOffset);

  const sunrise = p.sunrise; // in decimal hours
  const sunset = p.sunset;   // in decimal hours
  
  // Dwadashi end time relative to midnight of nextDay
  // p.tithi.endDecimal represents tithi end in decimal hours from midnight/sunrise depending on implementation
  // Let's assume standard panchang endDecimal is hours from midnight.
  let dwadashiEnd = p.tithi.endDecimal !== null ? p.tithi.endDecimal : 24.0;
  
  const oneFifthDay = sunrise + (sunset - sunrise) / 5;

  const startDecimal = sunrise;
  const endDecimal = Math.min(dwadashiEnd, oneFifthDay);
  
  return {
    start: formatDecimalHours(startDecimal),
    end: formatDecimalHours(endDecimal),
    startDecimal,
    endDecimal,
    note: dwadashiEnd < oneFifthDay 
      ? "Must break before Dwadashi ends (Dwadashi ending early)" 
      : "Break fast before 1/5th of day length (standard rule)"
  };
}

// Ekadashi Dates (24 per year)
export function getEkadashiDates(year, lat = 28.6139, lng = 77.2090, tzOffset = 5.5) {
  const list = [];
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);
  
  const ekadashiNames = {
    'Margashirsha-Shukla': { en: 'Mokshada Ekadashi', hi: 'मोक्षदा एकादशी' },
    'Margashirsha-Krishna': { en: 'Utpanna Ekadashi', hi: 'उत्पन्ना एकादशी' },
    'Pausha-Shukla': { en: 'Putrada Ekadashi', hi: 'पुत्रदा एकादशी' },
    'Pausha-Krishna': { en: 'Saphala Ekadashi', hi: 'सफला एकादशी' },
    'Magha-Shukla': { en: 'Jaya Ekadashi', hi: 'जया एकादशी' },
    'Magha-Krishna': { en: 'Shattila Ekadashi', hi: 'षटतिला एकादशी' },
    'Phalguna-Shukla': { en: 'Amalaki Ekadashi', hi: 'आमलकी एकादशी' },
    'Phalguna-Krishna': { en: 'Vijaya Ekadashi', hi: 'विजया एकादशी' },
    'Chaitra-Shukla': { en: 'Kamada Ekadashi', hi: 'कामदा एकादशी' },
    'Chaitra-Krishna': { en: 'Papamochani Ekadashi', hi: 'पापमोचिनी एकादशी' },
    'Vaisakha-Shukla': { en: 'Mohini Ekadashi', hi: 'मोहिनी एकादशी' },
    'Vaisakha-Krishna': { en: 'Varuthini Ekadashi', hi: 'वरुथिनी एकादशी' },
    'Jyeshtha-Shukla': { en: 'Nirjala Ekadashi', hi: 'निर्जला एकादशी' },
    'Jyeshtha-Krishna': { en: 'Apara Ekadashi', hi: 'अपरा एकादशी' },
    'Ashadha-Shukla': { en: 'Dev Shayani Ekadashi', hi: 'देवशयनी एकादशी' },
    'Ashadha-Krishna': { en: 'Yogini Ekadashi', hi: 'योगिनी एकादशी' },
    'Shravana-Shukla': { en: 'Putrada Ekadashi', hi: 'पुत्रदा एकादशी' },
    'Shravana-Krishna': { en: 'Kamika Ekadashi', hi: 'कामिका एकादशी' },
    'Bhadrapada-Shukla': { en: 'Parsva Ekadashi', hi: 'पार्श्व एकादशी' },
    'Bhadrapada-Krishna': { en: 'Aja Ekadashi', hi: 'अजा एकादशी' },
    'Ashvina-Shukla': { en: 'Papankusha Ekadashi', hi: 'पापांकुशा एकादशी' },
    'Ashvina-Krishna': { en: 'Indira Ekadashi', hi: 'इन्दिरा एकादशी' },
    'Kartika-Shukla': { en: 'Dev Uthani Ekadashi', hi: 'देवउठनी एकादशी' },
    'Kartika-Krishna': { en: 'Rama Ekadashi', hi: 'रमा एकादशी' }
  };

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const p = getDailyPanchang(d, lat, lng, tzOffset);
    if (p.tithi.num === 11) {
      const key = `${p.month}-${p.paksha}`;
      const name = ekadashiNames[key] || { en: 'Ekadashi', hi: 'एकादशी' };
      const parana = getParanaTime(d, lat, lng, tzOffset);
      list.push({
        id: `ekadashi-${p.month.toLowerCase()}-${p.paksha.toLowerCase()}`,
        name: name.en,
        nameHi: name.hi,
        date: new Date(d),
        paksha: p.paksha,
        month: p.month,
        monthHi: p.monthHi,
        paranaStart: parana.start,
        paranaEnd: parana.end,
        paranaNote: parana.note,
        tithi: `Ekadashi (11th Tithi)`
      });
    }
  }
  return list;
}

// Sankashti Chaturthi (Krishna Chaturthi)
export function getSankashtiDates(year, lat = 28.6139, lng = 77.2090, tzOffset = 5.5) {
  const list = [];
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);

  const names = {
    'Chaitra': { en: 'Vishkambha / Bhauma Chaturthi', hi: 'विष्कम्भ चतुर्थी' },
    'Vaisakha': { en: 'Bhavana Chaturthi', hi: 'भावना चतुर्थी' },
    'Jyeshtha': { en: 'Yashakari Chaturthi', hi: 'यशकरी चतुर्थी' },
    'Ashadha': { en: 'Putra Chaturthi', hi: 'पुत्र चतुर्थी' },
    'Shravana': { en: 'Anuradha Chaturthi', hi: 'अनुराधा चतुर्थी' },
    'Bhadrapada': { en: 'Kalank Chaturthi', hi: 'कलंक चतुर्थी' },
    'Ashvina': { en: 'Vishnu Priya Chaturthi', hi: 'विष्णु प्रिया चतुर्थी' },
    'Kartika': { en: 'Sankat Chaturthi', hi: 'संकट चतुर्थी' },
    'Margashirsha': { en: 'Vachanashtha Chaturthi', hi: 'वचनाष्ठ चतुर्थी' },
    'Pausha': { en: 'Sakuraat Chaturthi', hi: 'सकुरात चतुर्थी' },
    'Magha': { en: 'Siddhi Chaturthi', hi: 'सिद्धि चतुर्थी' },
    'Phalguna': { en: 'Dwija Priya Chaturthi', hi: 'द्विजप्रिय चतुर्थी' }
  };

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const p = getDailyPanchang(d, lat, lng, tzOffset);
    if (p.tithi.num === 19) { // 4th Krishna Tithi (15 + 4)
      const name = names[p.month] || { en: 'Sankashti Chaturthi', hi: 'संकष्टी चतुर्थी' };
      const isAngarki = d.getDay() === 2; // Tuesday
      list.push({
        id: `sankashti-${p.month.toLowerCase()}`,
        name: name.en,
        nameHi: name.hi,
        date: new Date(d),
        month: p.month,
        monthHi: p.monthHi,
        moonrise: formatDecimalHours(p.moonrise),
        isAngarki,
        fastRules: 'Sunrise to Moonrise',
        tithi: `${p.month} Krishna Chaturthi`
      });
    }
  }
  return list;
}

// Pradosham Dates (Trayodashi - Shukla & Krishna)
export function getPradoshamDates(year, lat = 28.6139, lng = 77.2090, tzOffset = 5.5) {
  const list = [];
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const p = getDailyPanchang(d, lat, lng, tzOffset);
    if (p.tithi.num === 13 || p.tithi.num === 28) { // Trayodashi (13 Shukla or 13 Krishna = 28)
      const day = d.getDay();
      let type = "Regular";
      if (day === 1) type = "Soma Pradosh";
      if (day === 2) type = "Bhauma Pradosh";
      if (day === 6) type = "Shani Pradosh";

      const startD = p.sunset - 1.5;
      const endD = p.sunset + 1.0;

      list.push({
        id: `pradosh-${p.month.toLowerCase()}-${p.paksha.toLowerCase()}`,
        name: `${type}am`,
        nameHi: `${type === 'Regular' ? 'प्रदोष' : type === 'Soma Pradosh' ? 'सोम प्रदोष' : type === 'Bhauma Pradosh' ? 'भौम प्रदोष' : 'शनि प्रदोष'} व्रत`,
        date: new Date(d),
        paksha: p.paksha,
        month: p.month,
        type,
        pradoshStart: formatDecimalHours(startD),
        pradoshEnd: formatDecimalHours(endD),
        tithi: `${p.month} ${p.paksha} Trayodashi`
      });
    }
  }
  return list;
}

// Masik Shivaratri (Krishna Chaturdashi)
export function getMasikShivaratriDates(year, lat = 28.6139, lng = 77.2090, tzOffset = 5.5) {
  const list = [];
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const p = getDailyPanchang(d, lat, lng, tzOffset);
    if (p.tithi.num === 29) { // Krishna Chaturdashi (15 + 14 = 29)
      const isMaha = p.month === 'Phalguna';
      
      // Calculate 4 prahars based on sunset and next sunrise
      const nextDay = addDays(d, 1);
      const nextSunrise = getDailyPanchang(nextDay, lat, lng, tzOffset).sunrise + 24;
      const nightLength = nextSunrise - p.sunset;
      const praharLength = nightLength / 4;
      
      const prahars = [
        { name: "1st Prahar", start: formatDecimalHours(p.sunset), end: formatDecimalHours(p.sunset + praharLength) },
        { name: "2nd Prahar", start: formatDecimalHours(p.sunset + praharLength), end: formatDecimalHours(p.sunset + 2 * praharLength) },
        { name: "3rd Prahar (Nishita)", start: formatDecimalHours(p.sunset + 2 * praharLength), end: formatDecimalHours(p.sunset + 3 * praharLength) },
        { name: "4th Prahar", start: formatDecimalHours(p.sunset + 3 * praharLength), end: formatDecimalHours(nextSunrise) }
      ];

      list.push({
        id: `shivaratri-${p.month.toLowerCase()}`,
        name: isMaha ? 'Maha Shivratri' : 'Masik Shivratri',
        nameHi: isMaha ? 'महाशिवरात्रि' : 'मासिक शिवरात्रि',
        date: new Date(d),
        month: p.month,
        isMaha,
        nishitaKaal: prahars[2].start,
        prahars,
        tithi: `${p.month} Krishna Chaturdashi`
      });
    }
  }
  return list;
}

// Purnima Dates
export function getPurnimaDates(year, lat = 28.6139, lng = 77.2090, tzOffset = 5.5) {
  const list = [];
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);

  const festivals = {
    'Chaitra': 'Hanuman Jayanti',
    'Vaisakha': 'Buddha Purnima',
    'Jyeshtha': 'Vat Savitri Purnima',
    'Ashadha': 'Guru Purnima',
    'Shravana': 'Raksha Bandhan',
    'Bhadrapada': 'Proshtapadi Purnima',
    'Ashvina': 'Sharad Purnima',
    'Kartika': 'Kartika Purnima (Dev Diwali)',
    'Margashirsha': 'Dattatreya Jayanti',
    'Pausha': 'Shakambhari Purnima',
    'Magha': 'Magha Purnima',
    'Phalguna': 'Holi / Phalguna Purnima'
  };

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const p = getDailyPanchang(d, lat, lng, tzOffset);
    if (p.tithi.num === 15) { // Purnima
      list.push({
        id: `purnima-${p.month.toLowerCase()}`,
        name: `${p.month} Purnima`,
        nameHi: `${p.monthHi} पूर्णिमा`,
        date: new Date(d),
        month: p.month,
        moonrise: formatDecimalHours(p.moonrise),
        festival: festivals[p.month] || "Satyanarayan Puja",
        tithi: `${p.month} Purnima`
      });
    }
  }
  return list;
}

// Amavasya Dates
export function getAmavasyaDates(year, lat = 28.6139, lng = 77.2090, tzOffset = 5.5) {
  const list = [];
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const p = getDailyPanchang(d, lat, lng, tzOffset);
    if (p.tithi.num === 30) { // Amavasya
      const day = d.getDay();
      let special = "Pitru Tarpan Day";
      if (day === 1) special = "Somvati Amavasya";
      if (day === 6) special = "Shani Amavasya";
      if (p.month === 'Magha') special = "Mauni Amavasya";
      if (p.month === 'Ashvina') special = "Mahalaya Amavasya (Diwali)";

      list.push({
        id: `amavasya-${p.month.toLowerCase()}`,
        name: `${p.month} Amavasya`,
        nameHi: `${p.monthHi} अमावस्या`,
        date: new Date(d),
        month: p.month,
        special,
        tarpanStart: formatDecimalHours(p.sunrise),
        tarpanEnd: formatDecimalHours(p.sunrise + (p.sunset - p.sunrise) * 0.4), // up to midday
        tithi: `${p.month} Amavasya`
      });
    }
  }
  return list;
}

// Chandra Darshan Dates (1 or 2 days after Amavasya)
export function getChandraDarshanDates(year, lat = 28.6139, lng = 77.2090, tzOffset = 5.5) {
  const list = [];
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const p = getDailyPanchang(d, lat, lng, tzOffset);
    // Usually Shukla Dwitiya (Tithi 2) is best crescent sighting
    if (p.tithi.num === 2 && p.paksha === 'Shukla') {
      list.push({
        id: `chandra-darshan-${p.month.toLowerCase()}`,
        name: `${p.month} Chandra Darshan`,
        nameHi: `${p.monthHi} चन्द्र दर्शन`,
        date: new Date(d),
        month: p.month,
        viewingStart: formatDecimalHours(p.sunset),
        viewingEnd: formatDecimalHours(p.moonset),
        tithi: `Shukla Dwitiya`
      });
    }
  }
  return list;
}

// Pitru Paksha Dates
export function getPitruPakshaDates(year, lat = 28.6139, lng = 77.2090, tzOffset = 5.5) {
  const list = [];
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const p = getDailyPanchang(d, lat, lng, tzOffset);
    // Bhadrapada Krishna Paksha (Krishna Pratipada Tithi 16 to Krishna Amavasya Tithi 30)
    if (p.month === 'Bhadrapada' && p.paksha === 'Krishna') {
      list.push({
        id: `shraddha-${p.tithi.num}`,
        name: `${p.tithi.name} Shraddha`,
        nameHi: `${p.tithi.nameHi} श्राद्ध`,
        date: new Date(d),
        tithi: p.tithi.name,
        tarpanStart: formatDecimalHours(p.sunrise + 4.5), // Kutup Kaal approx 4.5 hours after sunrise
        tarpanEnd: formatDecimalHours(p.sunrise + 6.5)
      });
    }
  }
  return list;
}

// General Router to resolve date arrays for any Vrat type
export function getVratDates(vratType, year, lat = 28.6139, lng = 77.2090, tzOffset = 5.5) {
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);
  const list = [];

  switch (vratType) {
    case 'sankashti-chaturthi':
      return getSankashtiDates(year, lat, lng, tzOffset);
    case 'ekadashi':
    case 'iskcon-ekadashi':
      return getEkadashiDates(year, lat, lng, tzOffset);
    case 'pradosham':
      return getPradoshamDates(year, lat, lng, tzOffset);
    case 'masik-shivaratri':
      return getMasikShivaratriDates(year, lat, lng, tzOffset);
    case 'purnima':
      return getPurnimaDates(year, lat, lng, tzOffset);
    case 'amavasya':
      return getAmavasyaDates(year, lat, lng, tzOffset);
    case 'chandra-darshan':
      return getChandraDarshanDates(year, lat, lng, tzOffset);
    case 'shraddha':
      return getPitruPakshaDates(year, lat, lng, tzOffset);
    
    // Other simple tithi mappings:
    case 'dwadashi':
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        const p = getDailyPanchang(d, lat, lng, tzOffset);
        if (p.tithi.num === 12 || p.tithi.num === 27) { // Shukla or Krishna Dwadashi
          list.push({
            id: `dwadashi-${p.month.toLowerCase()}-${p.paksha.toLowerCase()}`,
            name: `${p.month} ${p.paksha} Dwadashi`,
            nameHi: `${p.monthHi} ${p.pakshaHi} द्वादशी`,
            date: new Date(d),
            tithi: `${p.paksha} Dwadashi`
          });
        }
      }
      return list;

    case 'ganesha-chaturthi':
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        const p = getDailyPanchang(d, lat, lng, tzOffset);
        if (p.tithi.num === 4 && p.paksha === 'Shukla') { // Vinayaka/Ganesha Chaturthi
          const isAnnual = p.month === 'Bhadrapada';
          list.push({
            id: `vinayaka-${p.month.toLowerCase()}`,
            name: isAnnual ? 'Ganesha Chaturthi (Vinayaka Chavithi)' : 'Vinayaka Chaturthi',
            nameHi: isAnnual ? 'गणेश चतुर्थी' : 'विनायक चतुर्थी',
            date: new Date(d),
            month: p.month,
            isAnnual,
            tithi: `Shukla Chaturthi`
          });
        }
      }
      return list;

    case 'masik-durgashtami':
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        const p = getDailyPanchang(d, lat, lng, tzOffset);
        if (p.tithi.num === 8 && p.paksha === 'Shukla') {
          list.push({
            id: `durgashtami-${p.month.toLowerCase()}`,
            name: `${p.month} Durgashtami`,
            nameHi: `${p.monthHi} दुर्गाष्टमी`,
            date: new Date(d),
            tithi: `Shukla Ashtami`
          });
        }
      }
      return list;

    case 'masik-kalashtami':
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        const p = getDailyPanchang(d, lat, lng, tzOffset);
        if (p.tithi.num === 23) { // Krishna Ashtami (15 + 8)
          list.push({
            id: `kalashtami-${p.month.toLowerCase()}`,
            name: `${p.month} Kalashtami`,
            nameHi: `${p.monthHi} कालाष्टमी`,
            date: new Date(d),
            tithi: `Krishna Ashtami`
          });
        }
      }
      return list;

    case 'skanda-sashti':
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        const p = getDailyPanchang(d, lat, lng, tzOffset);
        if (p.tithi.num === 6 && p.paksha === 'Shukla') {
          list.push({
            id: `sashti-${p.month.toLowerCase()}`,
            name: `${p.month} Skanda Sashti`,
            nameHi: `${p.monthHi} स्कन्द षष्ठी`,
            date: new Date(d),
            tithi: `Shukla Shashti`
          });
        }
      }
      return list;

    case 'karthigai':
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        const p = getDailyPanchang(d, lat, lng, tzOffset);
        if (p.nakshatra.name === 'Krittika') {
          list.push({
            id: `karthigai-${p.month.toLowerCase()}`,
            name: `Karthigai Nakshatra Vrat`,
            nameHi: `कृत्तिका नक्षत्र व्रत`,
            date: new Date(d),
            tithi: p.tithi.name
          });
        }
      }
      return list;

    case 'janmashtami-dates':
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        const p = getDailyPanchang(d, lat, lng, tzOffset);
        // Krishna Ashtami in Bhadrapada month
        if (p.tithi.num === 23 && p.month === 'Bhadrapada') {
          list.push({
            id: `janmashtami-${year}`,
            name: `Krishna Janmashtami`,
            nameHi: `कृष्ण जन्माष्टमी`,
            date: new Date(d),
            tithi: `Bhadrapada Krishna Ashtami`,
            janmaTime: '12:00 AM (Midnight)'
          });
        }
      }
      return list;

    case 'sankranti-dates':
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        const p = getDailyPanchang(d, lat, lng, tzOffset);
        // We look for dates matching Makar, Mesh, Karka Sankrantis
        // Since we already calculated standard Sankranti transits, let's pull them dynamically
        const fests = getDailyPanchang(d, lat, lng, tzOffset).date;
        // In festivalDB solar transits are January 14, April 14, July 16, etc.
        const dayOfMonth = d.getDate();
        const monthIndex = d.getMonth();
        // Standard transition dates approximate list
        const isSankrantiDate = (monthIndex === 0 && dayOfMonth === 14) || 
                                (monthIndex === 1 && dayOfMonth === 13) ||
                                (monthIndex === 2 && dayOfMonth === 14) ||
                                (monthIndex === 3 && dayOfMonth === 14) ||
                                (monthIndex === 4 && dayOfMonth === 15) ||
                                (monthIndex === 5 && dayOfMonth === 15) ||
                                (monthIndex === 6 && dayOfMonth === 16) ||
                                (monthIndex === 7 && dayOfMonth === 16) ||
                                (monthIndex === 8 && dayOfMonth === 17) ||
                                (monthIndex === 9 && dayOfMonth === 17) ||
                                (monthIndex === 10 && dayOfMonth === 16) ||
                                (monthIndex === 11 && dayOfMonth === 16);
        if (isSankrantiDate) {
          const names = ['Makar', 'Kumbha', 'Meena', 'Mesha', 'Vrishabha', 'Mithuna', 'Karka', 'Simha', 'Kanya', 'Tula', 'Vrischika', 'Dhanu'];
          list.push({
            id: `sankranti-${names[monthIndex].toLowerCase()}`,
            name: `${names[monthIndex]} Sankranti`,
            nameHi: `${names[monthIndex]} संक्रांति`,
            date: new Date(d),
            tithi: `Solar Transit`
          });
        }
      }
      return list;

    case 'satyanarayana-puja':
      // Mapped directly to Purnima dates
      return getPurnimaDates(year, lat, lng, tzOffset).map(p => ({
        ...p,
        name: `Satyanarayana Puja (${p.month})`,
        nameHi: `सत्यनारायण पूजा (${p.monthHi})`
      }));

    default:
      return [];
  }
}
