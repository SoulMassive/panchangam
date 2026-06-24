import { getFestivalsForDate } from "../festivalDB.js";
import { getDailyPanchang } from "./panchangCalc.js";

// Helper to check if a year is leap
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

// 1. Get all festivals for a Gregorian year
export function getFestivalsForYear(year, lat = 28.6139, lng = 77.2090, tzOffset = 5.5) {
  const allFestivals = [];
  const totalDays = isLeapYear(year) ? 366 : 365;
  const startDate = new Date(year, 0, 1, 12, 0, 0); // Midday to avoid timezone boundaries

  for (let i = 0; i < totalDays; i++) {
    const currentDate = new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000);
    const fests = getFestivalsForDate(currentDate, lat, lng, tzOffset);

    fests.forEach(f => {
      // Avoid duplicate listings
      const alreadyAdded = allFestivals.some(item => 
        item.id === f.id && 
        item.date.getDate() === currentDate.getDate() && 
        item.date.getMonth() === currentDate.getMonth()
      );

      if (!alreadyAdded) {
        allFestivals.push({
          id: f.id,
          name: f.name,
          nameHi: f.nameHi,
          description: f.description,
          descriptionHi: f.descriptionHi,
          significance: f.significance,
          significanceHi: f.significanceHi,
          date: new Date(currentDate)
        });
      }
    });
  }

  // Sort by date chronologically
  return allFestivals.sort((a, b) => a.date.getTime() - b.date.getTime());
}

// 2. Get all 24 Ekadashi dates with break-fast (Paran) times
export function getEkadashiDates(year, lat = 28.6139, lng = 77.2090, tzOffset = 5.5) {
  const fests = getFestivalsForYear(year, lat, lng, tzOffset);
  const ekadashis = fests.filter(f => f.id.includes("ekadashi") || f.name.includes("Ekadashi"));

  return ekadashis.map(e => {
    // Paran time is on Dwadashi (the day after Ekadashi)
    const paranDate = new Date(e.date);
    paranDate.setDate(paranDate.getDate() + 1);

    // Calculate sunrise for the Paran day
    const pData = getDailyPanchang(paranDate, lat, lng, tzOffset);
    const sunriseHours = pData.sunrise; // e.g. 6.25 for 06:15

    // Paran slot is usually sunrise to sunrise + 3 hours (Hari Vasara end window)
    const formatTime = (hours) => {
      let h = Math.floor(hours);
      let m = Math.floor((hours - h) * 60);
      const ampm = h >= 12 ? 'PM' : 'AM';
      let h12 = h % 12;
      if (h12 === 0) h12 = 12;
      return `${h12.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')} ${ampm}`;
    };

    const paranStart = formatTime(sunriseHours);
    const paranEnd = formatTime(sunriseHours + 3.0);

    return {
      ...e,
      paranDate,
      paranTime: `${paranStart} to ${paranEnd}`
    };
  });
}
