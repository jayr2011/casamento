"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { FocusEvent, PointerEvent } from "react";
import { Card } from "@/components/ui/card";

const SLIDES = [
  {
    title: "A Primeira tarde",
    description:
      "Primeira tarde que passamos juntos.",
    image:
      "https://kteasxmauipqfossqfoq.supabase.co/storage/v1/object/public/fotos-casal/primeira-tarde.jpg",
  },
  {
    title: "A Primeira viagem",
    description:
      "A primeira veajem juntos para Bragança.",
    image:
      "https://kteasxmauipqfossqfoq.supabase.co/storage/v1/object/public/fotos-casal/benquereca-braganca.jpg",
  },
  {
    title: "O Pedido de Noivado",
    description:
      "Lágrimas de felicidade, um anel dourado e o sim mais seguro e apaixonado que já ecoou em nossos corações.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD3DkZ9BpOoWZ4UBaEOfQ7idU8KOO0Npg8x5txWRQ0YB2U3i3MsOaobJCesOg_cXOF-Oc25bjZUbuUBL3pdVTOHcvlmkpqht_bVpsiurmC7U5vOQxVWijNQFAEYiHhiqBwtp-t4hwFeEWdE-szL5zSBOVSRTE9eVV-nj6e0d5aFNhfQLJO-WzwYPLrVdJkBMSbYHAPefZaD3jnf5rBLiXpnO83O-xAoGC6No7WIccH4",
  },
];

const AUTOPLAY_MS = 6000;

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getNearestIndex(track: HTMLElement) {
  if (track.clientWidth === 0) return 0;
  const index = Math.round(track.scrollLeft / track.clientWidth);
  return Math.min(Math.max(index, 0), SLIDES.length - 1);
}

export function StoryCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pendingRef = useRef<number | null>(null);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [interactionCount, setInteractionCount] = useState(0);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const autoPaused = isHovered || isFocusWithin || prefersReducedMotion;

  const goToSlide = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const left = index * track.clientWidth;
    setCurrentSlide(index);
    if (Math.abs(track.scrollLeft - left) < 1) return;
    pendingRef.current = index;
    track.scrollTo({ left });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;
    const supportsScrollEnd = "onscrollend" in window;

    const settle = () => {
      pendingRef.current = null;
      setCurrentSlide(getNearestIndex(track));
    };

    const onScroll = () => {
      if (!supportsScrollEnd) {
        clearTimeout(settleTimer);
        settleTimer = setTimeout(settle, 120);
      }
      if (pendingRef.current !== null || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setCurrentSlide(getNearestIndex(track));
      });
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    if (supportsScrollEnd) track.addEventListener("scrollend", settle);

    return () => {
      track.removeEventListener("scroll", onScroll);
      if (supportsScrollEnd) track.removeEventListener("scrollend", settle);
      cancelAnimationFrame(frame);
      clearTimeout(settleTimer);
    };
  }, []);

  useEffect(() => {
    if (autoPaused) return;
    const timer = setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      const from = pendingRef.current ?? getNearestIndex(track);
      goToSlide((from + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [autoPaused, interactionCount, goToSlide]);

  const registerInteraction = () => setInteractionCount((n) => n + 1);

  const handlePointerEnter = (e: PointerEvent) => {
    if (e.pointerType !== "touch") setIsHovered(true);
  };
  const handlePointerLeave = (e: PointerEvent) => {
    if (e.pointerType !== "touch") setIsHovered(false);
  };

  const handleFocus = (e: FocusEvent) => {
    if (e.target.matches(":focus-visible")) setIsFocusWithin(true);
  };
  const handleBlur = (e: FocusEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsFocusWithin(false);
    }
  };

  const activeSlide = SLIDES[currentSlide];

  return (
    <Card
      className="border-0 rounded-xl shadow-xl overflow-hidden p-4 sm:p-6 lg:p-8"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <section
        aria-roledescription="carousel"
        aria-label="Nossa história em fotos"
        className="relative w-full overflow-hidden rounded-lg aspect-4/5 sm:aspect-video"
      >
        <section
          ref={trackRef}
          aria-label="Slides"
          onPointerDown={registerInteraction}
          className="absolute inset-0 flex overflow-x-auto snap-x snap-mandatory overscroll-x-contain no-scrollbar touch-manipulation motion-safe:scroll-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-on-primary"
        >
          {SLIDES.map((slide, index) => (
            <article
              key={slide.title}
              aria-roledescription="slide"
              aria-label={`${index + 1} de ${SLIDES.length}`}
              className="relative h-full shrink-0 basis-full snap-center snap-always flex flex-col justify-end"
            >
              <img
                src={slide.image}
                alt={slide.title}
                width={1200}
                height={600}
                decoding="async"
                draggable={false}
                fetchPriority={index === 0 ? "high" : "low"}
                className="absolute inset-0 w-full h-full object-cover select-none"
              />
              <div className="absolute inset-0 from-primary/95 via-primary/40 to-transparent" />
              <div className="relative z-10 p-6 sm:p-10 max-w-3xl text-on-primary">
                <h3 className="font-headline-md sm:font-headline-lg text-headline-md sm:text-headline-lg text-on-primary mb-2">
                  {slide.title}
                </h3>
                <p className="font-body-md text-body-md text-on-primary/90 max-w-2xl line-clamp-2 sm:line-clamp-none">
                  {slide.description}
                </p>
              </div>
            </article>
          ))}
        </section>

        <div className="absolute bottom-4 right-6 z-20 flex items-center gap-1">
          {SLIDES.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <button
                key={slide.title}
                type="button"
                aria-label={`Ir para: ${slide.title}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => {
                  registerInteraction();
                  goToSlide(index);
                }}
                className="flex h-6 w-8 items-center justify-center cursor-pointer touch-manipulation hover:bg-on-primary/10 rounded-full"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    isActive ? "w-8 bg-on-primary" : "w-2 bg-on-primary/40"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="sr-only" aria-live="polite">
          Slide {currentSlide + 1} de {SLIDES.length}: {activeSlide.title}
        </div>
      </section>
    </Card>
  );
}
