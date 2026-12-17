"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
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

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function StoryCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const autoPaused = isHovered || isFocusWithin || prefersReducedMotion;

  useEffect(() => {
    if (autoPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [autoPaused]);

  const activeSlide = SLIDES[currentSlide];

  return (
    <Card
      className="border-0 rounded-xl shadow-xl overflow-hidden p-4 sm:p-6 lg:p-8"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocusWithin(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocusWithin(false);
        }
      }}
    >
      <div className="relative w-full overflow-hidden rounded-lg aspect-4/5 sm:aspect-16/9">
        {SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out flex flex-col justify-end ${
                isActive ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.image}
                alt={slide.title}
                width={1200}
                height={600}
                decoding="async"
                fetchPriority={index === 0 ? "high" : "low"}
                loading={index === 0 ? undefined : "lazy"}
                className="absolute inset-0 w-full h-full object-cover"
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
            </div>
          );
        })}

        <div className="absolute bottom-4 right-6 z-20 flex items-center gap-1">
          {SLIDES.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <button
                key={slide.title}
                type="button"
                aria-label={`Ir para: ${slide.title}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => setCurrentSlide(index)}
                className="flex h-6 w-8 items-center justify-center cursor-pointer hover:bg-on-primary/10 rounded-full"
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
      </div>
    </Card>
  );
}
