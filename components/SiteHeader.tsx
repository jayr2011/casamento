"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { href: "/", label: "Início" },
  { href: "/nossa-historia", label: "Nossa História" },
  { href: "/curiosidades", label: "Curiosidades" },
  { href: "/lista-de-presentes", label: "Lista de Presentes" },
  { href: "/confirmacao-rsvp", label: "Confirmação (RSVP)" },
];


export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 left-0 w-full z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(41,16,12,0.04)]">
      <div className="bg-primary-container text-surface px-margin-mobile md:px-margin pb-space-xs pt-[max(var(--spacing-space-xs),env(safe-area-inset-top,0px))] text-center font-label-sm text-label-sm uppercase tracking-widest">
        <span>22 de Fevereiro de 2027 • Quinta das Flores</span>
      </div>

      <div className="h-16 md:h-20 max-w-300 mx-auto px-margin-mobile md:px-gutter flex items-center justify-center sm:justify-between gap-space-md">
        <Link href="/" className="flex items-center gap-space-sm group">
          <div className="flex flex-col items-center sm:items-start">
            <span className="font-headline-sm text-headline-sm text-primary tracking-tight font-medium group-hover:text-primary-container transition-colors">
              Jair &amp; Aimée
            </span>
            <span className="hidden sm:block font-label-sm text-[10px] uppercase tracking-widest text-secondary -mt-1">
              O Grande Dia
            </span>
          </div>
        </Link>

        <nav
          className="hidden lg:flex items-center gap-space-lg"
          aria-label="Navegação principal"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "font-label-lg text-label-lg text-primary-container font-semibold border-b-2 border-primary-container pb-1 transition-colors"
                    : "font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors pb-1 border-b-2 border-transparent"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Button
          asChild
          size="pill"
          className="hidden sm:inline-flex h-auto py-2 px-4 font-label-md text-label-md tracking-wider uppercase"
        >
          <Link href="/lista-de-presentes">
            <span>Presentear os Noivos</span>
          </Link>
        </Button>
      </div>
    </header>
  );
}
