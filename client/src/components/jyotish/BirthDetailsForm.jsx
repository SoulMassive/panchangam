import React, { useState, useEffect, useRef } from 'react';
import { useJyotish } from '../../context/JyotishContext';
import { usePanchang } from '../../context/PanchangContext';
import { cities } from '../../utils/cityData';
import { MapPin, Search, Calendar, Clock, User } from 'lucide-react';

export default function BirthDetailsForm({ onSubmitSuccess }) {
  const { birthDetails, setBirthDetails } = useJyotish();
  const { language } = usePanchang();

  const [name, setName] = useState(birthDetails.name || '');
  const [dob, setDob] = useState(birthDetails.dob || '1996-08-25');
  const [tob, setTob] = useState(birthDetails.tob || '14:35');
  const [pob, setPob] = useState(birthDetails.pob || 'New Delhi, India');
  const [lat, setLat] = useState(birthDetails.lat || 28.6139);
  const [lng, setLng] = useState(birthDetails.lng || 77.2090);
  const [timezoneOffset, setTimezoneOffset] = useState(birthDetails.timezoneOffset || 5.5);
  const [gender, setGender] = useState(birthDetails.gender || 'female');

  const [pobQuery, setPobQuery] = useState(birthDetails.pob || '');
  const [pobResults, setPobResults] = useState([]);
  const [loadingPob, setLoadingPob] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Search Nominatim or Fallback to local cities list
  useEffect(() => {
    if (pobQuery.trim().length < 3) {
      setPobResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoadingPob(true);
      try {
        // Fetch from OSM Nominatim
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(pobQuery)}&limit=5&addressdetails=1`);
        const data = await response.json();
        
        if (data && data.length > 0) {
          const mapped = data.map(item => ({
            name: item.display_name,
            lat: parseFloat(item.lat),
            lng: parseFloat(item.lon),
            country: item.address?.country || '',
            timezone: 'Asia/Kolkata' // Default standard offset
          }));
          setPobResults(mapped);
        } else {
          // Fallback to local static cities
          const matches = cities.filter(c => c.name.toLowerCase().includes(pobQuery.toLowerCase()))
            .slice(0, 5)
            .map(c => ({
              name: `${c.name}, ${c.country}`,
              lat: c.lat,
              lng: c.lng,
              country: c.country,
              timezone: c.timezone
            }));
          setPobResults(matches);
        }
      } catch (e) {
        // Safe Fallback to local static cities on fetch error
        const matches = cities.filter(c => c.name.toLowerCase().includes(pobQuery.toLowerCase()))
          .slice(0, 5)
          .map(c => ({
            name: `${c.name}, ${c.country}`,
            lat: c.lat,
            lng: c.lng,
            country: c.country,
            timezone: c.timezone
          }));
        setPobResults(matches);
      } finally {
        setLoadingPob(false);
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [pobQuery]);

  // Click outside to close POB search dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectPob = (item) => {
    setPob(item.name);
    setPobQuery(item.name);
    setLat(item.lat);
    setLng(item.lng);
    
    // Crude timezone offset calculation based on longitude (15 degrees = 1 hour offset)
    const rawOffset = item.lng / 15;
    const roundedOffset = Math.round(rawOffset * 2) / 2; // round to nearest 0.5 hour
    setTimezoneOffset(roundedOffset);
    
    setPobResults([]);
    setShowDropdown(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const details = {
      name,
      dob,
      tob,
      pob,
      lat: parseFloat(lat),
      lng: parseFloat(lng),
      timezoneOffset: parseFloat(timezoneOffset),
      gender
    };
    setBirthDetails(details);
    if (onSubmitSuccess) {
      onSubmitSuccess();
    }
  };

  return (
    <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4 font-sans text-xs">
      <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif flex items-center gap-1.5">
        <User className="w-4 h-4 text-saffron-900" />
        {language === 'hi' ? 'जन्म विवरण दर्ज करें' : 'Enter Birth Details'}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div className="space-y-1">
          <label className="font-bold text-text-secondary">
            {language === 'hi' ? 'नाम' : 'Name'}
          </label>
          <input
            type="text"
            placeholder={language === 'hi' ? 'नाम दर्ज करें' : 'Enter name'}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2.5 rounded-lg border border-border-color bg-bg-primary text-text-primary focus:outline-none focus:ring-1 focus:ring-saffron-900"
            required
          />
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="font-bold text-text-secondary flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {language === 'hi' ? 'जन्म तिथि' : 'Birth Date'}
            </label>
            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full p-2 rounded-lg border border-border-color bg-bg-primary text-text-primary focus:outline-none focus:ring-1 focus:ring-saffron-900"
              required
            />
          </div>
          <div className="space-y-1">
            <label className="font-bold text-text-secondary flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {language === 'hi' ? 'जन्म समय' : 'Birth Time'}
            </label>
            <input
              type="time"
              value={tob}
              onChange={(e) => setTob(e.target.value)}
              className="w-full p-2 rounded-lg border border-border-color bg-bg-primary text-text-primary focus:outline-none focus:ring-1 focus:ring-saffron-900"
              required
            />
          </div>
        </div>

        {/* Birth Place with Autocomplete */}
        <div className="space-y-1 relative" ref={dropdownRef}>
          <label className="font-bold text-text-secondary flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {language === 'hi' ? 'जन्म स्थान' : 'Birth Place'}
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder={language === 'hi' ? 'शहर का नाम खोजें...' : 'Search city...'}
              value={pobQuery}
              onChange={(e) => {
                setPobQuery(e.target.value);
                setShowDropdown(true);
              }}
              onFocus={() => setShowDropdown(true)}
              className="w-full p-2.5 pl-9 rounded-lg border border-border-color bg-bg-primary text-text-primary focus:outline-none focus:ring-1 focus:ring-saffron-900"
              required
            />
            <Search className="absolute left-3 top-3 w-4 h-4 text-text-secondary/50" />
          </div>

          {/* Autocomplete Dropdown */}
          {showDropdown && (pobResults.length > 0 || loadingPob) && (
            <div className="absolute left-0 right-0 mt-1 max-h-48 overflow-y-auto bg-card-bg border border-border-color rounded-lg shadow-lg z-50 divide-y divide-border-color/20 solid-dropdown">
              {loadingPob ? (
                <div className="p-3 text-center text-text-secondary/60">Searching locations...</div>
              ) : (
                pobResults.map((item, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleSelectPob(item)}
                    className="w-full text-left p-2.5 hover:bg-saffron-900/10 text-text-primary transition-colors flex items-center gap-2"
                  >
                    <MapPin className="w-3.5 h-3.5 text-saffron-900" />
                    <span className="truncate">{item.name}</span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {/* Coordinates Display */}
        <div className="grid grid-cols-3 gap-2 bg-bg-secondary p-3 rounded-lg border border-border-color/30 text-[10px] text-text-secondary leading-relaxed">
          <div>
            <strong>Lat:</strong> {parseFloat(lat).toFixed(4)}
          </div>
          <div>
            <strong>Lng:</strong> {parseFloat(lng).toFixed(4)}
          </div>
          <div>
            <strong>TZ Offset:</strong> {timezoneOffset >= 0 ? `+${timezoneOffset}` : timezoneOffset}h
          </div>
        </div>

        {/* Gender */}
        <div className="space-y-1">
          <label className="font-bold text-text-secondary">
            {language === 'hi' ? 'लिंग' : 'Gender'}
          </label>
          <div className="flex bg-bg-primary p-1 rounded-lg border border-border-color gap-1">
            <button
              type="button"
              onClick={() => setGender('female')}
              className={`flex-1 py-1.5 rounded-md font-bold transition-all ${
                gender === 'female' ? 'bg-saffron-900 text-white shadow-xs' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {language === 'hi' ? 'महिला' : 'Female'}
            </button>
            <button
              type="button"
              onClick={() => setGender('male')}
              className={`flex-1 py-1.5 rounded-md font-bold transition-all ${
                gender === 'male' ? 'bg-saffron-900 text-white shadow-xs' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {language === 'hi' ? 'पुरुष' : 'Male'}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-2.5 rounded-xl bg-saffron-900 hover:bg-saffron-900/90 text-white font-bold transition-all"
        >
          {language === 'hi' ? 'ज्योतिष गणना शुरू करें' : 'Start Jyotish Calculation'}
        </button>
      </form>
    </div>
  );
}
