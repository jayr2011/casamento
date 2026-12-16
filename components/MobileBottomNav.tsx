"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BookOpenIcon, GiftIcon, HouseIcon, UsersIcon, UserCheckIcon } from "@phosphor-icons/react";
import { LiquidGlassFilter } from "@/components/LiquidGlassFilter";

const PRIMARY_NAV_ITEMS = [
  { href: "/", label: "Início", Icon: HouseIcon },
  { href: "/nossa-historia", label: "História", Icon: BookOpenIcon },
  { href: "/curiosidades", label: "Fatos", Icon: UsersIcon },
  { href: "/lista-de-presentes", label: "Presentes", Icon: GiftIcon },
] as const;

const RSVP_ITEM = {
  href: "/confirmacao-rsvp",
  label: "RSVP",
  srLabel: " — Confirmação de Presença",
  Icon: UserCheckIcon,
} as const;

const EMPTY_SUBSCRIBE = () => () => {};

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isRouteActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function MobileBottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  const isClient = useSyncExternalStore(
    EMPTY_SUBSCRIBE,
    () => true,
    () => false,
  );
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );

  const supportsSvgRefraction =
    isClient &&
    "chrome" in window &&
    !/iPad|iPhone|iPod/.test(navigator.userAgent);

  const [minimizedPath, setMinimizedPath] = useState<string | null>(null);
  const isMinimized = !prefersReducedMotion && minimizedPath === pathname;

  const [pillStyle, setPillStyle] = useState<{
    x: number;
    width: number;
  } | null>(null);
  const [scrubState, setScrubState] = useState<{
    x: number;
    width: number;
    index: number;
  } | null>(null);

  const navRef = useRef<HTMLElement | null>(null);
  const capsuleRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const pointerStartRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    active: boolean;
    isScrubbing: boolean;
  }>({
    pointerId: -1,
    startX: 0,
    startY: 0,
    active: false,
    isScrubbing: false,
  });
  const suppressClickRef = useRef(false);

  const activePrimaryIndex = PRIMARY_NAV_ITEMS.findIndex((item) =>
    isRouteActive(pathname, item.href),
  );
  const isRsvpActive = isRouteActive(pathname, RSVP_ITEM.href);

  // Measure active glass lens pill inside the 4-tab capsule
  useLayoutEffect(() => {
    if (isMinimized) {
      return;
    }

    const capsule = capsuleRef.current;
    if (!capsule) {
      return;
    }

    const measure = () => {
      if (activePrimaryIndex < 0) {
        setPillStyle(null);
        return;
      }
      const activeEl = itemRefs.current[activePrimaryIndex];
      if (!activeEl) {
        return;
      }
      setPillStyle({
        x: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
      });
    };

    const rafId = window.requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(capsule);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [activePrimaryIndex, isMinimized, pathname]);

  // iOS 26 scroll-down minimize & scroll-up expand
  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    let lastY = window.scrollY;
    let downAccum = 0;
    let upAccum = 0;
    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const currentY = window.scrollY;
      const delta = currentY - lastY;
      lastY = currentY;

      const nearTop = currentY <= 48;
      const nearBottom =
        currentY + window.innerHeight >=
        document.documentElement.scrollHeight - 64;

      if (nearTop || nearBottom) {
        downAccum = 0;
        upAccum = 0;
        setMinimizedPath((prev) => (prev === null ? prev : null));
        return;
      }

      if (delta > 0) {
        downAccum += delta;
        upAccum = 0;
        if (
          currentY > 96 &&
          downAccum >= 28 &&
          !pointerStartRef.current.isScrubbing &&
          !navRef.current?.contains(document.activeElement)
        ) {
          setMinimizedPath((prev) => (prev === pathname ? prev : pathname));
        }
      } else if (delta < 0) {
        upAccum += -delta;
        downAccum = 0;
        if (upAccum >= 18) {
          setMinimizedPath((prev) => (prev === null ? prev : null));
        }
      }
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [pathname, prefersReducedMotion]);

  const computeScrubFromClientX = (clientX: number) => {
    const capsule = capsuleRef.current;
    if (!capsule) {
      return null;
    }
    const rect = capsule.getBoundingClientRect();
    const innerWidth = Math.max(1, rect.width - 8);
    const slotWidth = innerWidth / PRIMARY_NAV_ITEMS.length;
    const relX = clientX - rect.left;
    const clampedX = Math.max(
      4,
      Math.min(rect.width - slotWidth - 4, relX - slotWidth / 2),
    );
    const rawIndex = Math.floor(
      ((relX - 4) / innerWidth) * PRIMARY_NAV_ITEMS.length,
    );
    const index = Math.max(
      0,
      Math.min(PRIMARY_NAV_ITEMS.length - 1, rawIndex),
    );
    return { x: clampedX, width: slotWidth, index };
  };

  const handleCapsulePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") {
      return;
    }
    pointerStartRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      active: true,
      isScrubbing: false,
    };
  };

  const handleCapsulePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerStartRef.current;
    if (!state.active || state.pointerId !== e.pointerId) {
      return;
    }

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    if (!state.isScrubbing) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        state.active = false;
        return;
      }
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        state.isScrubbing = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if pointer capture is unavailable
        }
      } else {
        return;
      }
    }

    const next = computeScrubFromClientX(e.clientX);
    if (next) {
      setScrubState(next);
    }
  };

  const handleCapsulePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerStartRef.current;
    if (!state.active || state.pointerId !== e.pointerId) {
      return;
    }

    const wasScrubbing = state.isScrubbing;
    const finalScrub = wasScrubbing
      ? scrubState ?? computeScrubFromClientX(e.clientX)
      : null;

    pointerStartRef.current = {
      pointerId: -1,
      startX: 0,
      startY: 0,
      active: false,
      isScrubbing: false,
    };
    setScrubState(null);

    if (wasScrubbing && finalScrub) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 150);
      const target = PRIMARY_NAV_ITEMS[finalScrub.index];
      if (target && target.href !== pathname) {
        router.push(target.href);
      }
    }
  };

  const handleCapsulePointerCancel = () => {
    pointerStartRef.current = {
      pointerId: -1,
      startX: 0,
      startY: 0,
      active: false,
      isScrubbing: false,
    };
    setScrubState(null);
  };

  const isScrubbing = scrubState !== null;
  const activeLens = scrubState ?? pillStyle;
  const showLens = isScrubbing || (activePrimaryIndex >= 0 && pillStyle !== null);

  const minimizedActiveItem =
    activePrimaryIndex >= 0
      ? PRIMARY_NAV_ITEMS[activePrimaryIndex]
      : PRIMARY_NAV_ITEMS[0];
  const MinimizedIcon = minimizedActiveItem.Icon;

  return (
    <>
      {supportsSvgRefraction ? (
        <LiquidGlassFilter id="liquid-glass-refract" />
      ) : null}

      <nav
        ref={navRef}
        aria-label="Mobile"
        className="liquid-glass-nav lg:hidden fixed bottom-[max(0.75rem,env(safe-area-inset-bottom,0px))] inset-x-0 z-50 pl-[max(0.75rem,env(safe-area-inset-left,0px))] pr-[max(0.75rem,env(safe-area-inset-right,0px))] pointer-events-none"
      >
        <div
          className={`mx-auto flex items-center gap-2.5 max-w-105 ${
            isMinimized ? "justify-between" : "justify-center"
          }`}
        >
          {isMinimized ? (
            <button
              type="button"
              onClick={() => setMinimizedPath(null)}
              aria-expanded={false}
              aria-label="Expandir menu de navegação"
              className="pointer-events-auto relative h-[48px] px-4 rounded-full liquid-glass-surface liquid-glass-morph flex items-center gap-2 text-primary-container font-semibold text-xs cursor-pointer"
            >
              {supportsSvgRefraction ? (
                <span
                  aria-hidden="true"
                  className="liquid-glass-refraction"
                />
              ) : null}
              <MinimizedIcon
                className="relative z-10 h-4.5 w-4.5"
                weight="bold"
                aria-hidden="true"
              />
              <span className="relative z-10 tracking-tight">
                {minimizedActiveItem.label}
              </span>
            </button>
          ) : (
            <div
              ref={capsuleRef}
              onPointerDown={handleCapsulePointerDown}
              onPointerMove={handleCapsulePointerMove}
              onPointerUp={handleCapsulePointerUp}
              onPointerCancel={handleCapsulePointerCancel}
              className="pointer-events-auto flex-1 min-w-0 h-14.5 sm:h-15 rounded-full p-1 liquid-glass-surface liquid-glass-morph touch-pan-y select-none"
            >
              {/* Decorative glass refraction + sliding active lens (clipped independently of focus rings) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full overflow-hidden"
              >
                {supportsSvgRefraction ? (
                  <div className="liquid-glass-refraction" />
                ) : null}

                {activeLens ? (
                  <div
                    data-scrubbing={isScrubbing ? "true" : "false"}
                    className="liquid-glass-pill absolute top-1 bottom-1 left-0 rounded-full"
                    style={{
                      width: `${activeLens.width}px`,
                      opacity: showLens ? 1 : 0,
                      transform: isScrubbing
                        ? `translate3d(${activeLens.x}px, 0, 0) scale(1.05, 1.08)`
                        : `translate3d(${activeLens.x}px, 0, 0) scale(1, 1)`,
                    }}
                  />
                ) : null}
              </div>

              <div className="relative z-10 grid grid-cols-4 h-full items-center">
                {PRIMARY_NAV_ITEMS.map(({ href, label, Icon }, index) => {
                  const isActive = isRouteActive(pathname, href);
                  const isHighlighted = isScrubbing
                    ? scrubState.index === index
                    : isActive;

                  return (
                    <Link
                      key={href}
                      ref={(el) => {
                        itemRefs.current[index] = el;
                      }}
                      href={href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={(e) => {
                        if (suppressClickRef.current) {
                          e.preventDefault();
                        }
                      }}
                      className={`flex flex-col items-center justify-center min-h-11 h-full rounded-full px-1 gap-0.5 transition-colors ${
                        isHighlighted
                          ? "text-primary-container font-semibold"
                          : "text-on-surface-variant hover:text-primary-container font-medium"
                      } ${
                        isActive && pillStyle === null && !isScrubbing
                          ? "bg-white/75 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_2px_8px_rgba(41,16,12,0.08)]"
                          : ""
                      }`}
                    >
                      <Icon
                        className="h-4.75 w-4.75"
                        weight={isHighlighted ? "bold" : "regular"}
                        aria-hidden="true"
                      />
                      <span className="text-[10px] leading-none tracking-tight">
                        {label}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Detached circular RSVP glass orb */}
          <Link
            href={RSVP_ITEM.href}
            aria-current={isRsvpActive ? "page" : undefined}
            className={`pointer-events-auto relative shrink-0 rounded-full flex flex-col items-center justify-center liquid-glass-morph ${
              isMinimized
                ? "h-[48px] w-[48px]"
                : "h-14 w-14 min-[360px]:h-15 min-[360px]:w-15 gap-0.5"
            } ${
              isRsvpActive
                ? "liquid-glass-orb-active text-on-primary"
                : "liquid-glass-surface text-primary-container"
            }`}
          >
            {supportsSvgRefraction && !isRsvpActive ? (
              <span aria-hidden="true" className="liquid-glass-refraction" />
            ) : null}
            <UserCheckIcon
              className="relative z-10 h-4.75 w-4.75"
              weight={isRsvpActive ? "bold" : "regular"}
              aria-hidden="true"
            />
            {isMinimized ? (
              <span className="sr-only">
                {RSVP_ITEM.label}
                {RSVP_ITEM.srLabel}
              </span>
            ) : (
              <span className="relative z-10 text-[10px] leading-none font-semibold tracking-tight">
                {RSVP_ITEM.label}
                <span className="sr-only">{RSVP_ITEM.srLabel}</span>
              </span>
            )}
          </Link>
        </div>
      </nav>
    </>
  );
}
