'use client';

import { useState, useEffect } from 'react';

export default function CountdownTimer() {
  const targetDate = new Date('2026-07-15T00:00:00+05:30').getTime();

  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isOver: true };
    }

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((diff % (1000 * 60)) / 1000),
      isOver: false,
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!mounted) {
    return (
      <div className="flex gap-3 md:gap-4 justify-center">
        {['Days', 'Hours', 'Min', 'Sec'].map((label) => (
          <div
            key={label}
            className="glass-card rounded-2xl p-3 md:p-4 min-w-[70px] md:min-w-[80px] text-center"
          >
            <div className="text-2xl md:text-3xl font-bold text-white font-heading">
              --
            </div>
            <div className="text-xs text-white/70 uppercase tracking-wider mt-1">
              {label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (timeLeft.isOver) {
    return (
      <div className="glass-card rounded-2xl px-8 py-4 text-center">
        <span className="text-xl font-heading font-bold text-white">
          🚀 Workshop Has Started!
        </span>
      </div>
    );
  }

  const units = [
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hours' },
    { value: timeLeft.minutes, label: 'Min' },
    { value: timeLeft.seconds, label: 'Sec' },
  ];

  return (
    <div className="flex gap-3 md:gap-4 justify-center">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="glass-card rounded-2xl p-3 md:p-4 min-w-[70px] md:min-w-[80px] text-center"
        >
          <div className="text-2xl md:text-3xl font-bold text-white font-heading tabular-nums">
            {String(unit.value).padStart(2, '0')}
          </div>
          <div className="text-xs text-white/70 uppercase tracking-wider mt-1">
            {unit.label}
          </div>
        </div>
      ))}
    </div>
  );
}
