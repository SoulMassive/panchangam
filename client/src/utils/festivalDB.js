// Bridge file for backwards compatibility.
// Exports expanded database and resolver helpers from utils/data/festivalDB.js.

export { 
  ALL_FESTIVALS as festivals, 
  getFestivalsForDate, 
  getFestivalsForYear, 
  getFestivalsForMonth, 
  getUpcomingFestivals, 
  getFestivalBySlug, 
  searchFestivals 
} from "./data/festivalDB.js";
