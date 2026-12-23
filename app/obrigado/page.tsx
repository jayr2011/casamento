import type { Metadata } from "next";
import { Suspense } from "react";
import { ObrigadoContent } from "@/components/gifts/ObrigadoContent";

export const metadata: Metadata = {
  title: "Obrigado pelo Presente • Jair & Aimée",
  description: "Agradecimento pelo presente de casamento de Jair & Aimée.",
};

export default function ObrigadoPage() {
  return (
    <Suspense>
      <ObrigadoContent />
    </Suspense>
  );
}
