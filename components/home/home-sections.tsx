import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { BentoCard } from "@/components/ui/bento-card";

export function HomeHero() {
  return (
    <section className="container-site relative grid items-center gap-gutter pt-16 pb-12 md:grid-cols-12 md:pt-24 md:pb-20">
      <div className="md:col-span-7">
        <span
          className="stagger-item text-label-sm text-primary mb-4 inline-block font-semibold uppercase tracking-wider"
          style={{ "--stagger-index": 0 } as CSSProperties}
        >
          Prototipagem 3D · Modelagem · Impressão
        </span>
        <h1
          className="stagger-item text-headline-lg-mobile md:text-display-lg text-on-surface mb-6 text-balance"
          style={{ "--stagger-index": 1 } as CSSProperties}
        >
          Da ideia ao objeto com{" "}
          <span className="text-primary">precisão técnica</span> e design
          acessível.
        </h1>
        <p
          className="stagger-item text-body-lg text-on-surface-variant mb-8 max-w-2xl text-pretty"
          style={{ "--stagger-index": 2 } as CSSProperties}
        >
          Um estúdio de prototipagem rápida focado em traduzir conceitos em
          geometrias reais. FDM, SLA, modelagem orgânica e paramétrica,
          brinquedos sensoriais e cortadores personalizados.
        </p>
        <div
          className="stagger-item flex flex-col gap-3 sm:flex-row"
          style={{ "--stagger-index": 3 } as CSSProperties}
        >
          <Link href="/contact" className="btn btn-primary brand-glow-hover">
            Solicitar Orçamento
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </Link>
          <Link href="/services" className="btn btn-secondary">
            Conhecer Serviços
          </Link>
        </div>
        <div
          className="stagger-item mt-10 flex items-center gap-8 text-label-sm text-on-surface-variant"
          style={{ "--stagger-index": 4 } as CSSProperties}
        >
          <div>
            <strong className="text-headline-md text-primary block">+500</strong>
            <span>Projetos entregues</span>
          </div>
          <div>
            <strong className="text-headline-md text-primary block">0.1mm</strong>
            <span>Precisão SLA</span>
          </div>
          <div>
            <strong className="text-headline-md text-primary block">7 dias</strong>
            <span>Entrega média</span>
          </div>
        </div>
      </div>
      <div
        className="stagger-item relative md:col-span-5"
        style={{ "--stagger-index": 1 } as CSSProperties}
      >
        <div className="bg-surface-container-lowest relative aspect-square overflow-hidden rounded-2xl shadow-level-2">
          <Image
            src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=80"
            alt="Impressora 3D em ambiente de estúdio, demonstrando precisão e modernidade."
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>
        <div className="bg-secondary-container text-on-secondary-container absolute -bottom-6 -left-6 hidden rounded-xl p-4 shadow-level-1 md:block">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-2xl">eco</span>
            <div>
              <strong className="block text-label-sm">PLA Biodegradável</strong>
              <span className="text-label-sm">Sustentável por padrão</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeServicesHighlights() {
  const services = [
    {
      icon: "view_in_ar",
      title: "Impressão 3D",
      description: "FDM e SLA para protótipos funcionais, miniaturas e peças finais.",
      href: "/services",
    },
    {
      icon: "polyline",
      title: "Modelagem 3D",
      description:
        "Paramétrica para engenharia, orgânica para personagens e brinquedos.",
      href: "/services",
    },
    {
      icon: "toys",
      title: "Brinquedos Sensoriais",
      description: "Fidgets, quebra-cabeças geométricos e painéis de textura.",
      href: "/toys",
    },
    {
      icon: "cookie",
      title: "Cortadores de Biscoito",
      description: "Food-safe PLA, designs exclusivos e corporativos.",
      href: "/shop",
    },
  ];

  return (
    <section className="container-site py-16">
      <SectionHeading
        eyebrow="O que fazemos"
        title="Um ecossistema completo de prototipagem"
        subtitle="Da modelagem à entrega, cobrindo cada etapa do ciclo de desenvolvimento do seu produto."
      />
      <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <Link
            key={s.title}
            href={s.href}
            className="group card hover:border-primary flex flex-col p-6 transition-colors"
          >
            <span className="material-symbols-outlined text-primary mb-4 text-3xl">
              {s.icon}
            </span>
            <h3 className="text-headline-md text-primary mb-2">{s.title}</h3>
            <p className="text-body-md text-on-surface-variant flex-1 text-pretty">
              {s.description}
            </p>
            <span className="text-label-md text-primary mt-4 inline-flex items-center group-hover:gap-2 transition-all">
              Saiba mais
              <span className="material-symbols-outlined ml-1 text-base">arrow_forward</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function HomeProcess() {
  const steps = [
    {
      number: 1,
      title: "Briefing",
      description:
        "Conversamos sobre a sua ideia, referências e restrições técnicas. Avaliamos o material mais adequado.",
    },
    {
      number: 2,
      title: "Modelagem",
      description:
        "Desenhamos a geometria 3D ou tratamos a sua referência com cuidado matemático e artístico.",
    },
    {
      number: 3,
      title: "Impressão",
      description:
        "Produzimos em FDM ou SLA com controle de qualidade rigoroso e acabamento manual quando necessário.",
    },
    {
      number: 4,
      title: "Entrega",
      description:
        "Embalagem cuidadosa e envio rastreado para todo o Brasil, com rastreamento do projeto.",
    },
  ];

  return (
    <section className="bg-surface-soft py-16">
      <div className="container-site">
        <SectionHeading
          align="center"
          eyebrow="Como trabalhamos"
          title="Processo iterativo, transparente e rápido"
          subtitle="Da primeira conversa à entrega, você acompanha cada etapa do projeto."
        />
        <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-surface-container-lowest border-grid-line rounded-xl border p-6 shadow-level-1"
            >
              <div className="bg-primary text-on-primary mb-4 flex h-12 w-12 items-center justify-center rounded-full text-headline-md font-bold">
                {step.number}
              </div>
              <h3 className="text-headline-md text-on-surface mb-2">
                {step.title}
              </h3>
              <p className="text-body-md text-on-surface-variant text-pretty">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomePhotoToCharacterCTA() {
  return (
    <section className="container-site py-16">
      <BentoCard
        variant="on-primary"
        className="flex flex-col items-center justify-between gap-8 md:flex-row"
        dotGrid
      >
        <div className="max-w-2xl">
          <span className="text-label-sm text-secondary-fixed mb-3 inline-block font-semibold uppercase tracking-wider">
            Novidade
          </span>
          <h2 className="text-headline-lg-mobile md:text-headline-lg text-on-primary mb-4 text-balance">
            Transforme uma foto em um personagem 3D
          </h2>
          <p className="text-body-lg text-primary-fixed-dim text-pretty">
            Envie uma foto e nossa equipe de artistas digitais esculpe um
            personagem único, impresso em alta resolução com acabamento
            profissional. Colecionáveis perfeitos para presentear ou
            monetizar.
          </p>
        </div>
        <Link
          href="/custom-orders"
          className="btn btn-on-primary shrink-0 brand-glow-hover"
        >
          Criar meu Personagem
        </Link>
      </BentoCard>
    </section>
  );
}

export function HomeKidsFoodTeaser() {
  return (
    <section className="container-site pb-24">
      <div className="bg-surface-container-lowest border-grid-line grid items-center gap-gutter rounded-2xl border p-8 shadow-level-1 md:grid-cols-2 md:p-12">
        <div>
          <span className="text-label-sm text-secondary mb-3 inline-block font-semibold uppercase tracking-wider">
            Linha Kids & Food
          </span>
          <h2 className="text-headline-lg-mobile md:text-headline-lg text-primary mb-4 text-balance">
            Brinquedos e cortadores para crianças e cozinhas
          </h2>
          <p className="text-body-md text-on-surface-variant mb-6 text-pretty">
            Material food-safe, designs pedagógicos e seguros. Brinquedos
            sensoriais que acalmam, cortadores que divertem na cozinha.
          </p>
          <Link href="/toys" className="btn btn-primary">
            Conheça a linha
          </Link>
        </div>
        <div className="relative aspect-video overflow-hidden rounded-xl shadow-level-1">
          <Image
            src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1200&q=80"
            alt="Criança brincando com brinquedos coloridos e educativos."
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
