"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import type { InviteStatus } from "./rsvp-api";

interface RsvpSuccessStateProps {
  guestName: string;
  status: InviteStatus;
  onBack: () => void;
  onReset: () => void;
}

export function RsvpSuccessState({ guestName, status, onBack, onReset }: RsvpSuccessStateProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isConfirmed = status === "confirmado";

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6">
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="font-headline-md text-headline-md text-primary mb-3 focus:outline-none"
      >
        {isConfirmed
          ? `Presença confirmada${guestName ? `, ${guestName}` : ""}!`
          : `Sentiremos sua falta${guestName ? `, ${guestName}` : ""}`}
      </h3>
      <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md mb-8">
        {isConfirmed
          ? "Sua confirmação foi registrada com sucesso. Mal podemos esperar para comemorar este dia tão especial ao seu lado!"
          : "Sua resposta foi registrada com sucesso. Caso seus planos mudem até a data do evento, você pode voltar aqui e atualizar sua confirmação com o mesmo código."}
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Button
          type="button"
          variant="surface"
          size="pill"
          onClick={onBack}
          className="px-6 py-2.5 h-auto uppercase tracking-wider"
        >
          Voltar ao Convite
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="pill"
          onClick={onReset}
          className="px-6 py-2.5 h-auto uppercase tracking-wider"
        >
          Consultar Outro Código
        </Button>
      </div>
    </div>
  );
}
