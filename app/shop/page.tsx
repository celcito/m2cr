import Image from "next/image";
import type { Metadata } from "next";
import { ShopFilters } from "@/components/shop/shop-filters";
import { FloatingCartButton } from "@/components/shop/floating-cart-button";

export const metadata: Metadata = {
  title: "Loja — Cortadores de Biscoito",
  description:
    "Cortadores de biscoito personalizados impressos em 3D. PLA food-safe, designs exclusivos para culinária, festas e brindes corporativos.",
};

export default function ShopPage() {
  return (
    <>
      <section className="container-site relative mb-16 pt-12">
        <div className="dot-grid pointer-events-none absolute inset-0 -z-10 rounded-3xl opacity-50" aria-hidden="true" />
        <div className="bg-surface-container-lowest border-grid-line flex flex-col items-center gap-8 rounded-3xl border p-8 shadow-level-1 md:flex-row md:p-12">
          <div className="flex-1">
            <h1 className="text-headline-lg-mobile md:text-display-lg text-primary mb-4 text-balance">
              Cortadores de Biscoito Personalizados
            </h1>
            <p className="text-body-lg text-on-surface-variant mb-6 text-pretty">
              Dê vida às suas ideias mais doces com nossos cortadores 3D.
              Precisão milimétrica, designs exclusivos e material 100% seguro
              para alimentos.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="chip chip-secondary">
                <span className="material-symbols-outlined text-sm">verified</span>{" "}
                Food-Safe PLA
              </span>
              <span className="chip chip-primary">
                <span className="material-symbols-outlined text-sm">
                  design_services
                </span>{" "}
                Design Sob Medida
              </span>
            </div>
          </div>
          <div className="border-grid-line relative aspect-video w-full flex-1 overflow-hidden rounded-xl shadow-level-1">
            <Image
              src="/images/shop/hero.jpg"
              alt="Biscoitos em formato de estrela e coração ao lado de cortadores 3D roxos sobre bancada de mármore branco."
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="container-site mb-24">
        <ShopFilters />
      </section>

      <FloatingCartButton />
    </>
  );
}
