import React, { useState, useEffect } from 'react';

export default function CountdownTimer({ targetTime, label = "Starts in", onComplete }) {
  const [timeLeft, setTimeLeft] = useState(0); // seconds remaining

  useEffect(() => {
    const calculateSecondsRemaining = () => {
      let targetDate;

      if (targetTime instanceof Date) {
        targetDate = targetTime;
      } else if (typeof targetTime === 'number') {
        // Decimal hours of today
        const today = new Date();
        const hrs = Math.floor(targetTime);
        const mins = Math.floor((targetTime - hrs) * 60);
        const secs = Math.floor(((targetTime - hrs) * 60 - mins) * 60);
        
        targetDate = new Date(today.getFullYear(), today.getMonth(), today.getDate(), hrs, mins, secs);
        
        // If the calculated target is in the past, it might be for tomorrow
        if (targetDate.getTime() < Date.now()) {
          targetDate.setDate(targetDate.getDate() + 1);
        }
      } else {
        return 0;
      }

      const diffMs = targetDate.getTime() - Date.now();
      return Math.max(0, Math.floor(diffMs / 1000));
    };

    const updateTimer = () => {
      const remaining = calculateSecondsRemaining();
      setTimeLeft(remaining);
      if (remaining <= 0 && onComplete) {
        onComplete();
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [targetTime, onComplete]);

  const formatSeconds = (totalSecs) => {
    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    const s = totalSecs % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const isCritical = timeLeft < 300; // less than 5 mins

  return (
    <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl border text-xs font-bold font-mono transition-all duration-300 ${
      isCritical 
        ? 'bg-red-500/10 border-red-500 text-red-650 animate-pulse' 
        : 'bg-bg-secondary border-border-color text-text-primary'
    }`}>
      <span className="text-[10px] uppercase font-sans font-bold text-text-secondary tracking-wider">
        {label}:
      </span>
      <span>{formatSeconds(timeLeft)}</span>
    </div>
  );
}
