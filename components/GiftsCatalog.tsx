"use client";

import { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

interface GiftItem {
  id: string;
  title: string;
  modalTitle: string;
  description: string;
  category: "lua-de-mel" | "casa-nova" | "experiencias";
  categoryLabel: string;
  categoryColorClass: string;
  price: number;
  priceFormatted: string;
  quotasDone: number;
  quotasTotal: number;
  progress: number;
  image: string;
}

const GIFTS: GiftItem[] = [
  {
    id: "jantar-positano",
    title: "Jantar Romântico em Positano",
    modalTitle: "Jantar Romântico em Positano",
    description:
      "Uma noite especial debruçada sobre as falésias iluminadas, saboreando massas frescas e vinhos da Campânia.",
    category: "experiencias",
    categoryLabel: "Experiência",
    categoryColorClass: "text-primary",
    price: 280,
    priceFormatted: "280,00",
    quotasDone: 3,
    quotasTotal: 5,
    progress: 60,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCLNSutmO5172BMM_KhC-f_RNdvcB61hcTURG0MiqXdnNIrH0NqrNv6ONgfKigiEjLf71BcOy4VNUI2fXTFk2Fgv1Ozr-HX5YoC8ezETNXHUeeu4MRtAfZThmGbm3Na2r-5BWOSBczRlsSRWJqKwRIvtLQPyaYPOsRedkZpKC6nSU_HNyKleh7N4vf5KGMwySGVaWP4zLP9OGPXpLuy1UetDNtmHdqm6Zz2IVg-o4QO",
  },
  {
    id: "barco-capri",
    title: "Passeio de Barco em Capri",
    modalTitle: "Passeio de Barco em Capri ao Pôr do Sol",
    description:
      "Contornando os icônicos Faraglioni ao entardecer com brinde de prosecco e banho nas águas cristalinas.",
    category: "lua-de-mel",
    categoryLabel: "Lua de Mel",
    categoryColorClass: "text-secondary",
    price: 450,
    priceFormatted: "450,00",
    quotasDone: 4,
    quotasTotal: 6,
    progress: 66,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBpTqlVSpz2-DakVcPnXT3cynph-O6ON4RGnPCOFsIZ_M5nEcpX1cBjmiLFtzfldpWhMON5-_tQdq6jK4UgplH2VSxvUJNw5QiBUfvBDpZrfSfqyRnJU2vyeHweh1Nh2pTkZOdYjvMS0Rs8Z1zTyt_3tmMvmY0GbLMoiuJL2YiYquTLwb6qI3ZGCWjkvFppCwAr0YUdjRiNxS6rPZb8pfhsLtp_EPjl34eZOt2-PfpA",
  },
  {
    id: "panelas-le-creuset",
    title: "Panelas dos Sonhos Le Creuset",
    modalTitle: "Jogo de Panelas dos Sonhos Le Creuset",
    description:
      "Para prepararmos almoços em família e jantares memoráveis para nossos amigos queridos no novo lar.",
    category: "casa-nova",
    categoryLabel: "Casa Nova",
    categoryColorClass: "text-tertiary",
    price: 380,
    priceFormatted: "380,00",
    quotasDone: 2,
    quotasTotal: 4,
    progress: 50,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDZQEAgXbeqTJuAOmPvFqjLt5O6sTAFPVCyNMA8ZHPfgTiTNJqC0m8xrdwaVdI1sblIC5V9T3sxtLbQf9yn3kIXTR58Jr4_jTAboOSmJPkQBzViK2ni4hewsSR-O84w9jR3NXCcvRiI9IuGS3ql7ro4Wz6w-qbqOq5Sw7tdEDwoFRflzZ6bpIXfV8Vkp6ccnEi27MTONm2LSfqajrSaW34-QRODcjc9nsvoYp_6P9cU",
  },
  {
    id: "cafeteira-barista",
    title: "Cafeteira Expresso Barista",
    modalTitle: "Cafeteira Expresso Barista",
    description:
      "Para manhãs preguiçosas de domingo com o aroma irresistível de café recém moído a dois.",
    category: "casa-nova",
    categoryLabel: "Casa Nova",
    categoryColorClass: "text-tertiary",
    price: 320,
    priceFormatted: "320,00",
    quotasDone: 3,
    quotasTotal: 4,
    progress: 75,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA9zcNN_5dnbhUirxwcZOpvXWuDJ9Xt1y0eay3lH-wYsrXSnhIJn2TOU3gMi8-O4XyTNBxjX2I1KehUgITdgT_MZioaT5ccDGX8CP0LdrZ2F4btjPwu5AG4rb3x8siKDOiXiGXPs9PAHI6cvEOAGuMEUOHeBViHY8ZzHtakt4A4xtE1hY1zacHlwkFu3WZQYs9aFp0hu_lWsYLmBH0yRuyKwd-0-L3yHW6iEtT15ExI",
  },
  {
    id: "drinks-piscina",
    title: "Drinks Tropicais na Piscina",
    modalTitle: "Drinks Tropicais na Piscina",
    description:
      "Limoncello spritz geladinho para refrescar nossas tardes sob o sol italiano e celebrar o casamento.",
    category: "lua-de-mel",
    categoryLabel: "Lua de Mel",
    categoryColorClass: "text-secondary",
    price: 90,
    priceFormatted: "90,00",
    quotasDone: 8,
    quotasTotal: 10,
    progress: 80,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC-V1nXunL2w9zZMSxPgppTPwj-ru2CIUe4Nsr7d5ytE1NHGmPV82w9o6v9g2E79VhwZKKIJHKNAwY5lvl-8B70v_rxqRL13ZDxhyq70ELG70ZwpdhAMdUmuNJNwXLGbYoCvK1pirGABm8bVX7U2AvsVsIwIxB9g6aKtK-jxzige9BM7H9PUig_8S2Bs7IgJTD3QAdWQg7fUFkhQ27Np7xDpYUwBoYADz2wWKzoL5Ff",
  },
  {
    id: "spa-relaxamento",
    title: "Spa & Relaxamento Pós-Festa",
    modalTitle: "Spa & Relaxamento Pós-Festa",
    description:
      "Massagem revigorante para recarregar as energias depois de tanto dançar e brindar a nossa união!",
    category: "experiencias",
    categoryLabel: "Experiência",
    categoryColorClass: "text-primary",
    price: 240,
    priceFormatted: "240,00",
    quotasDone: 1,
    quotasTotal: 3,
    progress: 33,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBBXclA2qHa9zeAdodic7lw1cAl40BSgG3P0sx_74g7DChRI9vW2fx1GLxe_DlvOV-DK-Yx9cz64Whpzbb6k_gJ1UVvw9AJVthJf_hAg4dJPdNm8FnFyeNIY9pDPWefAa1iofyMaOgXHfcCVIgELjYBC7M4wfXtttNol_8gMGnD25pfmLzQfd8J5O0YBQT_uRenMPEWLMdemsrdU0nIkxp3E_nJVpwE0TRm_z_GBIxC",
  },
  {
    id: "enxoval-600-fios",
    title: "Enxoval de Cama 600 Fios",
    modalTitle: "Enxoval de Cama 600 Fios",
    description:
      "Conforto de hotel cinco estrelas para nosso refúgio diário, garantindo noites tranquilas e revigorantes.",
    category: "casa-nova",
    categoryLabel: "Casa Nova",
    categoryColorClass: "text-tertiary",
    price: 350,
    priceFormatted: "350,00",
    quotasDone: 2,
    quotasTotal: 4,
    progress: 50,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA97GMsEAom9eiy-zraHfMBlnFWjjWT4EuNOgGMKxOoQ9cQh8n9z_2Urgv0ieqd5qvDttsE8J8LDFMljBq4NCBzXJ6C4Etg2sfIgC-T4nAp0w7-70CftldBz1aHCIbYFrV9UYpD3Vbj2HchqpsxBYoZA6-1Mok-Md_m8FdTFAPYY7E50YMmGatUSfBVZtxBcVr2l9eFmfuwTG9dPFdyjLSF_HoHhVR40Z5HIyczRwET",
  },
  {
    id: "adega-climatizada",
    title: "Adega para o Novo Lar",
    modalTitle: "Adega Climatizada para o Novo Lar",
    description:
      "Para conservar os rótulos colecionados em viagens e brindar com os amigos em visitas inesquecíveis.",
    category: "casa-nova",
    categoryLabel: "Casa Nova",
    categoryColorClass: "text-tertiary",
    price: 490,
    priceFormatted: "490,00",
    quotasDone: 5,
    quotasTotal: 8,
    progress: 62,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD8R-HL4UFgmpj7cu-vANt3jqXMCdXjmSyZYyauIJDScqOTPmWrlFWh4xwGhmw4EWYJ22kyJucHC6N7JKhw4uhh6xO05thQzBa6HJI5QpWYMx4zhtzgDfrFamErOz8i6U1zQuLN4Pcg9A8MMDKY94yef8p5S68jzlfbQ3hidIA2apzxvQR9UCcT3s7qA4-jZzLsmFVwpTvV3wyaX4k2vF3tiGVg6NPDXikb4Wa_EF7j",
  },
];

const CATEGORY_TABS = [
  { key: "all", label: "Todos os Presentes" },
  { key: "lua-de-mel", label: "Lua de Mel" },
  { key: "casa-nova", label: "Casa Nova" },
  { key: "experiencias", label: "Jantares & Experiências Românticas" },
] as const;

type CategoryFilter = (typeof CATEGORY_TABS)[number]["key"];
type SortOption = "featured" | "price-asc" | "price-desc" | "progress-desc";

export function GiftsCatalog() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null);
  const [quotaCount, setQuotaCount] = useState(1);
  const [guestName, setGuestName] = useState("");
  const [guestNameDirty, setGuestNameDirty] = useState(false);
  const [guestNameError, setGuestNameError] = useState<string | null>(null);
  const [guestMessage, setGuestMessage] = useState("");
  const [modalSubmitted, setModalSubmitted] = useState(false);
  const guestNameRef = useRef<HTMLInputElement>(null);

  const filteredGifts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = GIFTS.filter((gift) => {
      const matchCat = category === "all" || gift.category === category;
      const matchQuery =
        !q ||
        gift.title.toLowerCase().includes(q) ||
        gift.description.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (sortBy === "price-asc") {
      return list.toSorted((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return list.toSorted((a, b) => b.price - a.price);
    }
    if (sortBy === "progress-desc") {
      return list.toSorted((a, b) => b.progress - a.progress);
    }
    return list;
  }, [category, searchQuery, sortBy]);

  function validateGuestName(value: string) {
    return value.trim().length < 2
      ? "Erro: informe seu nome completo."
      : null;
  }

  function openModal(gift: GiftItem) {
    setSelectedGift(gift);
    setQuotaCount(1);
    setGuestName("");
    setGuestNameDirty(false);
    setGuestNameError(null);
    setGuestMessage("");
    setModalSubmitted(false);
  }

  function closeModal() {
    setSelectedGift(null);
    setGuestNameDirty(false);
    setGuestNameError(null);
  }

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const err = validateGuestName(guestName);
    if (err) {
      setGuestNameDirty(true);
      setGuestNameError(err);
      guestNameRef.current?.focus();
      return;
    }
    setGuestNameError(null);
    setModalSubmitted(true);
  }

  const totalFormatted = selectedGift
    ? (selectedGift.price * quotaCount).toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
      })
    : "0,00";

  return (
    <>
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 w-full">
        {/* Filter & Sort Bar */}
        <search
          aria-label="Filtrar presentes"
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8"
        >
          <div
            role="group"
            aria-label="Filtrar presentes por categoria"
            className="inline-flex items-center justify-start p-1.5 rounded-full bg-surface-container-high/70 backdrop-blur-md shadow-inner overflow-x-auto max-w-full no-scrollbar"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = category === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setCategory(tab.key)}
                  className={cn(
                    "inline-flex items-center justify-center whitespace-nowrap rounded-full px-5 py-2 font-label-md text-label-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/50 cursor-pointer",
                    isActive
                      ? "bg-surface-container-lowest text-primary shadow-sm font-semibold"
                      : "text-on-surface-variant hover:text-on-surface"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Input
                type="search"
                name="q"
                enterKeyHint="search"
                autoCorrect="off"
                spellCheck={false}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar presente..."
                aria-label="Buscar presente"
                className="rounded-xl bg-surface-container-lowest border-outline-variant/30 shadow-sm"
              />
            </div>

            <Select
              value={sortBy}
              onValueChange={(value) => setSortBy(value as SortOption)}
            >
              <SelectTrigger
                aria-label="Ordenar presentes"
                className="w-45 min-h-12 rounded-xl bg-surface-container-lowest border-outline-variant/30 text-label-md font-label-md"
              >
                <SelectValue placeholder="Ordenar por" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Destaques</SelectItem>
                <SelectItem value="price-asc">Menor Valor</SelectItem>
                <SelectItem value="price-desc">Maior Valor</SelectItem>
                <SelectItem value="progress-desc">Mais Arrecadados</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </search>

        {/* Product Grid */}
        {filteredGifts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
            {filteredGifts.map((gift, index) => (
              <Card
                key={gift.id}
                className={cn(
                  "group flex flex-col overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
                  index >= 4 && "defer-render-card"
                )}
              >
                <div className="relative h-56 w-full overflow-hidden bg-surface-container-high">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={gift.image}
                    alt={gift.title}
                    width={600}
                    height={448}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <span
                      className={cn(
                        "block font-label-sm text-label-sm uppercase tracking-widest font-semibold mb-1",
                        gift.categoryColorClass
                      )}
                    >
                      {gift.categoryLabel}
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-primary mb-2">
                      {gift.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mb-6 line-clamp-2">
                      {gift.description}
                    </p>
                  </div>

                  <div>
                    <div className="mb-5">
                      <div className="flex justify-between items-center text-label-sm font-label-sm text-on-surface-variant mb-2">
                        <span>
                          Cotas:{" "}
                          <strong className="text-primary font-semibold">
                            {gift.quotasDone} de {gift.quotasTotal}
                          </strong>{" "}
                          arrecadadas
                        </span>
                        <span className="text-secondary font-semibold">
                          {gift.progress}%
                        </span>
                      </div>
                      <Progress
                        value={gift.progress}
                        aria-label={`Progresso de cotas para ${gift.title}`}
                      />
                    </div>

                    <Separator className="mb-4 bg-surface-container" />

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                          Por cota
                        </span>
                        <span className="font-headline-sm text-headline-sm text-primary font-bold">
                          R$ {gift.priceFormatted}
                        </span>
                      </div>
                      <Button
                        type="button"
                        size="pill"
                        onClick={() => openModal(gift)}
                        className="px-4 py-2.5 h-auto uppercase tracking-wider shadow-md"
                      >
                        Presentear
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 flex flex-col items-center justify-center">
            <h3 className="font-headline-sm text-headline-sm text-primary mb-1">
              Nenhum presente encontrado
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Tente mudar o termo da busca ou os filtros de categoria.
            </p>
          </div>
        )}
      </section>

      {/* Interactive Gift Checkout Dialog */}
      <Dialog
        open={Boolean(selectedGift)}
        onOpenChange={(open) => {
          if (!open) {
            closeModal();
          }
        }}
      >
        <DialogContent>
          {selectedGift ? (
            <>
              <DialogHeader className="items-center text-center mb-2">
                <span className="font-label-sm text-label-sm uppercase tracking-widest font-semibold text-secondary mb-2">
                  {selectedGift.categoryLabel}
                </span>
                <DialogTitle>{selectedGift.modalTitle}</DialogTitle>
                <DialogDescription>
                  Preencha seus dados para enviar um recado com o presente.
                </DialogDescription>
              </DialogHeader>

              {!modalSubmitted ? (
                <form className="space-y-4" noValidate onSubmit={handleSubmit}>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="gift-guest-name"
                      className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold"
                    >
                      Seu Nome Completo{" "}
                      <span className="text-error" aria-hidden="true">
                        *
                      </span>
                    </Label>
                    <Input
                      ref={guestNameRef}
                      id="gift-guest-name"
                      name="guestName"
                      type="text"
                      required
                      autoComplete="name"
                      enterKeyHint="next"
                      aria-invalid={guestNameError ? "true" : "false"}
                      aria-describedby={
                        guestNameError ? "gift-guest-name-error" : undefined
                      }
                      value={guestName}
                      onChange={(e) => {
                        const val = e.target.value;
                        setGuestName(val);
                        setGuestNameDirty(true);
                        if (guestNameError && !validateGuestName(val)) {
                          setGuestNameError(null);
                        }
                      }}
                      onBlur={(e) => {
                        if (guestNameDirty || guestNameError) {
                          setGuestNameError(validateGuestName(e.target.value));
                        }
                      }}
                      placeholder="Como quer ser identificado"
                    />
                    {guestNameError ? (
                      <p
                        id="gift-guest-name-error"
                        className="font-body-sm text-body-sm text-error"
                      >
                        {guestNameError}
                      </p>
                    ) : null}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <span className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold">
                        Valor da Cota
                      </span>
                      <div className="min-h-12 px-4 flex items-center rounded-lg bg-surface-container-low border border-outline-variant/40 font-headline-sm text-headline-sm text-primary font-bold">
                        R$ {selectedGift.priceFormatted}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="quota-count"
                        className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold"
                      >
                        Quantidade de Cotas
                      </Label>
                      <Select
                        value={String(quotaCount)}
                        onValueChange={(value) =>
                          setQuotaCount(Number.parseInt(value, 10))
                        }
                      >
                        <SelectTrigger
                          id="quota-count"
                          className="min-h-12 rounded-lg"
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 cota</SelectItem>
                          <SelectItem value="2">2 cotas</SelectItem>
                          <SelectItem value="3">3 cotas</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="gift-guest-message"
                      className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold"
                    >
                      Mensagem de Carinho aos Noivos
                    </Label>
                    <Textarea
                      id="gift-guest-message"
                      name="guestMessage"
                      rows={3}
                      enterKeyHint="done"
                      value={guestMessage}
                      onChange={(e) => setGuestMessage(e.target.value)}
                      placeholder="Escreva votos de felicidade para Jair & Aimée..."
                      className="min-h-21"
                    />
                  </div>

                  <div className="pt-2">
                    <Separator className="bg-surface-container-high" />
                    <div className="flex justify-between items-center py-3">
                      <span className="font-label-lg text-label-lg text-on-surface-variant">
                        Total do Presente:
                      </span>
                      <span className="font-headline-sm text-headline-sm text-primary font-bold">
                        R$ {totalFormatted}
                      </span>
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full py-3.5 h-auto uppercase tracking-wider font-semibold shadow-lg"
                    >
                      <span>Confirmar &amp; Ir para Pagamento</span>
                    </Button>
                  </div>
                </form>
              ) : (
                <div role="status" className="text-center py-6">
                  <h4 className="font-headline-md text-headline-md text-primary mb-2">
                    Muito Obrigado de Coração!
                  </h4>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                    {guestName ? `${guestName}, seu` : "Seu"} presente e recado
                    aqueceram nossos corações. Finalize via PIX para nossa chave
                    oficial (R$ {totalFormatted}) para confirmar a cota!
                  </p>
                  <Button
                    type="button"
                    variant="primary"
                    size="pill"
                    onClick={closeModal}
                    className="px-6 py-2.5 h-auto uppercase tracking-wider"
                  >
                    Fechar
                  </Button>
                </div>
              )}
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
