import { PwaInstallButton } from "@/components/PwaInstallButton";
import { Separator } from "@/components/ui/separator";

export function SiteFooter() {
  return (
    <footer className="w-full bg-surface-container pt-space-xl pb-[calc(6.75rem+env(safe-area-inset-bottom,0px))] lg:pb-space-xl border-t border-outline-variant/20">
      <div className="max-w-300 mx-auto px-margin-mobile md:px-margin">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-xl items-center text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-space-xs">
            <div className="flex items-center gap-space-sm">
              <span className="font-headline-sm text-headline-sm text-primary">
                Jair &amp; Aimée
              </span>
            </div>
          </div>

          <div className="flex justify-center md:col-start-3 md:justify-end">
            <PwaInstallButton />
          </div>
        </div>

        <Separator className="mt-space-xl mb-space-md bg-outline-variant/20" />

        <div className="text-center flex flex-col sm:flex-row items-center justify-between gap-space-sm text-on-surface-variant font-body-sm text-body-sm">
          <p>© 2027 Jair &amp; Aimée. Feito com amor para o nosso dia especial.</p>
          <p className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">
            #CASAMENTOJAIREAIMEE
          </p>
        </div>
      </div>
    </footer>
  );
}
