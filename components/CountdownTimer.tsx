"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";

const TARGET_TIMESTAMP = new Date("2025-10-24T16:00:00").getTime();

interface TimeLeft {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

const DEFAULT_DISPLAY: TimeLeft = {
  days: "214",
  hours: "14",
  minutes: "36",
  seconds: "52",
};

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(DEFAULT_DISPLAY);

  useEffect(() => {
    function updateCountdown() {
      const diff = TARGET_TIMESTAMP - Date.now();
      if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft({
          days: String(days).padStart(2, "0"),
          hours: String(hours).padStart(2, "0"),
          minutes: String(minutes).padStart(2, "0"),
          seconds: String(seconds).padStart(2, "0"),
        });
      }
    }

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { value: timeLeft.days, label: "Dias" },
    { value: timeLeft.hours, label: "Horas" },
    { value: timeLeft.minutes, label: "Min" },
    { value: timeLeft.seconds, label: "Seg" },
  ];

  return (
    <Card className="w-full max-w-md bg-surface-container border-0 rounded-2xl p-space-md shadow-sm mb-space-lg">
      <div className="flex items-center justify-between gap-space-xs text-center">
        {units.map((unit, idx) => (
          <div key={unit.label} className="contents">
            <Card className="flex-1 bg-surface-container-lowest border-0 rounded-xl py-space-sm px-1 shadow-sm">
              <span className="block font-headline-md text-headline-md text-primary font-bold">
                {unit.value}
              </span>
              <span className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                {unit.label}
              </span>
            </Card>
            {idx < units.length - 1 ? (
              <span className="text-primary font-bold text-headline-sm mb-3">
                :
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </Card>
  );
}
