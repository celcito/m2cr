import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { BentoCard } from "@/components/ui/bento-card";
import { products } from "@/lib/products";

export function UnifiedHero() {
  return (
    <section className="container-site relative grid items-center gap-gutter pt-16 pb-12 md:grid-cols-12 md:pt-24 md:pb-20">
      <div className="md:col-span-6">
        <span className="bg-secondary-container text-on-secondary-container mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-label-sm font-semibold">
          <span className="material-symbols-outlined text-base">child_care</span>
          Linha Kids & Food
        </span>
        <h1 className="text-headline-lg-mobile md:text-display-lg text-on-surface mb-6 text-balance">
          Brinquedos que acalmam.{" "}
          <span className="text-primary">Cozinha que diverte.</span>
        </h1>
        <p className="text-body-lg text-on-surface-variant mb-8 text-pretty">
          A linha M2CR Kids &amp; Food une design lúdico, materiais
          food-safe e princípios pedagógicos. Brinquedos sensoriais que
          ensinam, cortadores que transformam a cozinha em brincadeira.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href="#brinquedos" className="btn btn-primary brand-glow-hover">
            Ver Brinquedos
          </a>
          <a href="#cortadores" className="btn btn-secondary">
            Cortadores
          </a>
        </div>
      </div>
      <div className="relative md:col-span-6">
        <div className="bg-surface-container-lowest relative aspect-square overflow-hidden rounded-2xl shadow-level-2">
          <Image
            src="/images/toys/fidget-hero.jpg"
            alt="Brinquedo fidget geométrico 3D com segmentos em cores pastel sobre mesa branca, demonstrando precisão técnica e design acessível."
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}

export function LinePillars() {
  const pillars = [
    {
      icon: "verified_user",
      title: "Food-Safe",
      description: "PLA certificado para contato com alimentos. Lavável e durável.",
      bg: "bg-secondary-container text-on-secondary-container",
    },
    {
      icon: "psychology",
      title: "Pedagógico",
      description: "Design baseado em princípios terapêuticos e de desenvolvimento motor.",
      bg: "bg-primary-container text-on-primary-container",
    },
    {
      icon: "favorite",
      title: "Inclusivo",
      description: "Cores, formas e forças adaptadas para perfis neurodivergentes.",
      bg: "bg-tertiary-container text-on-tertiary-container",
    },
  ];

  return (
    <section className="container-site pb-12">
      <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
        {pillars.map((p) => (
          <div key={p.title} className="card p-6">
            <div
              className={`icon-circle mb-4 flex h-12 w-12 items-center justify-center ${p.bg}`}
            >
              <span className="material-symbols-outlined">{p.icon}</span>
            </div>
            <h3 className="text-headline-md text-on-surface mb-2">{p.title}</h3>
            <p className="text-body-md text-on-surface-variant text-pretty">
              {p.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ScienceOfTouch() {
  const benefits = [
    {
      icon: "psychology",
      iconBg: "bg-secondary-container text-on-secondary-container",
      fill: true,
      title: "Foco e Autorregulação",
      description:
        "Movimentos repetitivos e estruturados ajudam a dissipar a energia excedente, facilitando a concentração em ambientes de aprendizado ou trabalho complexo.",
    },
    {
      icon: "architecture",
      iconBg: "bg-primary-container text-on-primary-container",
      fill: true,
      title: "Raciocínio Espacial",
      description:
        "Quebra-cabeças geométricos introduzem conceitos de volume, simetria e resolução de problemas matemáticos de forma lúdica e tátil.",
    },
    {
      icon: "touch_app",
      iconBg: "bg-tertiary-container text-on-tertiary-container",
      fill: true,
      title: "Estimulação Tátil",
      description:
        "Múltiplas texturas integradas nos materiais fornecem feedback sensorial vital, auxiliando na integração sensorial e no conforto emocional.",
    },
  ];

  return (
    <section
      id="brinquedos"
      className="bg-surface-soft py-16 scroll-mt-24"
    >
      <div className="container-site">
        <SectionHeading
          align="center"
          title="A Ciência do Toque"
          subtitle="Cada peça é projetada com base em princípios pedagógicos e terapêuticos, promovendo a autorregulação e o desenvolvimento motor fino através de interações estruturadas."
        />
        <div className="grid gap-gutter md:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-surface-container-lowest border-grid-line/50 hover:shadow-[0px_8px_30px_rgba(157,149,255,0.15)] rounded-xl border p-8 shadow-level-1 transition-shadow duration-300"
            >
              <div
                className={`icon-circle mb-6 flex h-12 w-12 items-center justify-center ${benefit.iconBg}`}
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                <span className="material-symbols-outlined">{benefit.icon}</span>
              </div>
              <h3 className="text-headline-md text-on-surface mb-3">
                {benefit.title}
              </h3>
              <p className="text-body-md text-on-surface-variant text-pretty">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SensoryCatalog() {
  return (
    <section className="container-site py-16">
      <h2 className="section-heading mb-8">Catálogo Sensorial</h2>
      <div className="grid auto-rows-[300px] grid-cols-1 gap-gutter md:grid-cols-12">
        <BentoCard className="group flex flex-col overflow-hidden border border-grid-line/30 sm:flex-row md:col-span-8">
          <div className="relative h-48 overflow-hidden sm:h-full sm:w-1/2">
            <Image
              src="/images/toys/fidget-articulated.jpg"
              alt="Close macro de fidget articulado impresso em 3D em menta e lavanda, mostrando layer lines precisas."
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
          <div className="dot-grid flex flex-col justify-center bg-white p-8 sm:w-1/2 dark:bg-surface-container-lowest">
            <span className="text-secondary mb-2 text-label-sm font-semibold tracking-wider uppercase">
              Engenharia Articulada
            </span>
            <h3 className="text-headline-md text-on-surface mb-2">
              Fidgets Impressos em 3D
            </h3>
            <p className="text-body-md text-on-surface-variant mb-4 text-pretty">
              Peças maleáveis com articulações precisas impressas em uma única
              etapa. Oferecem um feedback mecânico satisfatório e silencioso.
            </p>
            <Link
              href="/shop"
              className="text-primary group-hover:text-brand-glow inline-flex items-center text-label-md font-medium transition-colors"
            >
              Ver Detalhes{" "}
              <span className="material-symbols-outlined ml-1 text-lg">
                arrow_forward
              </span>
            </Link>
          </div>
        </BentoCard>

        <BentoCard className="group flex flex-col overflow-hidden border border-grid-line/30 md:col-span-4">
          <div className="relative h-1/2 overflow-hidden">
            <Image
              src="/images/toys/texture-panels.jpg"
              alt="Composição abstrata de superfícies texturizadas em cores pastel como lavanda, menta e amarelo, para estimulação tátil."
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </div>
          <div className="bg-surface-container-lowest relative z-10 flex h-1/2 flex-col justify-center p-6">
            <h3 className="text-[20px] text-headline-md text-on-surface mb-2">
              Painéis de Textura
            </h3>
            <p className="text-[14px] text-body-md text-on-surface-variant line-clamp-2 text-pretty">
              Superfícies contrastantes desenvolvidas para exploração tátil
              estruturada.
            </p>
          </div>
        </BentoCard>

        <BentoCard className="group flex flex-col overflow-hidden border border-grid-line/30 md:col-span-4">
          <div className="bg-surface-container-lowest relative z-10 flex h-1/2 flex-col justify-center p-6">
            <h3 className="text-[20px] text-headline-md text-on-surface mb-2">
              Lógica Geométrica
            </h3>
            <p className="text-[14px] text-body-md text-on-surface-variant line-clamp-2 text-pretty">
              Módulos de encaixe que traduzem teoremas matemáticos em
              brincadeira.
            </p>
          </div>
          <div className="relative h-1/2 overflow-hidden">
            <Image
              src="/images/toys/geometric-puzzle.jpg"
              alt="Quebra-cabeça geométrico de madeira e acrílico com peças em roxo, menta e amarelo, exibindo estrutura matemática."
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </div>
        </BentoCard>

        <div className="bg-primary text-on-primary shadow-[0px_4px_20px_rgba(83,74,183,0.2)] relative flex flex-col items-center justify-between overflow-hidden rounded-xl p-8 sm:flex-row md:col-span-8">
          <div className="bg-surface-container-lowest absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-5 blur-3xl" aria-hidden="true" />
          <div className="bg-secondary absolute -bottom-10 -left-10 h-40 w-40 rounded-full opacity-20 blur-2xl" aria-hidden="true" />
          <div className="relative z-10 sm:w-2/3">
            <h3 className="text-headline-lg-mobile md:text-headline-lg mb-4">
              Design Inclusivo por Padrão
            </h3>
            <p className="text-body-md text-primary-fixed-dim max-w-md text-pretty">
              Todos os nossos produtos são submetidos a rigorosos testes de
              acessibilidade, garantindo que as cores, texturas e forças
              necessárias para interação sejam adequadas para um amplo espectro
              de perfis neurodivergentes.
            </p>
          </div>
          <div className="relative z-10 mt-6 flex justify-center sm:mt-0 sm:w-1/3">
            <div className="border-primary-fixed-dim border-secondary-fixed flex h-32 w-32 items-center justify-center rounded-full border-4 border-t">
              <span className="text-headline-md text-[32px] font-bold">100%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CortadoresHighlight() {
  const featured = products.slice(0, 4);
  return (
    <section id="cortadores" className="container-site py-16 scroll-mt-24">
      <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="chip chip-secondary mb-3">Culinária</span>
          <h2 className="section-heading">Cortadores de Biscoito</h2>
          <p className="text-body-md text-on-surface-variant mt-2 max-w-xl text-pretty">
            PLA food-safe, designs exclusivos e sob medida. Do tema de festa
            ao logo da sua marca.
          </p>
        </div>
        <Link href="/shop" className="btn btn-secondary shrink-0">
          Ver Loja Completa
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        {featured.map((product) => (
          <Link
            key={product.id}
            href="/shop"
            className="group card overflow-hidden"
          >
            <div className="bg-surface-soft relative aspect-square p-4">
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
            <div className="p-4">
              <h3 className="text-body-md text-on-surface font-semibold">
                {product.name}
              </h3>
              <span className="text-primary text-body-md mt-1 block font-bold">
                {product.priceLabel}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function CustomOrdersCTA() {
  return (
    <section className="container-site py-8">
      <BentoCard
        variant="on-primary"
        className="flex flex-col items-center justify-between gap-6 md:flex-row"
        dotGrid
      >
        <div className="max-w-2xl">
          <h3 className="text-headline-lg-mobile md:text-headline-lg mb-2 text-on-primary">
            Transforme o desenho do seu filho em realidade
          </h3>
          <p className="text-body-md text-primary-fixed-dim text-pretty">
            Envie o desenho e nossa equipe modela em 3D, imprime e entrega um
            brinquedo único que a criança ajudou a criar.
          </p>
        </div>
        <Link href="/custom-orders" className="btn btn-on-primary shrink-0">
          Criar Personalizado
        </Link>
      </BentoCard>
    </section>
  );
}

export function LineTestimonial() {
  return (
    <section className="container-site pb-24">
      <BentoCard className="text-center" dotGrid>
        <span className="material-symbols-outlined text-primary mx-auto mb-4 text-5xl">
          format_quote
        </span>
        <blockquote className="text-body-lg text-on-surface mx-auto max-w-2xl text-pretty">
          &ldquo;Os brinquedos sensoriais da M2CR ajudaram minha filha de 5
          anos no processo de regulação emocional na escola. O atendimento foi
          cuidadoso do início ao fim.&rdquo;
        </blockquote>
        <footer className="mt-6">
          <strong className="text-on-surface block">Camila S.</strong>
          <span className="text-label-sm text-on-surface-variant">
            Mãe e psicopedagoga
          </span>
        </footer>
      </BentoCard>
    </section>
  );
}
