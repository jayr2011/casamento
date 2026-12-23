"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import type { Invite, InviteStatus } from "./rsvp-api";
import type { RsvpPendingAction } from "./useRsvpForm";

const STATUS_CONTENT: Record<InviteStatus, { label: string; description: string }> = {
  pendente: {
    label: "Aguardando resposta",
    description: "Este convite ainda não possui uma confirmação registrada.",
  },
  confirmado: {
    label: "Presença confirmada",
    description:
      "Sua presença já está confirmada. Caso não possa mais comparecer, você pode atualizar sua resposta abaixo.",
  },
  recusado: {
    label: "Presença recusada",
    description:
      "No momento este convite consta como recusado. Caso seus planos tenham mudado, você pode confirmar sua presença abaixo.",
  },
};

interface RsvpInviteReviewProps {
  invite: Invite;
  error?: string;
  pendingAction: RsvpPendingAction | null;
  onConfirm: () => void;
  onDecline: () => void;
  onUseAnotherCode: () => void;
}

export function RsvpInviteReview({
  invite,
  error,
  pendingAction,
  onConfirm,
  onDecline,
  onUseAnotherCode,
}: Readonly<RsvpInviteReviewProps>) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const statusContent = STATUS_CONTENT[invite.status];
  const isSubmitting = pendingAction !== null;
  const showConfirm = invite.status !== "confirmado";
  const showDecline = invite.status !== "recusado";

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
          <span className="font-semibold tracking-[0.2em] text-on-surface">{invite.codigo}</span>
        </p>
      </div>

      <div className="rounded-xl border border-outline-variant/40 bg-surface-container-low p-5">
        <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">
          Status atual
        </span>
        <p className="font-label-lg text-label-lg text-primary mt-1">{statusContent.label}</p>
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
        {showConfirm ? (
          <Button
            type="button"
            size="pill"
            disabled={isSubmitting}
            onClick={onConfirm}
            className="w-full h-auto whitespace-normal text-center px-5 py-3.5 sm:px-8 sm:py-4 text-label-md sm:text-label-lg uppercase tracking-wide sm:tracking-wider"
          >
            {pendingAction === "confirm" ? "Confirmando..." : "Confirmar Presença"}
          </Button>
        ) : null}
        {showDecline ? (
          <Button
            type="button"
            variant="outline"
            size="pill"
            disabled={isSubmitting}
            onClick={onDecline}
            className="w-full h-auto whitespace-normal text-center px-5 py-3.5 sm:px-8 sm:py-4 text-label-md sm:text-label-lg uppercase tracking-wide sm:tracking-wider"
          >
            {pendingAction === "decline" ? "Registrando recusa..." : "Não Poderei Comparecer"}
          </Button>
        ) : null}
        <Button
          type="button"
          variant="ghost"
          size="pill"
          disabled={isSubmitting}
          onClick={onUseAnotherCode}
          className="w-full h-auto px-5 py-3 uppercase tracking-wide"
        >
          Usar Outro Código
        </Button>
      </div>
    </div>
  );
}
