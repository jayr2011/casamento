"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Card } from "@/components/ui/card";

// Cerimônia às 16h no horário de Belém (UTC-3, sem horário de verão).
const TARGET_TIMESTAMP = new Date("2027-02-22T16:00:00-03:00").getTime();

const EMPTY_SUBSCRIBE = () => () => {};

interface TimeLeft {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

const PLACEHOLDER_DISPLAY: TimeLeft = {
  days: "--",
  hours: "--",
  minutes: "--",
  seconds: "--",
};

export function CountdownTimer() {
  const isClient = useSyncExternalStore(
    EMPTY_SUBSCRIBE,
    () => true,
    () => false
  );
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(PLACEHOLDER_DISPLAY);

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
    { value: isClient ? timeLeft.days : "--", label: "Dias" },
    { value: isClient ? timeLeft.hours : "--", label: "Horas" },
    { value: isClient ? timeLeft.minutes : "--", label: "Min" },
    { value: isClient ? timeLeft.seconds : "--", label: "Seg" },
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
