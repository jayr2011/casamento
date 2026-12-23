import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminApp } from "@/components/admin/AdminApp";

export const metadata: Metadata = {
  title: "Administração dos Convites • Jair & Aimée",
  description: "Área restrita para gerenciamento dos convites de casamento.",
  robots: {
    index: false,
    follow: false,
  },
};

function AdminFallback() {
  return (
    <p className="py-16 text-center font-body-md text-body-md text-on-surface-variant">
      Carregando administração...
    </p>
  );
}

export default function AdminPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-margin-mobile md:px-margin py-10 sm:py-14">
      <div className="mb-8">
        <span className="font-label-sm text-label-sm uppercase tracking-widest font-semibold text-secondary">
          Área restrita
        </span>
        <h1 className="font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-primary tracking-tight">
          Administração dos Convites
        </h1>
      </div>
      <Suspense fallback={<AdminFallback />}>
        <AdminApp />
      </Suspense>
    </div>
  );
}
