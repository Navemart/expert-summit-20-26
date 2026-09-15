"use client";

import { useEffect, useState } from "react";

export type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

function getTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, done: false };
}

const initialTimeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0, done: false };

export function useCountdown(targetIso: string): TimeLeft {
  // Start from a fixed placeholder so the server-rendered markup matches the
  // client's first render; the real (tick-dependent) value is only computed
  // after mount, avoiding a hydration mismatch.
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(initialTimeLeft);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the SSR placeholder to the real clock-based value right after mount
    setTimeLeft(getTimeLeft(targetIso));
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(targetIso));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetIso]);

  return timeLeft;
}
