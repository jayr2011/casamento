import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Gift,
  Heart,
  QrCode,
  Quote,
} from "lucide-react";
import { CountdownTimer } from "@/components/CountdownTimer";
import { PixCopyBlock } from "@/components/PixCopyBlock";
import { PixQrCode } from "@/components/PixQrCode";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const HERO_IMAGE_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAZpjNXxogQHkh4kYKE6BZYjPPQAeZC6RQkgrGP_xJ0SukdW7332fl2V9g_eezO3l6cZgDxCOfKzo9C8RkM3i-cvJkZbO1pyj-o5YcawOkyK576VKzZzJPY5XtvhEA1T0ChfpVXyr7XCdlxjYTozcqNMKZV4c71N2pndhe-ibuPvIuuW6k65Qk3iEUJBh_RnnMkh_oYGKXjHTF6QaMJ3Pmwrvj4axTpYIV-MiolZTeJ";

const ESSENTIAL_INFO = [
  {
    label: "Quando",
    title: "24 de Outubro de 2025",
    description:
      "Sexta-feira, às 16h00 (início pontual da cerimônia ao pôr do sol).",
  },
  {
    label: "Onde",
    title: "Quinta das Flores",
    description:
      "Cerimonial Campestre • Salão Nobre dos Jardins, Belém - PA.",
  },
  {
    label: "Traje Sugerido",
    title: "Passeio Completo",
    description:
      "Elegante e confortável para celebrar em ambiente ajardinado.",
  },
];

const HUB_CARDS = [
  {
    href: "/nossa-historia",
    eyebrow: "Memórias & Linha do Tempo",
    title: "Nossa História",
    description:
      "Do primeiro encontro despretensioso para comer poke ao pedido emocionante de casamento. Conheça cada capítulo dessa linda trajetória e as fotos mais marcantes.",
    cta: "Conhecer Nossa Trajetória",
    primaryCta: false,
  },
  {
    href: "/curiosidades",
    eyebrow: "Segredos & Bastidores",
    title: "Curiosidades dos Noivos",
    description:
      'Quem disse "eu te amo" primeiro? Quais as manias mais engraçadas de cada um? Descubra detalhes divertidos, votos dos amigos e histórias dos bastidores.',
    cta: "Ver Curiosidades & Quiz",
    primaryCta: false,
  },
  {
    href: "/lista-de-presentes",
    eyebrow: "Lojinha & Lua de Mel",
    title: "Lista de Presentes & Cotas",
    description:
      "Sua presença é nosso maior presente! Se desejar nos agraciar, criamos cotas simbólicas para itens da casa nova, passeios de lua de mel e chave PIX direta.",
    cta: "Acessar Lista de Presentes",
    primaryCta: false,
  },
  {
    href: "/confirmacao-rsvp",
    eyebrow: "RSVP Online",
    title: "Confirmação de Presença",
    description:
      "Por favor, confirme sua presença até o dia 30 de Setembro de 2025 para nos ajudar a organizar todos os detalhes com muito conforto e carinho para você.",
    cta: "Confirmar Presença Agora",
    primaryCta: true,
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO & WELCOME PORTAL SECTION */}
      <section className="relative w-full pt-8 pb-space-xl md:py-space-xl overflow-hidden bg-surface-container-low">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary-fixed/25 via-surface to-surface pointer-events-none" />
        <div className="relative max-w-[1200px] mx-auto px-margin-mobile md:px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
            <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 font-label-sm text-label-sm uppercase tracking-widest font-semibold text-on-surface-variant mb-space-md">
                <Heart
                  className="h-4 w-4 text-secondary"
                  strokeWidth={1.5}
                />
                <span>Bem-vindos ao nosso site</span>
              </div>

              <span className="font-label-lg text-label-lg tracking-[0.2em] uppercase text-secondary font-medium mb-space-xs">
                24 de Outubro de 2025 • Quinta das Flores
              </span>

              <h1 className="font-headline-display text-headline-display-mobile sm:text-headline-display text-primary tracking-tight font-semibold mt-1 mb-space-md">
                Jair &amp; Aimée
              </h1>

              <div className="relative max-w-lg mb-space-lg">
                <Quote
                  className="h-7 w-7 absolute -top-3 -left-4 sm:-left-6 text-secondary-fixed opacity-60 select-none"
                  strokeWidth={1.5}
                />
                <p className="font-headline-sm text-headline-sm text-on-surface-variant italic font-normal leading-relaxed pl-3">
                  &ldquo;O amor não se vê com os olhos, mas com o coração.&rdquo;
                </p>
              </div>

              <p className="font-body-md text-body-md text-on-surface-variant max-w-lg mb-space-lg leading-relaxed">
                É uma alegria imensa compartilhar este momento tão especial com
                você! Criamos este portal com todo carinho para reunir cada
                detalhe da nossa celebração, nossa história e a lista de
                presentes.
              </p>

              <CountdownTimer />

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-space-md w-full sm:w-auto">
                <Button
                  asChild
                  variant="primary"
                  size="pill"
                  className="w-full sm:w-auto"
                >
                  <Link href="/confirmacao-rsvp">
                    <span>Confirmar Presença (RSVP)</span>
                    <CheckCircle2
                      className="h-[18px] w-[18px]"
                      strokeWidth={1.5}
                    />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="primary"
                  size="pill"
                  className="w-full sm:w-auto"
                >
                  <Link href="/lista-de-presentes">
                    <Gift
                      className="h-[18px] w-[18px]"
                      strokeWidth={1.5}
                    />
                    <span>Ver Lista de Presentes</span>
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-[500px]">
                <div className="absolute -inset-2 bg-gradient-to-tr from-secondary-fixed via-primary-container/20 to-transparent rounded-3xl blur-xl opacity-60" />
                <Card className="relative bg-surface border-0 rounded-2xl p-space-sm shadow-xl overflow-hidden">
                  <div className="relative w-full h-[360px] sm:h-[480px] rounded-xl overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={HERO_IMAGE_URL}
                      alt="Jair e Aimée"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                    <div className="absolute bottom-space-md left-space-md right-space-md text-surface">
                      <span className="block font-label-sm text-label-sm uppercase tracking-widest font-semibold text-secondary-fixed mb-space-xs">
                        Ensaio dos Noivos
                      </span>
                      <p className="font-headline-sm text-headline-sm font-medium text-surface-bright leading-tight">
                        &ldquo;Para nós, todo dia é o início de um novo sorriso
                        compartilhado.&rdquo;
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: INFORMAÇÕES ESSENCIAIS DO GRANDE DIA */}
      <section className="w-full py-space-xl bg-surface">
        <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
            {ESSENTIAL_INFO.map(({ label, title, description }) => (
              <Card
                key={label}
                className="bg-surface-container-low rounded-2xl p-space-lg shadow-sm border border-outline-variant/30 flex flex-col"
              >
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
                  {label}
                </span>
                <h2 className="font-headline-sm text-headline-sm text-primary font-semibold mt-1">
                  {title}
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  {description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: EXPLORE NOSSO CASAMENTO */}
      <section className="w-full py-space-xl bg-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-space-xl">
            <div className="inline-flex items-center gap-1.5 font-label-sm text-label-sm uppercase tracking-widest font-semibold text-secondary mb-space-xs">
              <Compass className="h-4 w-4 text-secondary" strokeWidth={1.5} />
              <span>Nosso Espaço</span>
            </div>
            <h2 className="font-headline-display text-headline-lg-mobile md:text-headline-display text-primary font-semibold tracking-tight">
              Explore Nosso Casamento
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-xs">
              Acesse as seções exclusivas preparadas com carinho para você
              navegar e fazer parte dessa celebração.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
            {HUB_CARDS.map(
              ({
                href,
                eyebrow,
                title,
                description,
                cta,
                primaryCta,
              }) => (
                <Card
                  key={href}
                  className="bg-surface rounded-3xl p-space-lg shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-300 border border-outline-variant/20"
                >
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold mb-1">
                      {eyebrow}
                    </span>
                    <h3 className="font-headline-md text-headline-md text-primary font-semibold mb-space-xs">
                      {title}
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-space-md">
                      {description}
                    </p>
                  </div>
                  <div>
                    <Button
                      asChild
                      variant={primaryCta ? "primary" : "surface"}
                    >
                      <Link href={href}>
                        <span>{cta}</span>
                        <ArrowRight
                          className="h-[18px] w-[18px]"
                          strokeWidth={1.5}
                        />
                      </Link>
                    </Button>
                  </div>
                </Card>
              )
            )}
          </div>
        </div>
      </section>

      {/* SECTION: BANNER DE AGRADECIMENTO & PIX DIRETO */}
      <section className="w-full py-space-xl bg-surface">
        <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin">
          <Card className="w-full bg-surface-container-low rounded-3xl p-space-md md:p-space-xl shadow-sm relative overflow-hidden border border-outline-variant/30">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-1.5 font-label-sm text-label-sm uppercase tracking-widest font-semibold text-secondary mb-space-xs">
                  <QrCode className="h-4 w-4" strokeWidth={1.5} />
                  <span>Contribuição Espontânea</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary font-semibold mb-space-xs">
                  Presenteie com qualquer valor via PIX
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-space-md">
                  Se preferir praticidade, envie um PIX de qualquer valor
                  diretamente para os noivos:
                </p>
                <PixCopyBlock variant="light" />
              </div>

              <Card className="lg:col-span-4 flex flex-col items-center text-center bg-surface border-0 rounded-2xl p-space-md shadow-sm">
                <div className="w-32 h-32 bg-surface-container-low rounded-xl p-2 flex items-center justify-center mb-space-xs shadow-inner">
                  <PixQrCode size={112} title="QR Code PIX" />
                </div>
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
                  Conta Banco C6 • Jair &amp; Aimée
                </span>
              </Card>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
