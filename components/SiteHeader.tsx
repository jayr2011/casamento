"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Gift, Heart, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { href: "/", label: "Início" },
  { href: "/nossa-historia", label: "Nossa História" },
  { href: "/curiosidades", label: "Curiosidades" },
  { href: "/lista-de-presentes", label: "Lista de Presentes" },
  { href: "/confirmacao-rsvp", label: "Confirmação (RSVP)" },
];

const MONOGRAM_URL =
  "https://lh3.googleusercontent.com/aida/ALJJyrBT6v1QkE8-LRwFWNdaCEEXiovQNYdoVasyplDQt4LhsbYmpP7rQx03ALJ5TsfcOs0J11UQdJJdNuEKnS04Z4LonPzYP_CZpECIYQlKIVA5cddxRVf6oqzux9o1vFoSke77DtmtryiwwY0ABKMlNrETiAkEtsgjwAInrSt2Ms7dUTtXkNi6gon6BAg90DI9LaBMAK3wxlhKXb5LZl-FFvZ0GXM8FTBby779tQb323zNMA";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 left-0 w-full z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(41,16,12,0.04)]">
      <div className="bg-primary-container text-surface px-margin-mobile md:px-margin py-space-xs text-center flex items-center justify-center gap-space-sm font-label-sm text-label-sm uppercase tracking-widest">
        <Heart
          className="h-3.5 w-3.5 text-secondary-fixed fill-secondary-fixed"
          strokeWidth={1.5}
        />
        <span>24 de Outubro de 2025 • Quinta das Flores</span>
        <Heart
          className="h-3.5 w-3.5 text-secondary-fixed fill-secondary-fixed"
          strokeWidth={1.5}
        />
      </div>

      <div className="h-16 md:h-20 max-w-[1200px] mx-auto px-margin-mobile md:px-gutter flex items-center justify-between gap-space-md">
        <Link href="/" className="flex items-center gap-space-sm group">
          <div className="flex flex-col items-start">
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

        <div className="flex items-center gap-space-md">
          <Button
            asChild
            size="pill"
            className="hidden sm:inline-flex h-auto py-2 px-4 font-label-md text-label-md tracking-wider uppercase shadow-[0_4px_16px_rgba(90,29,34,0.18)]"
          >
            <Link href="/lista-de-presentes">
              <Gift className="h-[18px] w-[18px]" strokeWidth={1.5} />
              <span>Presentear os Noivos</span>
            </Link>
          </Button>
          <Button
            asChild
            variant="primary"
            size="icon"
            className="w-8 h-8 shadow-sm"
          >
            <Link href="/confirmacao-rsvp" aria-label="Confirmação de Presença">
              <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
