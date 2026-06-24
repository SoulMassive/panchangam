import React, { useState, useEffect } from 'react';
import { Moon, Clock, Compass } from 'lucide-react';

export default function MoonriseWidget({ moonriseTime }) {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    if (!moonriseTime || moonriseTime === '--:--') {
      setTimeLeft('Timing calculations pending');
      return;
    }

    const timer = setInterval(() => {
      // Parse moonriseTime (e.g. "10:42 PM" or "22:42")
      const now = new Date();
      const timeParts = moonriseTime.match(/(\d+):(\d+)\s*(AM|PM)?/i);
      if (!timeParts) {
        setTimeLeft('');
        return;
      }

      let hours = parseInt(timeParts[1]);
      const minutes = parseInt(timeParts[2]);
      const ampm = timeParts[3];

      if (ampm) {
        if (ampm.toUpperCase() === 'PM' && hours < 12) hours += 12;
        if (ampm.toUpperCase() === 'AM' && hours === 12) hours = 0;
      }

      const target = new Date(now);
      target.setHours(hours, minutes, 0, 0);

      // If target time is in the past for today, assume it refers to next moonrise cycle
      if (target.getTime() < now.getTime()) {
        target.setDate(target.getDate() + 1);
      }

      const diff = target.getTime() - now.getTime();
      const diffHrs = Math.floor(diff / (1000 * 60 * 60));
      const diffMins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

      if (diffHrs === 0 && diffMins === 0) {
        setTimeLeft('Moonrise has occurred!');
      } else {
        setTimeLeft(`${diffHrs}h ${diffMins}m remaining until moonrise`);
      }
    }, 60000);

    // Initial run
    const now = new Date();
    const timeParts = moonriseTime.match(/(\d+):(\d+)\s*(AM|PM)?/i);
    if (timeParts) {
      let hours = parseInt(timeParts[1]);
      const minutes = parseInt(timeParts[2]);
      const ampm = timeParts[3];
      if (ampm) {
        if (ampm.toUpperCase() === 'PM' && hours < 12) hours += 12;
        if (ampm.toUpperCase() === 'AM' && hours === 12) hours = 0;
      }
      const target = new Date(now);
      target.setHours(hours, minutes, 0, 0);
      if (target.getTime() < now.getTime()) {
        target.setDate(target.getDate() + 1);
      }
      const diff = target.getTime() - now.getTime();
      const diffHrs = Math.floor(diff / (1000 * 60 * 60));
      const diffMins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      setTimeLeft(`${diffHrs}h ${diffMins}m remaining until moonrise`);
    }

    return () => clearInterval(timer);
  }, [moonriseTime]);

  return (
    <div className="bg-gradient-to-br from-[#1A237E] to-[#311B92] text-white border border-[#3f51b5]/30 rounded-2xl p-5 flex flex-col items-center text-center shadow-md space-y-4 font-sans relative overflow-hidden">
      {/* Decorative stars */}
      <div className="absolute top-2 left-3 text-white/10 text-xs">★</div>
      <div className="absolute top-8 right-6 text-white/15 text-sm">✦</div>
      <div className="absolute bottom-4 left-6 text-white/5 text-lg">★</div>

      <h4 className="text-xs font-black uppercase tracking-wider text-indigo-200 flex items-center gap-1.5">
        <Compass className="w-4 h-4 text-gold" />
        Moon Sighting Window
      </h4>

      {/* Styled crescent Moon SVG */}
      <div className="relative w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/10 shadow-inner">
        <svg className="w-10 h-10 text-gold drop-shadow-[0_0_8px_rgba(255,215,0,0.6)]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.3 22h-.1c-5.5 0-10-4.5-10-10S6.7 2 12.2 2c.7 0 1.4.1 2.1.2.4.1.7.5.6.9-.1.4-.4.7-.8.7-4.1 0-7.5 3.4-7.5 7.5s3.4 7.5 7.5 7.5c.4 0 .8-.2.9-.6.2-.4 0-.8-.3-.9-.6-.4-1-.9-1.2-1.5-.1-.4.1-.8.5-.9.4-.1.8.1.9.5.5 1.1 1.5 1.8 2.7 1.8.4 0 .8-.3.9-.7s-.2-.8-.6-.9c-.9-.3-1.6-1.1-1.9-2-.1-.4.1-.8.5-.9.4-.1.8.1.9.5.3.8 1.1 1.3 2 1.3.4 0 .8-.3.9-.7s-.2-.8-.6-.9c-.9-.3-1.6-1.1-1.9-2.1v-.1c5-2.2 7.7 3.5 4.3 7.6-1.7 2.1-4.2 3.3-6.9 3.3z" />
          <path d="M21 12.7c-.1-.3-.4-.5-.7-.4-.8.1-1.6-.2-2.2-.8-.6-.6-.9-1.4-.8-2.2.1-.3-.1-.7-.4-.8-.3-.1-.7.1-.8.4-.2 1.1.2 2.3 1 3.1.8.8 2 1.2 3.1 1 .3 0 .5-.3.6-.7z" className="opacity-40" />
        </svg>
      </div>

      <div className="space-y-1">
        <span className="text-[10px] text-indigo-300 block uppercase font-bold">Moonrise Time</span>
        <span className="text-xl font-bold font-mono tracking-wide text-gold flex items-center justify-center gap-1.5">
          <Clock className="w-5 h-5 shrink-0" />
          {moonriseTime || '--:--'}
        </span>
      </div>

      {timeLeft && (
        <div className="bg-white/10 px-3 py-1.5 rounded-xl text-[10px] font-bold tracking-wide border border-white/5 uppercase text-indigo-200">
          {timeLeft}
        </div>
      )}
    </div>
  );
}
