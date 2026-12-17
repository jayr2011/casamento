"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import {
  CheckIcon,
  CopyIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LiquidGlassFilter } from "@/components/LiquidGlassFilter";

interface PixCopyBlockProps {
  variant?: "light" | "dark";
}

interface CopyToast {
  kind: "success" | "error";
  message: string;
}

const PIX_KEY = "memeamajair@gmail.com";
const EMPTY_SUBSCRIBE = () => () => {};

async function copyToClipboard(text: string): Promise<void> {
  await navigator.clipboard.writeText(text);
}

export function PixCopyBlock({ variant = "light" }: Readonly<PixCopyBlockProps>) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [toastContent, setToastContent] = useState<CopyToast | null>(null);
  const [toastVisible, setToastVisible] = useState(false);

  const copiedTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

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

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  function showToast(toast: CopyToast) {
    setToastContent(toast);
    setToastVisible(true);

    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2800);
  }

  async function handleCopy() {
    setCopyFailed(false);
    try {
      await copyToClipboard(PIX_KEY);
      setCopied(true);
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      copiedTimerRef.current = window.setTimeout(() => setCopied(false), 3000);
      showToast({
        kind: "success",
        message: "Chave PIX copiada!",
      });
    } catch {
      setCopied(false);
      setCopyFailed(true);
      showToast({
        kind: "error",
        message: "Não foi possível copiar a chave PIX.",
      });
    }
  }

  let statusMessage = "";
  if (copied) {
    statusMessage = "Chave PIX copiada para a área de transferência.";
  } else if (copyFailed) {
    statusMessage = "Não foi possível copiar a chave PIX. Selecione e copie manualmente.";
  }

  const toastPortal = isClient
    ? createPortal(
        <>
          {supportsSvgRefraction && toastContent ? (
            <LiquidGlassFilter id={toastFilterId} />
          ) : null}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 bottom-[calc(max(0.75rem,env(safe-area-inset-bottom,0px))+5.5rem)] z-[60] flex justify-center px-4 lg:bottom-8"
          >
            <div
              className={`liquid-glass-surface relative flex max-w-full items-center gap-2.5 overflow-hidden rounded-full px-4 py-2.5 text-primary-container motion-safe:transition-[opacity,transform] motion-safe:duration-[420ms] motion-safe:ease-[cubic-bezier(0.32,0.72,0,1)] ${
                toastVisible
                  ? "translate-y-0 scale-100 opacity-100"
                  : "translate-y-3 scale-95 opacity-0"
              }`}
            >
              {supportsSvgRefraction && toastContent ? (
                <span
                  aria-hidden="true"
                  className="liquid-glass-refraction"
                  style={{
                    WebkitBackdropFilter: `url(#${toastFilterId})`,
                    backdropFilter: `url(#${toastFilterId})`,
                  }}
                />
              ) : null}
              {toastContent ? (
                <>
                  <span
                    className={`relative z-10 flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full ${
                      toastContent.kind === "success"
                        ? "bg-primary-container text-on-primary"
                        : "bg-error text-on-error"
                    }`}
                  >
                    {toastContent.kind === "success" ? (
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
                    {toastContent.message}
                  </span>
                </>
              ) : null}
            </div>
          </div>
        </>,
        document.body,
      )
    : null;

  if (variant === "dark") {
    return (
      <>
        <div className="w-full max-w-lg mb-8">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed block mb-2 font-semibold">
            Chave PIX Nominal (E-mail)
          </span>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 rounded-xl bg-surface-container-lowest/10 backdrop-blur-md">
            <Input
              type="text"
              readOnly
              value={PIX_KEY}
              aria-label="Chave PIX"
              className="h-10 border-0 bg-transparent px-3 text-on-primary font-body-md text-body-md focus-visible:bg-transparent focus-visible:ring-0 select-all"
            />
            <Button
              type="button"
              onClick={handleCopy}
              className="h-10 px-5 rounded-lg bg-secondary text-on-primary tracking-wider uppercase hover:bg-secondary-fixed hover:text-on-secondary-fixed shrink-0"
            >
              {copied ? (
                <CheckIcon className="h-4.5 w-4.5" weight="bold" aria-hidden="true" />
              ) : (
                <CopyIcon className="h-4.5 w-4.5" weight="regular" aria-hidden="true" />
              )}
              <span>{copied ? "Copiado!" : "Copiar Chave"}</span>
            </Button>
          </div>
          {copyFailed ? (
            <p className="font-label-sm text-label-sm text-error mt-2">
              Não foi possível copiar. Selecione e copie a chave manualmente.
            </p>
          ) : null}
          <p className="sr-only" aria-live="polite">
            {statusMessage}
          </p>
        </div>
        {toastPortal}
      </>
    );
  }

  return (
    <>
      <div className="bg-surface rounded-2xl p-space-sm flex flex-col sm:flex-row items-center justify-between gap-space-sm shadow-sm max-w-lg">
        <div className="flex items-center gap-space-sm px-space-xs truncate w-full sm:w-auto">
          <div className="truncate">
            <span className="block font-label-sm text-label-sm text-on-surface-variant">
              Chave PIX (E-mail):
            </span>
            <span className="font-label-md text-label-md font-semibold text-primary">
              {PIX_KEY}
            </span>
          </div>
        </div>
        <Button
          type="button"
          variant="surface"
          onClick={handleCopy}
          className="w-full sm:w-auto text-on-surface shrink-0"
        >
          {copied ? (
            <CheckIcon className="h-4.5 w-4.5" weight="bold" aria-hidden="true" />
          ) : (
            <CopyIcon className="h-4.5 w-4.5" weight="regular" aria-hidden="true" />
          )}
          <span>{copied ? "Copiado!" : "Copiar Chave"}</span>
        </Button>
        <p className="sr-only" aria-live="polite">
          {statusMessage}
        </p>
      </div>
      {copyFailed ? (
        <p className="font-body-sm text-body-sm text-error mt-2">
          Não foi possível copiar. Selecione e copie a chave manualmente.
        </p>
      ) : null}
      {toastPortal}
    </>
  );
}
