import type { Metadata } from "next";
import Link from "next/link";
import { StoryCarousel } from "@/components/StoryCarousel";
import { StoryTimeline } from "@/components/StoryTimeline";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Nossa História • Casamento Jair & Aimée",
  description:
    "Conheça a história, linha do tempo e álbum de recordações de Jair & Aimée.",
};

const HANDS_PHOTO_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB7tGA4ymNnnjB2574ZFdKoBQ-aNUDwpJqutsfeDNLhwE2CdEPI2KWo0bAInKuA4UFdSqus6PNpuR49d7OHx1vfgO1uQYRRbs-SRjH9g2jL9gBwjt7HXy-zzHY6r9q2OwahqmnNbyuAb7Qc_ZoYxSrsbz8NFZKYBx4J9uhY8Vpsck-AhFF5jab9c-FGbqSnBmrUF2wlvI9wPCClvpnpgwK0DaR6wp7wxHenNsu0Snw3";

const GALLERY_PHOTOS = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAWjSBeVEHk9JayAgB7jxsmT89sLNVeIdzQuMrWz3c5nUmjxneJLrKwW-ITFDBv5GPLv7dyw6o4TpuhGcu7ETqwVZHLztKssb2eDZmQBXQdyqhsj5B0iih8qD4z-xFkGd9Aa9tW5PqFjeicdklIxiWAdiuYk80kIuwK0zZZ8qgGODtkygxnVES53s7Pl2lRFSNQqmWwp-6JDHrmp1mLirL1rv6D7KpbLBLUCaNabYpJ",
    alt: "Brindando ao Futuro",
    caption: "Brindando ao Futuro",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBpkaA0M3lAp-gSy0MMH-jRcHMTk7gf70rKb8DYJ-_B1dpDq04N-SbwyLllvC5nlP29FRfnFWHLmNnBzLM9me-ivveCs_QYytp03ttvMTf7Z5wKVjlNdXVBd1YbE3hBx8ixxvZDsKCDwe0LluxAciqBYvzjyADB-4nR-yOY554lRAD4tP4cYvuQphAeUzFvGoSQJDzMmKLWT363dBH3KYgPSolHmBD2IBcW2pQ3QRNL",
    alt: "Caminhadas Sem Fim",
    caption: "Caminhadas Sem Fim",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBAzTTlKmp32pmNqBo96A1QSxPErfydy25INb0NPKnY5cVYiBWPn8iM92DhEAkWpZbU5xoqewykAPhDpj90FCv8mRDQGHiKpDg7CxENjhGiDQkU3jCEEzET0vzGRJyKZs1Ev7gHIiHqKuZ7hDi1DA8SIlvZh_QX0nWNo93Wbk9b3FUN0NxHke5h9yqUSFuDCV2q0p786rBuhTuhaVkxMVuRbvAxeYUNO4ME79Bn7xFq",
    alt: "Onde a Paz Habita",
    caption: "Onde a Paz Habita",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDi0x_LyrGDxLlx5oArgAnWOtjNGngDi8niNTvNnU8iCwnf-RlP6mD6-LE3RzjRvwCINsJawX4oyWbhEaY2oxHLBvqAd_zK7t2cjEE7UKH9p_j4XvnpzhbJYax-G9kCJ_onfjw1tCCg-nzn2TqqeSK34xaKT4sjEOWsAnIY5rzOFRpoCwC2DaWPC_NkkwqmIlgz71Y_velY7GVrB5JT4E9KgFAT4VY1w9TgrXOztN9l",
    alt: "Cumplicidade",
    caption: "Cumplicidade",
  },
];

const FEATURE_PHOTO_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDkC9K8CB-Qw9SMODVMvFMiW_dkkJ1hRLJAbyWaj-Mm6hoDFrrdtuLPCc3JjNXGWTS2d3vwqTrIMcst1EUFYioI-GxJVydEAgjtLd5eVBikTOEZyKkiZgM2__lOOncEmOV4CZHFLWazBO7r9DhyC0NW5JUtf5089SFUKi5Kl-vJV8-XPwyyrFxNu1qRdchq-D3gtSwjDNdauzjIfx5wn5L89MfKcE6Drv9KxPCbbCO4";

export default function NossaHistoriaPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Top Intimate Hero Banner with Bleed */}
      <section className="relative w-full overflow-hidden bg-surface-container-low py-16 lg:py-24">
        <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(#bfb065_1px,transparent_1px)] bg-size-[24px_24px]" />
        <div className="relative max-w-6xl mx-auto px-5 lg:px-12 flex flex-col items-center text-center">
          <span className="font-label-sm text-label-sm uppercase tracking-widest font-semibold text-secondary mb-4">
            Nossa Jornada • 2025 - Para Sempre
          </span>
          <h1 className="font-headline-display text-headline-display-mobile sm:text-headline-display text-primary max-w-4xl tracking-tight mb-4">
            Jair &amp; Aimée
          </h1>
          <p className="font-headline-sm text-headline-sm italic text-secondary max-w-2xl font-light mb-8">
            &ldquo;O amor não se vê com os olhos, mas com o coração.&rdquo;
          </p>
        </div>
      </section>

      {/* Editorial Photo Carousel Section */}
      <section className="w-full max-w-6xl mx-auto px-6 lg:px-12 -mt-6 lg:-mt-10 z-10">
        <StoryCarousel />
      </section>

      {/* Narrative Section: Como Nos Conhecemos */}
      <section className="w-full max-w-6xl mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold mb-3">
              Nossa Origem
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary tracking-tight mb-6">
              Como Nos Conhecemos
            </h2>
            <Card className="p-8 rounded-xl bg-surface-container-low border-0 shadow-sm mb-8">
              <p className="font-headline-sm text-headline-sm italic text-on-surface leading-relaxed">
                Não foi coincidência; parecia que nossas risadas já se conheciam
                de outras vidas.
              </p>
              <Separator className="my-4 bg-outline-variant/20" />
              <div className="flex items-center justify-between">
                <span className="font-label-md text-label-md font-semibold text-primary">
                  Aimée &amp; Jair
                </span>
                <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
                  Novembro 2025
                </span>
              </div>
            </Card>
            <div className="rounded-xl overflow-hidden shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HANDS_PHOTO_URL}
                alt="Jair e Aimée de mãos dadas à mesa"
                width={600}
                height={432}
                loading="lazy"
                decoding="async"
                className="w-full h-72 object-cover"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-on-surface-variant font-body-lg text-body-lg leading-relaxed">
            <p className="first-letter:font-headline-display first-letter:text-5xl first-letter:text-primary-container first-letter:float-left first-letter:mr-3 first-letter:font-bold">
              Tudo começou com um convite despretensioso para comer poke em uma
              noite de primavera. O plano inicial era uma refeição rápida após
              um dia atarefado, mas assim que nos sentamos à mesa, o relógio
              pareceu parar. O que seria uma hora transformou-se em conversas
              intermináveis sobre músicas favoritas, sonhos de infância e
              perspectivas sobre o mundo.
            </p>
            <p>
              O entrosamento foi imediato e desconcertante pela facilidade. Não
              havia constrangimentos, pausas forçadas ou filtros: ríamos como
              velhos amigos que finalmente se reencontraram. A sintonia entre o
              Jair — sempre ponderado, bem-humorado e atento aos detalhes — e a
              Aimée — vibrante, intensa e dona de um sorriso radiante — tornou
              claro que aquele encontro marcaria nossas vidas para sempre.
            </p>
            <p>
              Nos dias que se seguiram, a presença um do outro tornou-se
              essencial. Veio o primeiro beijo no icônico Mercado de São Braz,
              embalado pelos sabores e pela boemia do lugar. Vieram os passeios
              no fim de tarde, as viagens espontâneas de final de semana onde
              cantávamos alto na estrada, as receitas testadas juntos (nem todas
              com sucesso!) e a construção diária de uma cumplicidade
              inabalável.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Vertical Timeline Section */}
      <section className="w-full bg-surface-container-low py-20 lg:py-28 defer-render-section">
        <StoryTimeline />
      </section>

      {/* Editorial Memories Gallery (Bento Mosaic Layout) */}
      <section className="w-full max-w-6xl mx-auto px-6 lg:px-12 py-20 lg:py-28 defer-render-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold mb-2 block">
              Álbum de Recordações
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary tracking-tight">
              Memórias Inesquecíveis
            </h2>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md mt-4 md:mt-0">
            Instantes capturados ao longo de nossas viagens, almoços
            descontraídos e celebrações do amor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <div className="group relative rounded-xl overflow-hidden shadow-md md:col-span-2 md:row-span-2 aspect-4/5 md:aspect-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={FEATURE_PHOTO_URL}
              alt="Escapada de Final de Semana"
              width={800}
              height={1000}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-primary/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
            <div className="absolute bottom-6 left-6 right-6 text-on-primary">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed block mb-1">
                Nosso Paraíso
              </span>
              <h3 className="font-headline-md text-headline-md">
                Escapada de Final de Semana
              </h3>
            </div>
          </div>

          {GALLERY_PHOTOS.map((photo) => (
            <div
              key={photo.caption}
              className="group relative rounded-xl overflow-hidden shadow-md aspect-square"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.alt}
                width={600}
                height={600}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-primary/70 via-transparent to-transparent opacity-80 md:opacity-0 md:group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4 text-on-primary md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                <span className="font-label-sm text-label-sm uppercase">
                  {photo.caption}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final Call to Action Section */}
      <section className="w-full bg-primary-container text-on-primary py-20 lg:py-24 defer-render-section">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 flex flex-col items-center text-center">
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg tracking-tight mb-4 text-on-primary">
            Faça Parte do Próximo Capítulo
          </h2>
          <p className="font-body-lg text-body-lg text-on-primary/80 max-w-xl mb-10">
            A nossa história só faz sentido com a presença de quem sempre torceu
            pelo nosso amor. Descubra nossas curiosidades ou confirme sua
            presença com antecedência.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            {[
              { href: "/confirmacao-rsvp", label: "Confirmar Presença (RSVP)" },
              { href: "/curiosidades", label: "Ver Curiosidades do Casal" },
            ].map(({ href, label }) => (
              <Button
                key={href}
                asChild
                variant="secondary"
                size="pill"
                className="w-full sm:w-auto px-8 py-3.5 h-auto tracking-wider uppercase shadow-md"
              >
                <Link href={href}>{label}</Link>
              </Button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
