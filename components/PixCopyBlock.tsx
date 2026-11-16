"use client";

import { useState } from "react";
import { Check, Copy, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface PixCopyBlockProps {
  variant?: "light" | "dark";
}

const PIX_KEY = "casamento.jairyaimee@gmail.com";

export function PixCopyBlock({ variant = "light" }: PixCopyBlockProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PIX_KEY);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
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
              <Check className="h-[18px] w-[18px]" strokeWidth={1.75} />
            ) : (
              <Copy className="h-[18px] w-[18px]" strokeWidth={1.5} />
            )}
            <span>{copied ? "Copiado!" : "Copiar Chave"}</span>
          </Button>
        </div>
        {copied ? (
          <p className="text-secondary-fixed font-label-sm text-label-sm mt-2 transition-all duration-300">
            ✓ Chave PIX copiada com sucesso para a área de transferência!
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-2xl p-space-sm flex flex-col sm:flex-row items-center justify-between gap-space-sm shadow-sm max-w-lg">
      <div className="flex items-center gap-space-sm px-space-xs truncate w-full sm:w-auto">
        <KeyRound
          className="h-6 w-6 text-secondary shrink-0"
          strokeWidth={1.5}
        />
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
          <Check className="h-[18px] w-[18px]" strokeWidth={1.75} />
        ) : (
          <Copy className="h-[18px] w-[18px]" strokeWidth={1.5} />
        )}
        <span>{copied ? "Copiado!" : "Copiar Chave"}</span>
      </Button>
    </div>
  );
}
