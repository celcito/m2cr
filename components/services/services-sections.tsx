import Image from "next/image";
import { BentoCard } from "@/components/ui/bento-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function ServicesHero() {
  return (
    <section className="container-site mb-24 grid grid-cols-1 items-center gap-gutter py-12 md:grid-cols-2 md:py-20">
      <div>
        <h1 className="text-headline-lg-mobile md:text-display-lg text-primary mb-6 text-balance">
          Materializando a Inovação
        </h1>
        <p className="text-body-lg text-on-surface-variant text-pretty">
          Da concepção digital à realidade física, oferecemos um ecossistema
          completo de serviços de prototipagem rápida e modelagem 3D. Precisão
          técnica combinada com uma abordagem acessível e orgânica para dar vida
          às suas ideias.
        </p>
      </div>
      <div className="relative h-64 overflow-hidden rounded-xl shadow-level-1 md:h-96">
        <Image
          src="/images/services/hero-3d-printer.jpg"
          alt="Impressora 3D FDM moderna operando em ambiente iluminado, produzindo protótipo geométrico em filamento roxo."
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </section>
  );
}

export function ServicesBento() {
  return (
    <section className="container-site mb-24 grid grid-cols-1 gap-gutter md:grid-cols-12">
      <BentoCard
        className="md:col-span-8"
        dotGrid
      >
        <div className="mb-6 flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-4xl">
            view_in_ar
          </span>
          <h2 className="text-headline-lg text-primary">
            Impressão 3D Avançada
          </h2>
        </div>
        <p className="text-body-md text-on-surface-variant mb-6 text-pretty">
          Dominamos as principais tecnologias de manufatura aditiva para garantir
          o equilíbrio perfeito entre custo, resistência e detalhamento visual
          para cada projeto específico.
        </p>
        <div className="mt-auto grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="bg-surface-soft border-grid-line rounded-lg border p-6">
            <h3 className="text-headline-md text-primary mb-2">FDM</h3>
            <span className="chip chip-secondary mb-4">Filamento Fundido</span>
            <p className="text-body-md text-on-surface-variant text-pretty">
              Ideal para peças estruturais, gabaritos e protótipos funcionais.
              Oferece alta resistência mecânica utilizando polímeros
              termoplásticos como PLA, ABS e PETG, construídos camada por
              camada com precisão matemática.
            </p>
          </div>
          <div className="bg-surface-soft border-grid-line rounded-lg border p-6">
            <h3 className="text-headline-md text-primary mb-2">SLA</h3>
            <span className="chip chip-primary mb-4">Resina Fotocurável</span>
            <p className="text-body-md text-on-surface-variant text-pretty">
              A escolha definitiva para miniaturas, joias e peças que exigem
              superfícies perfeitamente lisas e detalhes microscópicos. Um laser
              ultravioleta solidifica a resina líquida com resolução
              impecável.
            </p>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="md:col-span-4">
        <div className="mb-6 flex items-center gap-3">
          <span className="material-symbols-outlined text-secondary text-4xl">
            polyline
          </span>
          <h2 className="text-headline-lg text-primary">Modelagem 3D</h2>
        </div>
        <p className="text-body-md text-on-surface-variant mb-6 flex-grow text-pretty">
          Transformamos conceitos e esboços em geometrias prontas para a
          fabricação, operando em duas frentes complementares.
        </p>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary mt-1">
              architecture
            </span>
            <div>
              <strong className="text-label-md text-on-background mb-1 block">
                Modelagem Paramétrica (Técnica)
              </strong>
              <span className="text-body-md text-on-surface-variant">
                Foco em engenharia, medidas exatas, tolerâncias mecânicas e
                montagens funcionais.
              </span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-secondary mt-1">
              brush
            </span>
            <div>
              <strong className="text-label-md text-on-background mb-1 block">
                Modelagem Orgânica (Escultura)
              </strong>
              <span className="text-body-md text-on-surface-variant">
                Criação de formas fluidas, personagens e texturas complexas
                impossíveis por métodos tradicionais.
              </span>
            </div>
          </div>
        </div>
      </BentoCard>

      <BentoCard
        variant="on-primary"
        className="md:col-span-12 flex flex-col items-center justify-between gap-8 md:flex-row"
      >
        <div className="max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="material-symbols-outlined text-secondary-fixed text-4xl">
              rocket_launch
            </span>
            <h2 className="text-headline-lg text-on-primary">
              Prototipagem Rápida
            </h2>
          </div>
          <p className="text-body-lg text-primary-fixed-dim text-pretty">
            Acelere seu ciclo de desenvolvimento. O processo iterativo permite
            testar ergonomia, funcionalidade e estética antes de investir em
            ferramentas caras de produção em massa. Falhe rápido, inove mais
            rápido ainda.
          </p>
        </div>
        <a href="/contact" className="btn btn-on-primary shrink-0">
          Iniciar Projeto
        </a>
      </BentoCard>
    </section>
  );
}

export function PhotoToCharacter() {
  const steps = [
    {
      icon: "add_a_photo",
      iconBg: "bg-primary-container text-on-primary-container",
      title: "1. Envie sua Foto",
      description:
        "Carregue uma foto nítida de rosto ou corpo inteiro para servir de referência.",
    },
    {
      icon: "face_6",
      iconBg: "bg-secondary-container text-on-secondary-container",
      title: "2. Modelagem Artística",
      description:
        "Nossos artistas esculpem digitalmente cada detalhe para capturar a essência da pessoa.",
    },
    {
      icon: "precision_manufacturing",
      iconBg: "bg-primary-fixed-dim text-on-primary-fixed-variant",
      title: "3. Impressão & Acabamento",
      description:
        "Imprimimos em alta resolução com acabamento manual para um resultado profissional.",
    },
  ];

  return (
    <section className="bg-surface-soft border-grid-line relative container-site mb-24 overflow-hidden rounded-xl border p-8 md:p-12">
      <div className="bg-primary absolute -right-32 -top-32 h-64 w-64 rounded-full opacity-5" aria-hidden="true" />
      <div className="relative z-10">
        <SectionHeading
          align="center"
          title={
            <>
              Transforme sua Foto em <span className="text-primary">Herói</span>
            </>
          }
          subtitle="Crie um personagem 3D personalizado a partir de uma simples fotografia. Nossa equipe de artistas digitais transforma suas memórias em colecionáveis únicos."
        />
        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.title} className="flex flex-col items-center text-center">
              <div
                className={`icon-circle mb-4 flex h-16 w-16 items-center justify-center ${step.iconBg}`}
              >
                <span className="material-symbols-outlined text-3xl">{step.icon}</span>
              </div>
              <h3 className="text-headline-md text-primary mb-2">{step.title}</h3>
              <p className="text-body-md text-on-surface-variant text-pretty">
                {step.description}
              </p>
            </div>
          ))}
        </div>
        <div className="flex justify-center">
          <a href="/custom-orders" className="btn btn-primary brand-glow-hover">
            Criar meu Personagem
          </a>
        </div>
      </div>
    </section>
  );
}
