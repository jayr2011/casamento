"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import type { Invite, InviteStatus } from "./rsvp-api";

const STATUS_CONTENT: Record<
  InviteStatus,
  { label: string; description: string; action: string }
> = {
  pendente: {
    label: "Aguardando resposta",
    description: "Este convite ainda não possui uma confirmação registrada.",
    action: "Confirmar Presença no Casamento",
  },
  confirmado: {
    label: "Presença confirmada",
    description:
      "Já existe uma confirmação registrada. Ao continuar, ela será atualizada.",
    action: "Atualizar Confirmação",
  },
  recusado: {
    label: "Presença recusada",
    description:
      "No momento este convite consta como recusado. Ao continuar, a resposta será atualizada para confirmado.",
    action: "Atualizar para Confirmado",
  },
};

interface RsvpInviteReviewProps {
  invite: Invite;
  error?: string;
  isConfirming: boolean;
  onConfirm: () => void;
  onUseAnotherCode: () => void;
}

export function RsvpInviteReview({
  invite,
  error,
  isConfirming,
  onConfirm,
  onUseAnotherCode,
}: RsvpInviteReviewProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const statusContent = STATUS_CONTENT[invite.status];

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="flex flex-col gap-7">
      <div className="space-y-2">
        <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
          Convite encontrado
        </span>
        <h3
          ref={headingRef}
          tabIndex={-1}
          className="font-headline-md text-headline-md text-primary focus:outline-none"
        >
          {invite.nome}
        </h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Código{" "}
          <span className="font-semibold tracking-[0.2em] text-on-surface">
            {invite.codigo}
          </span>
        </p>
      </div>

      <div className="rounded-xl border border-outline-variant/40 bg-surface-container-low p-5">
        <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">
          Status atual
        </span>
        <p className="font-label-lg text-label-lg text-primary mt-1">
          {statusContent.label}
        </p>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 leading-relaxed">
          {statusContent.description}
        </p>
      </div>

      {error ? (
        <p role="alert" className="font-body-sm text-body-sm text-error">
          {error}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 pt-1">
        <Button
          type="button"
          size="pill"
          disabled={isConfirming}
          onClick={onConfirm}
          className="w-full h-auto whitespace-normal text-center px-5 py-3.5 sm:px-8 sm:py-4 text-label-md sm:text-label-lg uppercase tracking-wide sm:tracking-wider"
        >
          {isConfirming ? "Confirmando..." : statusContent.action}
        </Button>
        <Button
          type="button"
          variant="surface"
          size="pill"
          disabled={isConfirming}
          onClick={onUseAnotherCode}
          className="w-full h-auto px-5 py-3 uppercase tracking-wide"
        >
          Usar Outro Código
        </Button>
      </div>
    </div>
  );
}
