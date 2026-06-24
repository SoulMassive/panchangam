// Astronomical Calculations Engine (Pure JavaScript)
// Implements algorithms from Jean Meeus (Astronomical Algorithms) and NOAA Solar Calculations

const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;

export function d2r(d) {
  return d * RAD;
}

export function r2d(r) {
  return r * DEG;
}

export function normalize360(angle) {
  let a = angle % 360;
  if (a < 0) a += 360;
  return a;
}

// Convert Date object to Julian Date (UTC)
export function getJulianDate(date) {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate() + (date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600) / 24;
  
  let year = y;
  let month = m;
  if (m <= 2) {
    year = y - 1;
    month = m + 12;
  }
  
  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);
  const jd = Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + d + B - 1524.5;
  return jd;
}

// Get J2000 centuries
export function getCenturies(jd) {
  return (jd - 2451545.0) / 36525.0;
}

// Calculate Lahiri Ayanamsha
export function getAyanamsha(jd) {
  // Lahiri Ayanamsha: J2000 is approx 23.85 degrees
  // Rate of change: 50.2785" per year (approx 0.013966 degrees/year)
  const d = jd - 2451545.0;
  const t = d / 365.25;
  const aya = 23.85 + 0.013966 * t;
  return normalize360(aya);
}

// Obliquity of the Ecliptic
export function getObliquity(t) {
  return 23.439291 - 0.01300416 * t - 0.00000016 * t * t + 0.000000503 * t * t * t;
}

// Sayana (Tropical) coordinates of the Sun
export function getSunLongitude(t) {
  const L0 = 280.46646 + 36000.76983 * t + 0.0003032 * t * t; // Mean longitude
  const M = 357.52911 + 35999.05029 * t - 0.0001537 * t * t;  // Mean anomaly
  const C = (1.914602 - 0.004817 * t - 0.000014 * t * t) * Math.sin(d2r(M))
          + (0.019993 - 0.000101 * t) * Math.sin(d2r(2 * M))
          + 0.000289 * Math.sin(d2r(3 * M)); // Equation of center
  const lon = normalize360(L0 + C);
  return { lon, anomaly: M };
}

// Sayana (Tropical) coordinates of the Moon (Simplified ELP2000)
export function getMoonLongitude(t) {
  const L0 = 218.31644 + 481267.88123 * t; // Mean longitude
  const M = 134.96339 + 477198.86750 * t;  // Mean anomaly
  const Mm = 357.52911 + 35999.05029 * t;  // Sun mean anomaly
  const D = 297.85019 + 445267.11135 * t;  // Mean elongation
  const F = 93.27209 + 483202.01752 * t;   // Latitude argument

  let lon = L0 
    + 6.288774 * Math.sin(d2r(M)) 
    + 1.274027 * Math.sin(d2r(2*D - M))
    + 0.658314 * Math.sin(d2r(2*D))
    + 0.213618 * Math.sin(d2r(2*M))
    - 0.185116 * Math.sin(d2r(Mm))
    - 0.114332 * Math.sin(d2r(2*F))
    + 0.058793 * Math.sin(d2r(2*D - 2*M))
    + 0.057066 * Math.sin(d2r(2*D - Mm - M))
    + 0.053322 * Math.sin(d2r(2*D + M))
    + 0.045758 * Math.sin(d2r(2*D - Mm))
    - 0.040923 * Math.sin(d2r(Mm - M))
    - 0.034720 * Math.sin(d2r(D))
    - 0.030383 * Math.sin(d2r(Mm + M));

  return normalize360(lon);
}

// Declination of Sun
export function getSunDeclination(date) {
  const jd = getJulianDate(date);
  const t = getCenturies(jd);
  const sun = getSunLongitude(t);
  const eps = getObliquity(t);
  const dec = r2d(Math.asin(Math.sin(d2r(eps)) * Math.sin(d2r(sun.lon))));
  return dec;
}

// Equation of Time (in minutes)
export function getEquationOfTime(t) {
  const sun = getSunLongitude(t);
  const eps = getObliquity(t);
  const L = sun.lon;
  const M = sun.anomaly;
  const y = Math.pow(Math.tan(d2r(eps) / 2), 2);
  
  const eqt = 4 * r2d(
    y * Math.sin(2 * d2r(L)) 
    - 2 * (1.9146 * Math.sin(d2r(M)) + 0.02 * Math.sin(2 * d2r(M))) * Math.cos(d2r(L)) // simplified correction
    - 1.25 * y * y * Math.sin(4 * d2r(L)) 
    - 0.5 * Math.sin(2 * d2r(M))
  );
  return eqt; // minutes
}

// Sun rise and set (returns local decimal hours, e.g. 6.25 for 06:15)
export function getSunriseSunset(date, lat, lng, timezoneOffsetHours) {
  const tempDate = new Date(date);
  tempDate.setUTCHours(12, 0, 0, 0); // Solar noon approximation
  const jd = getJulianDate(tempDate);
  const t = getCenturies(jd);
  
  const sun = getSunLongitude(t);
  const dec = r2d(Math.asin(Math.sin(d2r(getObliquity(t))) * Math.sin(d2r(sun.lon))));
  const eqTime = getEquationOfTime(t);
  
  // Standard solar altitude for sunrise/sunset is -0.833 degrees
  const h0 = -0.833;
  const cosH = (Math.sin(d2r(h0)) - Math.sin(d2r(lat)) * Math.sin(d2r(dec))) / (Math.cos(d2r(lat)) * Math.cos(d2r(dec)));
  
  if (cosH > 1) return { rise: null, set: null }; // Never rises (polar night)
  if (cosH < -1) return { rise: null, set: null }; // Never sets (polar day)
  
  const H = r2d(Math.acos(cosH));
  
  // Sunrise/sunset in UTC hours
  const riseUTC = 12 - H / 15 - eqTime / 60 - lng / 15;
  const setUTC = 12 + H / 15 - eqTime / 60 - lng / 15;
  
  // Convert to local time
  let riseLocal = (riseUTC + timezoneOffsetHours) % 24;
  let setLocal = (setUTC + timezoneOffsetHours) % 24;
  
  if (riseLocal < 0) riseLocal += 24;
  if (setLocal < 0) setLocal += 24;
  
  return { rise: riseLocal, set: setLocal };
}

// Estimate Moon Altitude at a given Julian Date for location
function getMoonAltitude(jd, lat, lng, timezoneOffsetHours) {
  const t = getCenturies(jd);
  const moonLon = getMoonLongitude(t);
  const sunLon = getSunLongitude(t).lon;
  const eps = getObliquity(t);
  
  // Moon latitude approximation
  const F = 93.27209 + 483202.01752 * t;
  const moonLat = 5.128 * Math.sin(d2r(F));
  
  // Convert Ecliptic to Equatorial
  const ra = r2d(Math.atan2(
    Math.sin(d2r(moonLon)) * Math.cos(d2r(eps)) - Math.tan(d2r(moonLat)) * Math.sin(d2r(eps)),
    Math.cos(d2r(moonLon))
  ));
  const dec = r2d(Math.asin(
    Math.sin(d2r(moonLat)) * Math.cos(d2r(eps)) + Math.cos(d2r(moonLat)) * Math.sin(d2r(eps)) * Math.sin(d2r(moonLon))
  ));
  
  // Sidereal Time
  const jd0 = Math.floor(jd - 0.5) + 0.5;
  const t0 = (jd0 - 2451545.0) / 36525.0;
  let gst = 280.46061837 + 360.98564736629 * (jd - 2451545.0) + 389.84413 * t0 * t0;
  gst = gst % 360;
  
  const lst = normalize360(gst + lng);
  const ha = normalize360(lst - ra);
  
  // Altitude
  const alt = r2d(Math.asin(
    Math.sin(d2r(lat)) * Math.sin(d2r(dec)) + Math.cos(d2r(lat)) * Math.cos(d2r(dec)) * Math.cos(d2r(ha))
  ));
  
  return alt;
}

// Find Moonrise/Moonset times for a given day (sampling every 30 mins)
export function getMoonriseMoonset(date, lat, lng, timezoneOffsetHours) {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  
  let rise = null;
  let set = null;
  const h0 = -0.583; // Standard Moon horizon altitude correction
  
  let prevAlt = getMoonAltitude(getJulianDate(startOfDay), lat, lng, timezoneOffsetHours);
  
  for (let i = 1; i <= 48; i++) {
    const checkDate = new Date(startOfDay.getTime() + i * 30 * 60 * 1000);
    const jd = getJulianDate(checkDate);
    const alt = getMoonAltitude(jd, lat, lng, timezoneOffsetHours);
    
    // Check if crossed horizon
    if (prevAlt < h0 && alt >= h0 && !rise) {
      // Crossed upwards (Moonrise)
      const fraction = (h0 - prevAlt) / (alt - prevAlt);
      rise = ((i - 1) + fraction) * 0.5; // Decimal hours
    } else if (prevAlt > h0 && alt <= h0 && !set) {
      // Crossed downwards (Moonset)
      const fraction = (prevAlt - h0) / (prevAlt - alt);
      set = ((i - 1) + fraction) * 0.5; // Decimal hours
    }
    prevAlt = alt;
  }
  
  return { rise, set };
}

// Planetary orbital elements (Keplerian orbits) to compute Navagraha coordinates
// Accuracy: approx 0.1-0.2 deg. Keplerian elements at Epoch J2000:
// a: semi-major axis (AU), e: eccentricity, I: inclination, L: mean longitude, w: longitude of perihelion, Node: longitude of ascending node.
const planetElements = {
  mercury: { a: 0.387098, e: 0.205630, I: 7.0049, L: 252.25084, w: 77.45645, Node: 48.33167, dL: 4.0923344368 },
  venus:   { a: 0.723332, e: 0.006773, I: 3.3947, L: 181.97973, w: 131.53298, Node: 76.68069, dL: 1.6021302244 },
  mars:    { a: 1.523662, e: 0.093412, I: 1.8506, L: 355.45332, w: 336.04084, Node: 49.57854, dL: 0.5240207766 },
  jupiter: { a: 5.203363, e: 0.048393, I: 1.3053, L: 34.40438,  w: 14.75385,  Node: 100.55615, dL: 0.0830853001 },
  saturn:  { a: 9.537070, e: 0.054150, I: 2.4845, L: 49.94432,  w: 92.43194,  Node: 113.71504, dL: 0.0333716821 }
};

// Return planetary geocentric coordinates
export function getPlanetaryPositions(date, jd = null) {
  const currentJd = jd || getJulianDate(date);
  const t = getCenturies(currentJd);
  const d = currentJd - 2451545.0;
  const ayanamsha = getAyanamsha(currentJd);
  
  // Calculate Sun and Moon
  const sunSayana = getSunLongitude(t).lon;
  const sunNirayana = normalize360(sunSayana - ayanamsha);
  const moonSayana = getMoonLongitude(t);
  const moonNirayana = normalize360(moonSayana - ayanamsha);
  
  // Rahu and Ketu (ascending/descending nodes of Moon)
  // Mean Rahu longitude at J2000 is 125.1228 degrees, moving retrograde at 0.05295376 degrees/day
  const rahuSayana = normalize360(125.1228 - 0.05295376 * d);
  const rahuNirayana = normalize360(rahuSayana - ayanamsha);
  const ketuNirayana = normalize360(rahuNirayana + 180);
  
  const planets = [
    { name: "Surya", nameEn: "Sun", longitude: sunNirayana, retrograde: false },
    { name: "Chandra", nameEn: "Moon", longitude: moonNirayana, retrograde: false },
    { name: "Rahu", nameEn: "Rahu", longitude: rahuNirayana, retrograde: true },
    { name: "Ketu", nameEn: "Ketu", longitude: ketuNirayana, retrograde: true }
  ];
  
  // Calculate other planets (Mercury, Venus, Mars, Jupiter, Saturn)
  // Calculate Sun heliocentric coordinates (Earth heliocentric coordinates)
  const earthMeanLon = normalize360(280.46646 + 0.98564736 * d);
  const earthAnomaly = normalize360(357.52911 + 0.98560028 * d);
  const earthR = 1.00014 * (1 - 0.01671 * Math.cos(d2r(earthAnomaly)));
  const earthX = earthR * Math.cos(d2r(earthMeanLon));
  const earthY = earthR * Math.sin(d2r(earthMeanLon));
  
  Object.keys(planetElements).forEach(pName => {
    const el = planetElements[pName];
    // Mean Longitude
    const L = normalize360(el.L + el.dL * d);
    // Mean Anomaly
    const M = normalize360(L - el.w);
    // Radius vector (R) and Heliocentric coordinates (r)
    const r = el.a * (1 - el.e * Math.cos(d2r(M)));
    const helioLon = normalize360(L + 2 * el.e * r2d(Math.sin(d2r(M)))); // Simplified Equation of Center
    
    // Heliocentric X, Y (projected in ecliptic)
    const helioX = r * Math.cos(d2r(helioLon));
    const helioY = r * Math.sin(d2r(helioLon));
    
    // Geocentric X, Y
    const geoX = helioX - earthX;
    const geoY = helioY - earthY;
    
    let geoLon = r2d(Math.atan2(geoY, geoX));
    geoLon = normalize360(geoLon);
    
    // Nirayana Longitude
    const nirayanaLon = normalize360(geoLon - ayanamsha);
    
    // Retrograde status: planet is retrograde when speed is negative.
    // Simplified retrograde: check if longitude changed negatively between (t - 0.5 days) and (t + 0.5 days).
    const dPre = d - 0.5;
    const lPre = el.L + el.dL * dPre;
    const mPre = normalize360(lPre - el.w);
    const rPre = el.a * (1 - el.e * Math.cos(d2r(mPre)));
    const hPre = normalize360(lPre + 2 * el.e * r2d(Math.sin(d2r(mPre))));
    const hxPre = rPre * Math.cos(d2r(hPre));
    const hyPre = rPre * Math.sin(d2r(hPre));
    const exPre = earthR * Math.cos(d2r(earthMeanLon - 0.5 * 0.9856));
    const eyPre = earthR * Math.sin(d2r(earthMeanLon - 0.5 * 0.9856));
    const geoLonPre = normalize360(r2d(Math.atan2(hyPre - eyPre, hxPre - exPre)));
    
    const dPost = d + 0.5;
    const lPost = el.L + el.dL * dPost;
    const mPost = normalize360(lPost - el.w);
    const rPost = el.a * (1 - el.e * Math.cos(d2r(mPost)));
    const hPost = normalize360(lPost + 2 * el.e * r2d(Math.sin(d2r(mPost))));
    const hxPost = rPost * Math.cos(d2r(hPost));
    const hyPost = rPost * Math.sin(d2r(hPost));
    const exPost = earthR * Math.cos(d2r(earthMeanLon + 0.5 * 0.9856));
    const eyPost = earthR * Math.sin(d2r(earthMeanLon + 0.5 * 0.9856));
    const geoLonPost = normalize360(r2d(Math.atan2(hyPost - eyPost, hxPost - exPost)));
    
    let diff = geoLonPost - geoLonPre;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    const isRetro = diff < 0;
    
    // Mapping Names
    const names = {
      mercury: { name: "Budha", nameEn: "Mercury" },
      venus:   { name: "Shukra", nameEn: "Venus" },
      mars:    { name: "Mangal", nameEn: "Mars" },
      jupiter: { name: "Guru", nameEn: "Jupiter" },
      saturn:  { name: "Shani", nameEn: "Saturn" }
    };
    
    planets.push({
      name: names[pName].name,
      nameEn: names[pName].nameEn,
      longitude: nirayanaLon,
      retrograde: isRetro
    });
  });
  
  return planets;
}

// Convert longitude to Zodiac sign (0-11)
// 0 = Mesha (Aries), 1 = Vrishabha (Taurus), etc.
export function getZodiacSign(lon) {
  const signs = [
    { name: "Mesha", nameEn: "Aries", symbol: "♈" },
    { name: "Vrishabha", nameEn: "Taurus", symbol: "♉" },
    { name: "Mithuna", nameEn: "Gemini", symbol: "♊" },
    { name: "Karka", nameEn: "Cancer", symbol: "♋" },
    { name: "Simha", nameEn: "Leo", symbol: "♌" },
    { name: "Kanya", nameEn: "Virgo", symbol: "♍" },
    { name: "Tula", nameEn: "Libra", symbol: "♎" },
    { name: "Vrishchika", nameEn: "Scorpio", symbol: "♏" },
    { name: "Dhanu", nameEn: "Sagittarius", symbol: "♐" },
    { name: "Makara", nameEn: "Capricorn", symbol: "♑" },
    { name: "Kumbha", nameEn: "Aquarius", symbol: "♒" },
    { name: "Meena", nameEn: "Pisces", symbol: "♓" }
  ];
  const index = Math.floor(lon / 30) % 12;
  const deg = lon % 30;
  return { ...signs[index], degree: deg, index };
}
