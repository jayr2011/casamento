"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface PixCopyBlockProps {
  variant?: "light" | "dark";
}

const PIX_KEY = "casamento.jairyaimee@gmail.com";

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      return document.execCommand("copy");
    } finally {
      textarea.remove();
    }
  }
}

export function PixCopyBlock({ variant = "light" }: Readonly<PixCopyBlockProps>) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const success = await copyToClipboard(PIX_KEY);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  }

  if (variant === "dark") {
    return (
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
        {copied ? (
          <p className="text-secondary-fixed font-label-sm text-label-sm mt-2 transition-all duration-300">
            Chave PIX copiada com sucesso para a área de transferência!
          </p>
        ) : null}
        <p className="sr-only" aria-live="polite">
          {copied ? "Chave PIX copiada para a área de transferência." : ""}
        </p>
      </div>
    );
  }

  return (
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
        {copied ? "Chave PIX copiada para a área de transferência." : ""}
      </p>
    </div>
  );
}
