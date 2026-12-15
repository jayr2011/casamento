import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const MONOGRAM_URL =
  "https://lh3.googleusercontent.com/aida/ALJJyrBT6v1QkE8-LRwFWNdaCEEXiovQNYdoVasyplDQt4LhsbYmpP7rQx03ALJ5TsfcOs0J11UQdJJdNuEKnS04Z4LonPzYP_CZpECIYQlKIVA5cddxRVf6oqzux9o1vFoSke77DtmtryiwwY0ABKMlNrETiAkEtsgjwAInrSt2Ms7dUTtXkNi6gon6BAg90DI9LaBMAK3wxlhKXb5LZl-FFvZ0GXM8FTBby779tQb323zNMA";

export function SiteFooter() {
  return (
    <footer className="w-full bg-surface-container pt-space-xl pb-[calc(6.75rem+env(safe-area-inset-bottom,0px))] lg:pb-space-xl border-t border-outline-variant/20">
      <div className="max-w-300 mx-auto px-margin-mobile md:px-margin">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-xl items-center text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-space-xs">
            <div className="flex items-center gap-space-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={MONOGRAM_URL}
                alt="Monograma Jair & Aimée"
                width={48}
                height={24}
                loading="lazy"
                decoding="async"
                className="h-6 w-auto object-contain"
              />
              <span className="font-headline-sm text-headline-sm text-primary">
                Jair &amp; Aimée
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs">
              Celebrando o amor, a cumplicidade e o início do nosso próximo
              grande capítulo cercados pelas pessoas que mais amamos.
            </p>
          </div>

          <div className="flex flex-col items-center text-center gap-space-xs">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              O Grande Dia
            </span>
            <div className="font-headline-md text-headline-md text-primary font-semibold">
              24 • Outubro • 2025
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Quinta das Flores, Cerimonial Campestre
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-space-xs">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              Informações Úteis
            </span>
            <div className="flex flex-col items-center md:items-end gap-space-xs">
              <Link
                href="/"
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
              >
                Início
              </Link>
              <Link
                href="/nossa-historia"
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
              >
                Nossa História
              </Link>
              <Link
                href="/curiosidades"
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
              >
                Curiosidades
              </Link>
              <Link
                href="/lista-de-presentes"
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
              >
                Lista de Presentes (Lojinha)
              </Link>
              <Link
                href="/confirmacao-rsvp"
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
              >
                Confirmar Presença (RSVP)
              </Link>
            </div>
          </div>
        </div>

        <Separator className="mt-space-xl mb-space-md bg-outline-variant/20" />

        <div className="text-center flex flex-col sm:flex-row items-center justify-between gap-space-sm text-on-surface-variant font-body-sm text-body-sm">
          <p>© 2025 Jair &amp; Aimée. Feito com amor para o nosso dia especial.</p>
          <p className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">
            #CASAMENTOJAIREAIMEE
          </p>
        </div>
      </div>
    </footer>
  );
}
