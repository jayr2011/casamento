"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  CheckCircleIcon,
  CompassIcon,
  DeviceMobileIcon,
  DownloadSimpleIcon,
  ExportIcon,
  PlusSquareIcon,
  XIcon,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

interface NavigatorWithStandalone extends Navigator {
  standalone?: boolean;
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

type InstallPlatform = "ios" | "android" | null;

const INSTALL_DISMISSED_KEY = "pwa-install-dismissed-at";
const INSTALL_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000;
const INSTALL_AUTO_OPEN_DELAY_MS = 1500;

const EMPTY_SUBSCRIBE = () => () => {};

function subscribeStandalone(callback: () => void) {
  const mq = window.matchMedia("(display-mode: standalone)");
  mq.addEventListener("change", callback);
  window.addEventListener("appinstalled", callback);
  return () => {
    mq.removeEventListener("change", callback);
    window.removeEventListener("appinstalled", callback);
  };
}

function getStandaloneSnapshot() {
  const nav = window.navigator as NavigatorWithStandalone;
  return window.matchMedia("(display-mode: standalone)").matches || nav.standalone === true;
}

function detectPlatform(): InstallPlatform {
  const { userAgent, platform, maxTouchPoints } = window.navigator;
  if (/iPad|iPhone|iPod/.test(userAgent) || (platform === "MacIntel" && maxTouchPoints > 1)) {
    return "ios";
  }
  if (/Android/i.test(userAgent)) {
    return "android";
  }
  return null;
}

function isWithinDismissCooldown() {
  try {
    const raw = window.localStorage.getItem(INSTALL_DISMISSED_KEY);
    if (!raw) return false;
    const dismissedAt = Number(raw);
    return (
      Number.isFinite(dismissedAt) &&
      dismissedAt > 0 &&
      Date.now() - dismissedAt < INSTALL_COOLDOWN_MS
    );
  } catch {
    return false;
  }
}

function persistDismissed() {
  try {
    window.localStorage.setItem(INSTALL_DISMISSED_KEY, String(Date.now()));
  } catch {
    return;
  }
}

function InstallStep({ icon, children }: Readonly<{ icon: ReactNode; children: ReactNode }>) {
  return (
    <li className="flex items-center gap-3 rounded-2xl border border-white/75 bg-white/55 px-3.5 py-3 shadow-[inset_0_1px_1px_rgba(255,255,255,0.92),0_4px_12px_-4px_rgba(41,16,12,0.08)]">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/80 bg-white/80 text-primary-container shadow-sm">
        {icon}
      </span>
      <span className="leading-snug">{children}</span>
    </li>
  );
}

export function PwaInstallButton() {
  const isClient = useSyncExternalStore(
    EMPTY_SUBSCRIBE,
    () => true,
    () => false,
  );
  const isStandalone = useSyncExternalStore(
    subscribeStandalone,
    getStandaloneSnapshot,
    () => false,
  );

  const [installedViaEvent, setInstalledViaEvent] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  const platform = isClient ? detectPlatform() : null;
  const canInstall = platform === "ios" || (platform === "android" && deferredPrompt !== null);
  const shouldShow = isClient && canInstall && !isStandalone && !installedViaEvent;

  useEffect(() => {
    const handleAppInstalled = () => {
      setInstalledViaEvent(true);
      setSheetOpen(false);
      setDeferredPrompt(null);
    };

    window.addEventListener("appinstalled", handleAppInstalled);
    return () => {
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  useEffect(() => {
    if (platform !== "android") return;

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, [platform]);

  useEffect(() => {
    if (!shouldShow) return;
    if (isWithinDismissCooldown()) return;

    const timerId = window.setTimeout(() => {
      setSheetOpen(true);
    }, INSTALL_AUTO_OPEN_DELAY_MS);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [shouldShow]);

  if (!shouldShow) {
    return null;
  }

  const handleOpenChange = (nextOpen: boolean) => {
    setSheetOpen(nextOpen);
    if (!nextOpen) {
      persistDismissed();
    }
  };

  const handleNativeInstall = async () => {
    if (!deferredPrompt) return;
    setSheetOpen(false);
    try {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "dismissed") {
        persistDismissed();
      }
    } finally {
      setDeferredPrompt(null);
    }
  };

  const handleButtonClick = () => {
    if (platform === "android") {
      void handleNativeInstall();
      return;
    }
    setSheetOpen(true);
  };

  const isIos = platform === "ios";

  return (
    <>
      <Button type="button" variant="surface" size="sm" onClick={handleButtonClick}>
        <DownloadSimpleIcon className="h-4 w-4" weight="bold" aria-hidden="true" />
        <span>Instalar App</span>
      </Button>

      <DialogPrimitive.Root open={sheetOpen} onOpenChange={handleOpenChange}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="liquid-glass-sheet-overlay fixed inset-0 z-70" />
          <DialogPrimitive.Content className="liquid-glass-sheet-panel fixed inset-x-0 bottom-0 z-80 mx-auto w-full max-w-md px-3 pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] pt-4 focus:outline-none">
            <div className="liquid-glass-sheet overflow-hidden rounded-4xl px-5 pb-5 pt-3 text-on-surface sm:px-6 sm:pb-6">
              <div className="relative z-10">
                <div
                  aria-hidden="true"
                  className="mx-auto mb-3 h-1 w-10 rounded-full bg-on-surface/20"
                />

                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <DialogPrimitive.Title className="font-headline-sm text-headline-sm font-semibold tracking-tight text-primary">
                      {isIos ? "Instalar no iPhone ou iPad" : "Instalar no Android"}
                    </DialogPrimitive.Title>
                    <DialogPrimitive.Description className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                      {isIos
                        ? "Adicione o site do casamento à tela inicial para abrir como um aplicativo."
                        : "Instale o site do casamento no seu celular para abrir como um aplicativo."}
                    </DialogPrimitive.Description>
                  </div>

                  <DialogPrimitive.Close
                    aria-label="Fechar"
                    className="liquid-glass-btn liquid-glass-btn-icon flex h-8.5 w-8.5 shrink-0 cursor-pointer items-center justify-center rounded-full text-on-surface-variant hover:text-primary"
                  >
                    <XIcon className="h-4 w-4" weight="bold" aria-hidden="true" />
                  </DialogPrimitive.Close>
                </div>

                {isIos ? (
                  <>
                    <ol className="mt-5 flex flex-col gap-2.5 font-body-sm text-body-sm text-on-surface">
                      <InstallStep
                        icon={
                          <ExportIcon className="h-4.5 w-4.5" weight="bold" aria-hidden="true" />
                        }
                      >
                        1. Toque no ícone de <strong>Compartilhar</strong> na barra do navegador.
                      </InstallStep>
                      <InstallStep
                        icon={
                          <PlusSquareIcon
                            className="h-4.5 w-4.5"
                            weight="bold"
                            aria-hidden="true"
                          />
                        }
                      >
                        2. Role as opções e toque em{" "}
                        <strong>&ldquo;Adicionar à Tela de Início&rdquo;</strong>.
                      </InstallStep>
                      <InstallStep
                        icon={
                          <CheckCircleIcon
                            className="h-4.5 w-4.5"
                            weight="bold"
                            aria-hidden="true"
                          />
                        }
                      >
                        3. Toque em <strong>&ldquo;Adicionar&rdquo;</strong> no canto superior
                        direito para confirmar.
                      </InstallStep>
                    </ol>

                    <p className="mt-4 flex items-start gap-2 rounded-2xl border border-white/60 bg-white/40 px-3.5 py-2.5 text-xs leading-relaxed text-on-surface-variant">
                      <CompassIcon
                        className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                        weight="bold"
                        aria-hidden="true"
                      />
                      <span>
                        Abriu pelo WhatsApp ou Instagram? Toque para abrir no Safari primeiro.
                      </span>
                    </p>

                    <DialogPrimitive.Close asChild>
                      <Button type="button" variant="default" className="mt-4 w-full rounded-full">
                        Entendi
                      </Button>
                    </DialogPrimitive.Close>
                  </>
                ) : (
                  <>
                    <ul className="mt-5 flex flex-col gap-2.5 font-body-sm text-body-sm text-on-surface">
                      <InstallStep
                        icon={
                          <DeviceMobileIcon
                            className="h-4.5 w-4.5"
                            weight="bold"
                            aria-hidden="true"
                          />
                        }
                      >
                        Acesso rápido direto da <strong>tela inicial</strong>, sem precisar abrir o
                        navegador.
                      </InstallStep>
                    </ul>

                    <Button
                      type="button"
                      variant="default"
                      className="mt-4 w-full rounded-full"
                      onClick={() => void handleNativeInstall()}
                    >
                      Instalar agora
                    </Button>
                    <DialogPrimitive.Close asChild>
                      <Button type="button" variant="surface" className="mt-2 w-full rounded-full">
                        Agora não
                      </Button>
                    </DialogPrimitive.Close>
                  </>
                )}
              </div>
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </>
  );
}
