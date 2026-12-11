"use client";

import { useEffect, useState } from "react";

export function useLiveClock(timezone: string) {
  const [timeLabel, setTimeLabel] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setTimeLabel(`${formatted} WIB`);
      } catch {
        setTimeLabel("19:25 WIB");
      }
    };

    updateClock();
    const interval = setInterval(updateClock, 15_000);
    return () => clearInterval(interval);
  }, [timezone]);

  return timeLabel;
}