"use client";

import { useId, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { CheckIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { LiquidGlassFilter } from "@/components/LiquidGlassFilter";

export interface LiquidGlassToastData {
  kind: "success" | "error";
  message: string;
}

export interface LiquidGlassToastProps {
  toast: LiquidGlassToastData | null;
  visible: boolean;
}

const EMPTY_SUBSCRIBE = () => () => {};

export function LiquidGlassToast({
  toast,
  visible,
}: Readonly<LiquidGlassToastProps>) {
  const isClient = useSyncExternalStore(
    EMPTY_SUBSCRIBE,
    () => true,
    () => false,
  );
  const supportsSvgRefraction =
    isClient &&
    "chrome" in window &&
    !/iPad|iPhone|iPod/.test(navigator.userAgent);

  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const toastFilterId = `liquid-glass-toast-refract-${reactId}`;

  if (!isClient) {
    return null;
  }

  return createPortal(
    <>
      {supportsSvgRefraction && toast ? (
        <LiquidGlassFilter id={toastFilterId} />
      ) : null}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-[calc(max(0.75rem,env(safe-area-inset-bottom,0px))+5.5rem)] z-[60] flex justify-center px-4 lg:bottom-8"
      >
        <div
          className={`liquid-glass-surface relative flex max-w-[min(100%,28rem)] items-center gap-2.5 overflow-hidden rounded-2xl sm:rounded-full px-4 py-2.5 text-primary-container motion-safe:transition-[opacity,transform] motion-safe:duration-[420ms] motion-safe:ease-[cubic-bezier(0.32,0.72,0,1)] ${
            visible
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-3 scale-95 opacity-0"
          }`}
        >
          {supportsSvgRefraction && toast ? (
            <span
              aria-hidden="true"
              className="liquid-glass-refraction"
              style={{
                WebkitBackdropFilter: `url(#${toastFilterId})`,
                backdropFilter: `url(#${toastFilterId})`,
              }}
            />
          ) : null}
          {toast ? (
            <>
              <span
                className={`relative z-10 flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full ${
                  toast.kind === "success"
                    ? "bg-primary-container text-on-primary"
                    : "bg-error text-on-error"
                }`}
              >
                {toast.kind === "success" ? (
                  <CheckIcon
                    className="h-3.5 w-3.5"
                    weight="bold"
                    aria-hidden="true"
                  />
                ) : (
                  <WarningCircleIcon
                    className="h-4 w-4"
                    weight="bold"
                    aria-hidden="true"
                  />
                )}
              </span>
              <span className="relative z-10 font-label-md text-label-md font-semibold tracking-tight">
                {toast.message}
              </span>
            </>
          ) : null}
        </div>
      </div>
    </>,
    document.body,
  );
}
