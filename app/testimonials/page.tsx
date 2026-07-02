import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Depoimentos",
  description:
    "O que clientes e parceiros dizem sobre a M2CR Studio.",
};

const testimonials = [
  {
    name: "Camila S.",
    role: "Psicopedagoga",
    text: "Os brinquedos sensoriais da M2CR ajudaram minha filha no processo de regulação emocional. O atendimento foi cuidadoso do início ao fim.",
  },
  {
    name: "Rafael M.",
    role: "Engenheiro de Produto",
    text: "A prototipagem rápida deles economizou semanas no nosso ciclo de desenvolvimento. Precisão impecável em FDM e SLA.",
  },
  {
    name: "Juliana T.",
    role: "Confeiteira",
    text: "Os cortadores personalizados são perfeitos. Food-safe, designs exclusivos e o cliente da festa amou o tema.",
  },
  {
    name: "Pedro A.",
    role: "Designer",
    text: "Modelagem orgânica com nível de detalhe impressionante. Capturaram a essência do personagem que eu desenhei.",
  },
];

export default function TestimonialsPage() {
  return (
    <div className="container-site pt-24 pb-16 md:pt-32">
      <SectionHeading
        align="center"
        eyebrow="Depoimentos"
        title="O que clientes e parceiros dizem"
        subtitle="Confiança construída em cada projeto entregue."
      />
      <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
        {testimonials.map((t) => (
          <figure key={t.name} className="card p-8">
            <span className="material-symbols-outlined text-primary mb-4 text-4xl">
              format_quote
            </span>
            <blockquote className="text-body-lg text-on-surface mb-6 text-pretty">
              {t.text}
            </blockquote>
            <figcaption>
              <strong className="text-on-surface block">{t.name}</strong>
              <span className="text-label-sm text-on-surface-variant">
                {t.role}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
