import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Portfólio",
  description:
    "Cases de prototipagem 3D, modelagem, brinquedos sensoriais e cortadores personalizados da M2CR Studio.",
};

const cases = [
  {
    id: 1,
    title: "Personagem colecionável para evento corporativo",
    category: "Personagens 3D",
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=1200&q=80",
  },
  {
    id: 2,
    title: "Brinquedo sensorial para clínica de terapia",
    category: "Brinquedos",
    image: "https://images.unsplash.com/photo-1558877385-8c1f3b67f0d1?w=1200&q=80",
  },
  {
    id: 3,
    title: "Linha completa de cortadores para confeitaria",
    category: "Cortadores",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80",
  },
  {
    id: 4,
    title: "Protótipo funcional de peça mecânica",
    category: "Engenharia",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=80",
  },
  {
    id: 5,
    title: "Miniatura arquitetônica para apresentação",
    category: "Modelagem",
    image: "https://images.unsplash.com/photo-1581092446327-9b52bd1570c2?w=1200&q=80",
  },
  {
    id: 6,
    title: "Brinquedo educativo para escola infantil",
    category: "Brinquedos",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1200&q=80",
  },
];

export default function PortfolioPage() {
  return (
    <div className="container-site pt-24 pb-16 md:pt-32">
      <SectionHeading
        eyebrow="Portfólio"
        title="Projetos entregues para clientes em todo o Brasil"
        subtitle="Uma seleção de cases que demonstram a versatilidade da nossa produção em prototipagem, brinquedos e culinária."
      />
      <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-3">
        {cases.map((c) => (
          <article key={c.id} className="group card overflow-hidden">
            <div className="bg-surface-soft relative aspect-[4/3] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.image}
                alt={c.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <span className="chip chip-secondary mb-3">{c.category}</span>
              <h3 className="text-headline-md text-on-surface text-pretty">
                {c.title}
              </h3>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-16 text-center">
        <p className="text-body-md text-on-surface-variant mb-6">
          Quer ver um case específico ou tem um projeto em mente?
        </p>
        <Link href="/contact" className="btn btn-primary">
          Falar com a equipe
        </Link>
      </div>
    </div>
  );
}
