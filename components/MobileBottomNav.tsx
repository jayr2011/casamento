"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Gift, Home, Sparkles, UserCheck } from "lucide-react";

const MOBILE_NAV_ITEMS = [
  { href: "/", label: "Início", Icon: Home },
  { href: "/nossa-historia", label: "História", Icon: BookOpen },
  { href: "/curiosidades", label: "Fatos", Icon: Sparkles },
  { href: "/lista-de-presentes", label: "Presentes", Icon: Gift },
  { href: "/confirmacao-rsvp", label: "RSVP", Icon: UserCheck },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegação mobile"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface-container-lowest/95 backdrop-blur-xl border-t border-surface-variant/40 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom,0px))] pl-[max(0.5rem,env(safe-area-inset-left,0px))] pr-[max(0.5rem,env(safe-area-inset-right,0px))] flex items-center justify-around shadow-[0_-2px_16px_rgba(41,16,12,0.06)]"
    >
      {MOBILE_NAV_ITEMS.map(({ href, label, Icon }) => {
        const isActive =
          href === "/" ? pathname === "/" : pathname.startsWith(href);

        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={
              isActive
                ? "flex flex-col items-center justify-center min-w-11 min-h-11 py-1 px-2.5 rounded-xl text-primary-container font-semibold transition-colors"
                : "flex flex-col items-center justify-center min-w-11 min-h-11 py-1 px-2.5 rounded-xl text-on-surface-variant hover:text-primary-container transition-colors"
            }
          >
            <div className="relative flex items-center justify-center">
              <Icon
                className="h-[20px] w-[20px]"
                strokeWidth={isActive ? 2 : 1.5}
              />
              {isActive ? (
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary-container" />
              ) : null}
            </div>
            <span className="text-[10px] font-label-sm mt-1.5 tracking-tight">
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
