"use client";

import { useState } from "react";
import {
  AlarmClock,
  Check,
  Clock,
  Heart,
  PlaneTakeoff,
  SlidersHorizontal,
  Utensils,
  Vote,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const TABS = [
  { value: "eu-te-amo", label: 'O Primeiro "Eu Te Amo"' },
  { value: "poke", label: "O Ritual Sagrado do Poke" },
  { value: "lua-de-mel", label: "Lua de Mel dos Sonhos" },
  { value: "manias", label: "Pontualidade & Manias" },
] as const;

type CuriosityKey = (typeof TABS)[number]["value"];

export function CuriositiesTabs() {
  const [activeTab, setActiveTab] = useState<CuriosityKey>("eu-te-amo");

  return (
    <div className="flex flex-col gap-10">
      <div className="flex items-center justify-center">
        <Select
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as CuriosityKey)}
        >
          <SelectTrigger
            aria-label="Selecionar curiosidade"
            className="w-full max-w-sm rounded-xl bg-surface-container-lowest border-outline-variant/40 font-label-md text-label-md font-medium text-primary shadow-sm"
          >
            <SelectValue placeholder="Escolha uma curiosidade" />
          </SelectTrigger>
          <SelectContent>
            {TABS.map((tab) => (
              <SelectItem key={tab.value} value={tab.value}>
                {tab.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {activeTab === "eu-te-amo" && (
        <Card className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-0 p-6 sm:p-8 lg:p-12 rounded-2xl shadow-[0_4px_24px_-4px_rgba(41,16,12,0.06)]">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <div className="inline-flex items-center gap-2 text-secondary font-label-sm text-label-sm uppercase tracking-widest font-bold">
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
              Confissão Inesperada
            </div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
              Quem teve a audácia de falar primeiro?
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              Era um piquenique de primavera em um domingo de sol suave, regado
              a frutas frescas, risadas incontidas e uma playlist de bossa nova
              e soul ao fundo. Jair estava visivelmente ansioso tentando desatar
              um nó da cesta de piquenique quando, no meio de uma frase trivial
              sobre a qualidade do queijo brie, simplesmente soltou:{" "}
              <em className="text-primary font-serif font-medium">
                &ldquo;Eu te amo, sabia?&rdquo;
              </em>
              .
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Aimée congelou por dois segundos, derrubou um morango no gramado e
              riu alto antes de responder:{" "}
              <em className="text-secondary font-serif">
                &ldquo;Ainda bem, porque eu já estava cansada de esperar você
                criar coragem!&rdquo;
              </em>
              .
            </p>
            <Card className="p-5 rounded-xl bg-surface-container border-0 shadow-none flex items-center gap-5 mt-4">
              <div className="w-14 h-14 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0 shadow-sm">
                <Vote className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline gap-2">
                  <span className="font-headline-sm text-headline-sm text-primary font-bold">
                    94%
                  </span>
                  <span className="font-label-md text-label-md text-secondary font-semibold">
                    dos convidados acertaram
                  </span>
                </div>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Na enquete com os padrinhos, a quase unanimidade cravou: Jair
                  não aguentaria guardar esse sentimento por mais de três meses!
                </span>
              </div>
            </Card>
          </div>
          <div className="lg:col-span-5 h-[320px] sm:h-[380px] rounded-xl overflow-hidden shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbDplXJJhzFpbYFoyCSZ6S56-alR36pVnkgoPJDLz5m5-gKa6G3EZhZadxMB-IFwl600qFb2Rjuf6ou-sGTr6PV8bNB0wgxA1_cbix5L4P5F9s41gqqxyDNlFru9977cfhV9K-kMj2cn_HhGC8nguoKNrBVF1QZe9R8_6q3GQ5nZarYoh9pgp4FLPZvH_jjwKIeayCE7TQHxuAJQbA7CJM_yC-olI4BeOPUmgcEwQe"
              alt="Piquenique do primeiro eu te amo"
              className="w-full h-full object-cover"
            />
          </div>
        </Card>
      )}

      {activeTab === "poke" && (
        <Card className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-0 p-6 sm:p-8 lg:p-12 rounded-2xl shadow-[0_4px_24px_-4px_rgba(41,16,12,0.06)]">
          <div className="lg:col-span-5 h-[320px] sm:h-[380px] rounded-xl overflow-hidden shadow-md order-2 lg:order-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuChxSZh_A6ZKEt2o_9biRsgEL6YgF--5CJUPzNjNqe6HRmQg4PV3bmi_zDD8ShTI18n4rG5OztcT0rntnzwEpO0RzvB90wxxwj_7VplJ28S0qhd4Cu0N6Du8RJ7CqZ2EClZXzhpxh1NAB-xMfk0j4qTnDCdLmQbIvd3hIGkX9W2BSynb2J9umF2Bq4DAKPXDKr4pFw6QTG4meSW3fpyg2Ut4On4NXbRDzfy1naHsKyH"
              alt="O Sagrado Poke dos Finais de Semana"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 text-secondary font-label-sm text-label-sm uppercase tracking-widest font-bold">
              <Utensils className="h-[18px] w-[18px]" strokeWidth={1.5} />
              Gastronomia Afetiva
            </div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
              O Sagrado Poke dos Finais de Semana
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              Tudo começou no dia <strong>24 de novembro de 2025</strong>.
              Nenhum dos dois conseguia decidir o que jantar em uma noite
              chuvosa. A solução improvisada foi pedir poke de salmão duplo com
              cream cheese e chips de batata-doce.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Aquela refeição despretensiosa virou pacto de estado. Desde
              então, seja sexta após a maratona da semana ou domingo no
              aconchego do sofá, sentar descalços para saborear o mesmo pedido
              virou o refúgio mais gostoso da rotina.
            </p>
            <div className="flex flex-col gap-2 pt-2">
              <span className="inline-flex items-center gap-2 font-label-md text-label-md text-on-surface font-medium">
                <Check className="h-4 w-4 text-secondary shrink-0" strokeWidth={1.75} />
                Jair: Base de Arroz Branco &amp; Molho Tarê
              </span>
              <span className="inline-flex items-center gap-2 font-label-md text-label-md text-on-surface font-medium">
                <Check className="h-4 w-4 text-secondary shrink-0" strokeWidth={1.75} />
                Aimée: Mix de Folhas &amp; Extra Crisp de Couve
              </span>
            </div>
          </div>
        </Card>
      )}

      {activeTab === "lua-de-mel" && (
        <Card className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-0 p-6 sm:p-8 lg:p-12 rounded-2xl shadow-[0_4px_24px_-4px_rgba(41,16,12,0.06)]">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <div className="inline-flex items-center gap-2 text-secondary font-label-sm text-label-sm uppercase tracking-widest font-bold">
              <PlaneTakeoff className="h-[18px] w-[18px]" strokeWidth={1.5} />
              Próxima Parada
            </div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
              Costa Amalfitana &amp; Mar Mediterrâneo
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              Paredões rochosos vertiginosos, vilas coloridas cravadas no
              penhasco e o cheiro doce de limão siciliano ao entardecer. A lua de
              mel foi arquitetada detalhe por detalhe em noites intermináveis de
              mapas abertos e taças de vinho.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              O itinerário inclui um passeio de barco particular ao redor de
              Capri, explorar os becos floridos de Positano e terminar comendo
              massas artesanais numa taverna escondida em Ravello.
            </p>
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { tag: "Destino 01", name: "Positano" },
                { tag: "Destino 02", name: "Capri" },
                { tag: "Destino 03", name: "Ravello" },
              ].map((dest) => (
                <Card
                  key={dest.name}
                  className="bg-surface-container border-0 shadow-none p-3 rounded-lg text-center"
                >
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary block">
                    {dest.tag}
                  </span>
                  <span className="font-label-lg text-label-lg text-primary font-semibold">
                    {dest.name}
                  </span>
                </Card>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 h-[320px] sm:h-[380px] rounded-xl overflow-hidden shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCs_cZlEtc6-TqM6xUrdSIeZlg56fiTT3U71CnE1E6XLlpoLnsF0uIH9nfo_HkBvOR4nKT312Y3xZUMeSJ1NqloGgtpEXC4MsHMGj93ZjiHzRR_t2wnldD554lpBWUfrxMwIdgz7WLbrFmi8gAJfxYmUmLAN2PybHsXil8XltugvgO_GvsKP5-kvEyclH2edaM_GZLP1FIH4YBIKX_sczIxyAJyfXeRwpNZubJfDAuL"
              alt="Costa Amalfitana"
              className="w-full h-full object-cover"
            />
          </div>
        </Card>
      )}

      {activeTab === "manias" && (
        <Card className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-0 p-6 sm:p-8 lg:p-12 rounded-2xl shadow-[0_4px_24px_-4px_rgba(41,16,12,0.06)]">
          <div className="lg:col-span-5 h-[320px] sm:h-[380px] rounded-xl overflow-hidden shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7qOaTdSAzIDGwK8IJNwCyYFXQCat8Luycl_ZgkZfYxZ3aNSs0MJ0pNfz9xmKovxyqG2XFE0Q-jSeZKLRjmvw-jR2qnexjJtlAbCfkfg8tdfja9i90OUTetQIMSl82yOMwMicFwtIHxcX85kbqXKegLvpSSh8wgyuj-4uhv_1KPEyqYiHqu9cYtEcmZ3sEGtlxDOoOwrVoe9_D_AvAVkSP3Ffyw_2jDWR7bza-odMw"
              alt="Pontualidade e manias do casal"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <div className="inline-flex items-center gap-2 text-secondary font-label-sm text-label-sm uppercase tracking-widest font-bold">
              <AlarmClock className="h-[18px] w-[18px]" strokeWidth={1.5} />
              A Dança do Relógio
            </div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
              Pontualidade Britânica vs. Charme do Atraso
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              Jair considera estar pronto 15 minutos antes como &ldquo;estar em
              cima da hora&rdquo;. Ele já está de sapato amarrado, perfume
              passado e chave na mão enquanto Aimée está escolhendo
              pacientemente o brinco ideal ouvindo podcast.
            </p>
            <div className="space-y-3 pt-2">
              <Card className="p-4 rounded-xl bg-surface-container border-0 shadow-none flex items-start gap-4">
                <Clock
                  className="h-5 w-5 text-primary-container mt-0.5 shrink-0"
                  strokeWidth={1.5}
                />
                <div>
                  <h3 className="font-label-lg text-label-lg text-primary font-bold">
                    A fórmula de paz
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Jair aprendeu a avisar horários com 30 minutos de
                    antecedência psicológica. Resultado: chegam sempre
                    impecavelmente perfeitos e sem estresse.
                  </p>
                </div>
              </Card>
              <Card className="p-4 rounded-xl bg-surface-container border-0 shadow-none flex items-start gap-4">
                <SlidersHorizontal
                  className="h-5 w-5 text-secondary mt-0.5 shrink-0"
                  strokeWidth={1.5}
                />
                <div>
                  <h3 className="font-label-lg text-label-lg text-primary font-bold">
                    Mania de temperatura
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    A eterna batalha termostática: Jair quer o ar-condicionado a
                    19°C estilo polo ártico; Aimée enrolada em duas mantas
                    implorando por 23°C.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
