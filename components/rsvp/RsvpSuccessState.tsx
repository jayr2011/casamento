"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import type { Attendance } from "./rsvp-config";

interface RsvpSuccessStateProps {
  fullName: string;
  attendance: Attendance;
  onEdit: () => void;
}

export function RsvpSuccessState({
  fullName,
  attendance,
  onEdit,
}: RsvpSuccessStateProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <output className="flex flex-col items-center justify-center text-center py-12 px-6">
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="font-headline-md text-headline-md text-primary mb-3 focus:outline-none"
      >
        Obrigado pela sua resposta{fullName ? `, ${fullName}` : ""}!
      </h3>
      <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md mb-8">
        {attendance === "yes"
          ? "Seu registro foi enviado aos noivos com absoluto sucesso. Mal podemos esperar para comemorar este dia tão especial ao seu lado!"
          : "Agradecemos muito pelo carinho em nos avisar. Você estará em nossos corações neste dia especial!"}
      </p>
      <Button
        type="button"
        variant="surface"
        size="pill"
        onClick={onEdit}
        className="px-6 py-2.5 h-auto uppercase tracking-wider"
      >
        Editar Resposta
      </Button>
    </output>
  );
}
