"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ_ITEMS = [
  {
    id: "estacionamento",
    question: "Haverá estacionamento no local do evento?",
    answer: (
      <>
        Sim! A Quinta das Flores dispõe de estacionamento privativo e gratuito
        com segurança no local durante todo o período da cerimônia e festa.
        Também haverá serviço de manobrista para sua total comodidade.
      </>
    ),
  },
  {
    id: "traje",
    question: "Qual é o traje sugerido para os convidados?",
    answer: (
      <>
        O estilo é <strong>Esporte Fino / Passeio Completo</strong>. Para as
        mulheres, vestidos fluidos mídi ou longos (evitar tons de branco,
        off-white e bege claríssimo). Para os homens, camisa social, calça de
        alfaiataria e blazer (o uso de gravata é opcional). Recomenda-se salto
        bloco ou anabela para maior conforto nos gramados.
      </>
    ),
  },
  {
    id: "criancas",
    question: "Posso levar crianças e bebês?",
    answer: (
      <>
        Amamos as crianças! Contudo, devido à capacidade e estrutura do local
        campestre, nosso evento será restrito aos convidados especificados
        formalmente no convite nominal. Agradecemos imensamente a compreensão e
        o carinho.
      </>
    ),
  },
  {
    id: "presentes",
    question: "Como funciona a lista de presentes?",
    answer: (
      <>
        Disponibilizamos nossa lista virtual completa de presentes para o novo
        lar diretamente na aba <em>Lista de Presentes</em> do menu superior. Em
        cada presente, você escolhe o valor que deseja contribuir, com pagamento
        prático e seguro via Pix ou cartão de crédito.
      </>
    ),
  },
];

export function FaqAccordion() {
  return (
    <Accordion type="single" collapsible className="w-full flex flex-col gap-4">
      {FAQ_ITEMS.map((item) => (
        <AccordionItem key={item.id} value={item.id}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
