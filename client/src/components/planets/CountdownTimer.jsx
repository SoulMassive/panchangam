import React, { useState, useEffect } from 'react';

export default function CountdownTimer({ targetDate, compact = false }) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    }

    return timeLeft;
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const timerComponents = [];

  Object.keys(timeLeft).forEach((interval) => {
    if (timeLeft[interval] !== undefined) {
      timerComponents.push(
        <div key={interval} className="flex flex-col items-center">
          <div className="bg-[#FFF8E7] dark:bg-[#1E140C] border border-[#F5A623]/30 px-3 py-2 rounded-xl text-saffron-900 font-mono font-bold text-lg">
            {String(timeLeft[interval]).padStart(2, '0')}
          </div>
          <span className="text-[9px] uppercase tracking-wider text-text-secondary/60 mt-1 font-bold">
            {interval}
          </span>
        </div>
      );
    }
  });

  if (timerComponents.length === 0) {
    return (
      <span className="text-xs font-bold text-text-secondary/50 italic">
        Event Completed
      </span>
    );
  }

  if (compact) {
    return (
      <div className="flex items-center space-x-1 font-mono text-xs font-bold text-saffron-900">
        <span>{timeLeft.days}d</span>
        <span>{timeLeft.hours}h</span>
        <span>{timeLeft.minutes}m</span>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-2">
      {timerComponents}
    </div>
  );
}
