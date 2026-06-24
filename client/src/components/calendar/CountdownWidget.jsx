import React, { useState, useEffect } from 'react';

export default function CountdownWidget({ festivalName, targetDate }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    completed: false
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      let timeLeftData = {};

      if (difference > 0) {
        timeLeftData = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
          completed: false
        };
      } else {
        timeLeftData = {
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          completed: true
        };
      }
      setTimeLeft(timeLeftData);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const timeBlocks = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds }
  ];

  return (
    <div className="bg-gradient-to-br from-saffron-900 to-amber-800 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute right-0 bottom-0 opacity-10 select-none pointer-events-none transform translate-x-6 translate-y-6">
        <svg width="150" height="150" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
        </svg>
      </div>

      <div className="flex flex-col items-center justify-center space-y-4">
        <span className="text-xs uppercase tracking-widest text-gold font-bold">
          Countdown to
        </span>
        <h3 className="text-xl sm:text-2xl font-serif font-black text-center text-gold drop-shadow-sm">
          {festivalName}
        </h3>
        
        {timeLeft.completed ? (
          <div className="text-center font-bold text-lg text-gold-200 animate-pulse">
            🕉️ The festival has commenced! Shubha {festivalName}! 🕉️
          </div>
        ) : (
          <div className="flex items-center space-x-2 sm:space-x-4">
            {timeBlocks.map((block, idx) => (
              <div key={idx} className="flex flex-col items-center">
                {/* Flip Card Design */}
                <div className="relative bg-bg-primary text-saffron-950 font-serif font-black text-2xl sm:text-4xl w-14 sm:w-20 h-16 sm:h-22 rounded-2xl flex items-center justify-center shadow-lg border border-border-color overflow-hidden">
                  {/* Top half shade overlay */}
                  <div className="absolute top-0 inset-x-0 h-1/2 bg-black/[0.03]" />
                  {/* Middle horizontal fold line */}
                  <div className="absolute top-1/2 inset-x-0 h-[1px] bg-black/10 z-10" />
                  <span>{block.value.toString().padStart(2, '0')}</span>
                </div>
                <span className="text-[10px] sm:text-xs font-bold text-gold/80 uppercase tracking-wider mt-2">
                  {block.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
