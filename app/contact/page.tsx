import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Solicite um orçamento para prototipagem 3D, brinquedos sensoriais ou cortadores personalizados. Resposta em até 24h.",
};

const channels = [
  {
    icon: "mail",
    title: "E-mail",
    value: "contato@m2crstudio.com.br",
    href: "mailto:contato@m2crstudio.com.br",
  },
  {
    icon: "schedule",
    title: "Horário",
    value: "Seg–Sex, 9h às 18h",
  },
  {
    icon: "location_on",
    title: "Localização",
    value: "Brasil · Atendimento remoto",
  },
];

export default function ContactPage() {
  return (
    <div className="container-site pt-24 pb-16 md:pt-32">
      <SectionHeading
        title="Vamos conversar sobre o seu projeto"
        subtitle="Resposta em até 24 horas. Para orçamentos detalhados, descreva o máximo que puder: dimensões, material desejado, prazo e referências."
      />
      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="card p-6 md:p-8">
            <ContactForm />
          </div>
        </div>
        <aside className="space-y-4 lg:col-span-2">
          {channels.map((c) => (
            <div
              key={c.title}
              className="card flex items-center gap-4 p-5"
            >
              <div className="bg-primary-container text-on-primary-container icon-circle flex h-10 w-10 items-center justify-center">
                <span className="material-symbols-outlined">{c.icon}</span>
              </div>
              <div>
                <span className="text-label-sm text-on-surface-variant block">
                  {c.title}
                </span>
                {c.href ? (
                  <a
                    href={c.href}
                    className="text-body-md text-on-surface font-semibold hover:text-primary"
                  >
                    {c.value}
                  </a>
                ) : (
                  <span className="text-body-md text-on-surface font-semibold">
                    {c.value}
                  </span>
                )}
              </div>
            </div>
          ))}
          <div className="bg-primary text-on-primary rounded-xl p-6 shadow-level-1">
            <h3 className="text-headline-md mb-2">Atendimento rápido</h3>
            <p className="text-body-md text-primary-fixed-dim text-pretty">
              Para projetos urgentes, marque como &quot;Urgente&quot; no assunto
              e responderemos em até 4 horas úteis.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
