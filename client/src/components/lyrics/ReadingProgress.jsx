import React, { useState, useEffect } from 'react';

// Utility helper functions to fetch/save progress across pages
export const saveReadingProgress = (type, slug, data) => {
  try {
    const key = `lyrics-progress-${type}-${slug}`;
    localStorage.setItem(key, JSON.stringify({
      ...data,
      timestamp: Date.now()
    }));
  } catch (e) {
    console.error("Error saving progress:", e);
  }
};

export const getReadingProgress = (type, slug) => {
  try {
    const key = `lyrics-progress-${type}-${slug}`;
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
};

export default function ReadingProgress({ progressKey, title }) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (!progressKey) return;

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;
      const progress = (window.scrollY / totalHeight) * 100;
      const clamped = Math.min(Math.max(progress, 0), 100);
      setScrollProgress(clamped);

      // Debounce/throttle saving scroll value
      saveReadingProgress('scroll', progressKey, {
        scrollPercent: clamped,
        scrollY: window.scrollY,
        title
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [progressKey, title]);

  return (
    <div className="fixed top-16 left-0 right-0 h-1.5 bg-[#FFF8E7] dark:bg-[#1E140C] z-[75] print:hidden">
      <div 
        className="h-full bg-gradient-to-r from-saffron-900 via-[#F5A623] to-[#8B1A00] transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
}
