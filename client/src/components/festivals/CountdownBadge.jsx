import React from 'react';

export default function CountdownBadge({ targetDate }) {
  if (!targetDate) return null;

  const calculateDays = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(targetDate);
    target.setHours(0, 0, 0, 0);

    const diffMs = target.getTime() - today.getTime();
    return Math.ceil(diffMs / (24 * 60 * 60 * 1000));
  };

  const days = calculateDays();

  if (days < 0) {
    return (
      <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-neutral-400 text-white">
        Concluded
      </span>
    );
  }

  if (days === 0) {
    return (
      <span className="text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full bg-green-600 text-white animate-pulse">
        Today!
      </span>
    );
  }

  if (days === 1) {
    return (
      <span className="text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[var(--countdown-urgent)] text-white">
        Tomorrow
      </span>
    );
  }

  const getBadgeStyle = (d) => {
    if (d <= 3) return 'bg-[var(--countdown-urgent)]';
    if (d <= 7) return 'bg-[var(--countdown-soon)]';
    return 'bg-[var(--countdown-normal)]';
  };

  return (
    <span className={`text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full text-white ${getBadgeStyle(days)}`}>
      In {days} days
    </span>
  );
}
