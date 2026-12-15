"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const MOMENTS = [
  {
    tag: "Cozinha em Festa",
    title: "O desastre do risoto",
    description:
      "Queimamos a primeira panela de arroz às 22h, rimos até a barriga doer e acabamos jantando pão com manteiga trufada.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAA8274dch1udCFdvJkupCM3IkHqui4Lo5m6PYSYKsyhuQ6JjTPIVjeRoI5ZgDDhd8_hQk9Wd8alFDwTIKfYVrRygxDK5a82AFPR3ucK1S20Ia8A_hT9MMSuq9RaceeG2DAbzvziuSZiRIQNBdepP6WIHUhknJQGJUmUqOPpnspef1MJCJ9_enJBP8PggF46EUYFIo4Z2JIlVsM-VFUfp4hYYK3KhGK_euzOcskW70B",
  },
  {
    tag: "Café & Conversa",
    title: "As manhãs sem pressa",
    description:
      "Quando um simples café na calçada dura três horas inteiras porque esquecemos de checar as horas no celular.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAVEvfryqVhuXnZEanoCCRJEYcdRV6u52O0Pcwzrho9lRBwIMcf1fnGURChMmR1fkGbo1ZBWyKxpBYsFpfa59x-W1fu3LmK02YNFsXN-eCoUe7TTvi44LeuRq6zEGcEPyp4AHdGTra8KK8qpK0GmGtJg9lg9ov7mLVO6SE9k7_mrROfRvAfKvasX2VkpdMI3Id9NZG6nuHP6GBKjhh2IF9BmQRRlP9UcowsLlnc7W7u",
  },
  {
    tag: "Pé na Areia",
    title: "O dia em que a onda pegou a toalha",
    description:
      "Correndo atrás do chinelo boiando e percebendo que a vida é muito mais leve quando não levamos tudo tão a sério.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBthA0TbMbU62jxTWukagCG3Kxf5xVwzbDi4oXNVAeI08wnGqqbafg4zgZ1KQ18-bZasf34OC12tCxXrlqz6nzZvSN2O8zT1SfEo663dk5Sz9jwDaVvHv77FJ8hSpdBh0uFuHY5RCjYeZJuONHliJvV57S3-F-OO3-__ArRlPnyQbSVOjv6npbEp0Ibe71ZUtOCAUSaalYQUuOi8Sgs8-zkHHtlyU08eZPVXcL_NG1G",
  },
  {
    tag: "Cumplicidade",
    title: "Olhares que dizem tudo",
    description:
      'Aquele código visual no meio de festas que significa: "são 23h30 e nosso pote de sorvete já está nos chamando em casa".',
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCNeiiqOPgMZHvwomMSiNEaajY1tH2IKgmTmjnijkfl6Ymh2oWocqxkPpuZWiLESdUWx0bAiYul4bjPbmtAbjVQeqC-LRYHdnAhYoJuFugbormiP0vyLI7RNc1bbSMIQqDNP3X79454OeoNsKSdziTJScIVr035tz-I3tk7dYLCUP1sALtMrWxdNHrZBiZEid1tR20_Q22o1goaw1SKhwG2Ziz98y4g_3BhV9wmkBJa",
  },
];

export function MomentsCarousel() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  function scrollByAmount(delta: number) {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    wrapperRef.current?.scrollBy({
      left: delta,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-secondary font-label-sm text-label-sm uppercase tracking-widest font-bold mb-2">
            Memórias Vivas
          </div>
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
            Rindo Juntos Por Aí
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="icon"
            size="pill"
            aria-label="Momento anterior"
            onClick={() => scrollByAmount(-360)}
            className="h-auto px-4 py-2 font-label-sm text-label-sm uppercase tracking-wider"
          >
            Anterior
          </Button>
          <Button
            type="button"
            variant="icon"
            size="pill"
            aria-label="Próximo momento"
            onClick={() => scrollByAmount(360)}
            className="h-auto px-4 py-2 font-label-sm text-label-sm uppercase tracking-wider"
          >
            Próximo
          </Button>
        </div>
      </div>

      <div
        ref={wrapperRef}
        className="overflow-x-auto scroll-smooth no-scrollbar flex gap-6 pb-4"
      >
        {MOMENTS.map((moment) => (
          <Card
            key={moment.title}
            className="min-w-70 sm:min-w-85 md:min-w-95 border-0 rounded-2xl overflow-hidden shadow-sm flex flex-col shrink-0"
          >
            <div className="h-72 w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={moment.image}
                alt={moment.title}
                width={600}
                height={432}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="p-6 flex flex-col">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold mb-1">
                {moment.tag}
              </span>
              <h3 className="font-headline-sm text-headline-sm text-primary font-medium">
                {moment.title}
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                {moment.description}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
