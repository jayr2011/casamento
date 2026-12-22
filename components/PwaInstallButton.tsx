"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  CheckCircleIcon,
  DownloadSimpleIcon,
  ExportIcon,
  PlusSquareIcon,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
  prompt(): Promise<void>;
}

interface NavigatorWithStandalone extends Navigator {
  standalone?: boolean;
}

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
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    nav.standalone === true
  );
}

function isIosDevice() {
  return (
    /iPad|iPhone|iPod/.test(window.navigator.userAgent) ||
    (window.navigator.platform === "MacIntel" &&
      window.navigator.maxTouchPoints > 1)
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

  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installedViaEvent, setInstalledViaEvent] = useState(false);
  const [iosDialogOpen, setIosDialogOpen] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setInstalledViaEvent(true);
      setIosDialogOpen(false);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt,
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  if (!isClient || isStandalone || installedViaEvent) {
    return null;
  }

  const isIos = isIosDevice();

  if (deferredPrompt) {
    const handleInstallClick = async () => {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setDeferredPrompt(null);
      }
    };

    return (
      <Button
        type="button"
        variant="surface"
        size="sm"
        onClick={handleInstallClick}
      >
        <DownloadSimpleIcon className="h-4 w-4" weight="bold" aria-hidden="true" />
        <span>Instalar App</span>
      </Button>
    );
  }

  if (isIos) {
    return (
      <>
        <Button
          type="button"
          variant="surface"
          size="sm"
          onClick={() => setIosDialogOpen(true)}
        >
          <DownloadSimpleIcon className="h-4 w-4" weight="bold" aria-hidden="true" />
          <span>Instalar App</span>
        </Button>

        <Dialog open={iosDialogOpen} onOpenChange={setIosDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Instalar no iPhone ou iPad</DialogTitle>
              <DialogDescription>
                Adicione o site do casamento à tela inicial para abrir como um
                aplicativo.
              </DialogDescription>
            </DialogHeader>

            <ol className="flex flex-col gap-4 mt-2 text-on-surface font-body-sm text-body-sm">
              <li className="flex items-start gap-3">
                <span className="shrink-0 h-8 w-8 rounded-full bg-surface-container flex items-center justify-center text-primary-container">
                  <ExportIcon className="h-4 w-4" weight="bold" aria-hidden="true" />
                </span>
                <span className="leading-relaxed">
                  1. Toque no ícone de <strong>Compartilhar</strong> na barra do
                  navegador.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="shrink-0 h-8 w-8 rounded-full bg-surface-container flex items-center justify-center text-primary-container">
                  <PlusSquareIcon className="h-4 w-4" weight="bold" aria-hidden="true" />
                </span>
                <span className="leading-relaxed">
                  2. Role as opções e toque em{" "}
                  <strong>&ldquo;Adicionar à Tela de Início&rdquo;</strong>.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="shrink-0 h-8 w-8 rounded-full bg-surface-container flex items-center justify-center text-primary-container">
                  <CheckCircleIcon className="h-4 w-4" weight="bold" aria-hidden="true" />
                </span>
                <span className="leading-relaxed">
                  3. Toque em <strong>&ldquo;Adicionar&rdquo;</strong> no canto
                  superior direito para confirmar.
                </span>
              </li>
            </ol>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  return null;
}
