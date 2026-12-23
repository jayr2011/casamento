"use client";

import { useEffect, useRef, useState } from "react";
import type { LiquidGlassToastData } from "@/components/LiquidGlassToast";

export function useToast() {
  const [toast, setToast] = useState<LiquidGlassToastData | null>(null);
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function showToast(data: LiquidGlassToastData) {
    setToast(data);
    setVisible(true);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setVisible(false);
    }, 2800);
  }

  return { toast, visible, showToast };
}
