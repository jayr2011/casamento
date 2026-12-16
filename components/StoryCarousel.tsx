"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const SLIDES = [
  {
    chapter: "Capítulo 1",
    title: "O Primeiro Encontro para Comer Poke",
    description:
      "Uma conversa leve sem hora para acabar, um prato compartilhado e a certeza de que ali nascia algo incomparável.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA4LN45erZzaDgJu1d_b8I8kvLTsWdSZIi6Bv3o5GS2M5kzt3f32Q10LEMD0Ui2L6uhUa7B7QJ98Ocgu8F-KIv4ogVdEsjN6i2cGUtadj5CFCYA9z06HZwmHSe1nBfl05NfT1zCD33zEDXlrrB_zd1rnteqQiV-koFs-ihA3a8AGPN5LgrrXJKVTEYPnDXIwnM26V4Ruz5kUuPi4wbHnuMdqsogVrbNzUoB4Pl1Mhc7",
  },
  {
    chapter: "Capítulo 2",
    title: "O Primeiro Beijo no Mercado de São Braz",
    description:
      "O burburinho ao redor silenciou por um instante e o mundo inteiro se resumiu ao compasso do nosso abraço.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAp4Sw2aNMGVfU_g3IfAZNYejTiZmvfE6DIrPQ5yYBBCpT8LBgf3vxAhyAhC0-DxFzJeAlBGzuZqN_1YynDk2AtPFdU54LTFssEnNoL9zrxJTZupd4wSIeaJLDgWQ88bCjuR2Evu57nvH1TnHyrZpk91bAQyogiVcKXDf1KElbR04YXOInabNZ5i3hmAsDQyzoVh8CUXLLqw6rC8RdDqyAok0UQlTnw6LrARSO9xgav",
  },
  {
    chapter: "Capítulo 3",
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
  const [userPaused, setUserPaused] = useState(false);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const autoPaused =
    isHovered || isFocusWithin || userPaused || prefersReducedMotion;

  useEffect(() => {
    if (autoPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [autoPaused]);

  function handlePrev() {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }

  function handleNext() {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  }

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
      <div className="relative w-full overflow-hidden rounded-lg aspect-4/3 sm:aspect-21/9">
        {SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.chapter}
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
              <div className="absolute inset-0 bg-linear-to-t from-primary/95 via-primary/40 to-transparent" />
              <div className="relative z-10 p-6 sm:p-10 max-w-3xl text-on-primary">
                <span className="block font-label-sm text-label-sm uppercase tracking-widest font-semibold text-secondary-fixed mb-2">
                  {slide.chapter}
                </span>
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

        <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 z-20 flex justify-between pointer-events-none">
          <Button
            type="button"
            variant="icon"
            size="pill"
            aria-label="Foto anterior"
            onClick={handlePrev}
            className="pointer-events-auto h-auto px-4 py-2 bg-surface-container-lowest/80 backdrop-blur-md shadow-lg hover:bg-surface-container-lowest hover:scale-105 active:scale-95 font-label-sm text-label-sm uppercase tracking-wider"
          >
            Anterior
          </Button>
          <Button
            type="button"
            variant="icon"
            size="pill"
            aria-label="Próxima foto"
            onClick={handleNext}
            className="pointer-events-auto h-auto px-4 py-2 bg-surface-container-lowest/80 backdrop-blur-md shadow-lg hover:bg-surface-container-lowest hover:scale-105 active:scale-95 font-label-sm text-label-sm uppercase tracking-wider"
          >
            Próximo
          </Button>
        </div>

        <div className="absolute bottom-4 right-6 z-20 flex items-center gap-1">
          {SLIDES.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <button
                key={slide.chapter}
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

        <div className="absolute bottom-4 left-6 z-20">
          <Button
            type="button"
            variant="icon"
            size="pill"
            onClick={() => setUserPaused((prev) => !prev)}
            className="h-auto px-3 py-1.5 bg-surface-container-lowest/80 backdrop-blur-md shadow-lg font-label-sm text-label-sm uppercase tracking-wider"
          >
            {userPaused ? "Retomar" : "Pausar"}
          </Button>
        </div>

        <div className="sr-only" aria-live="polite">
          Slide {currentSlide + 1} de {SLIDES.length}: {activeSlide.title}
        </div>
      </div>
    </Card>
  );
}
