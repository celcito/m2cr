import type { Metadata } from "next";
import {
  ServicesHero,
  ServicesBento,
  PhotoToCharacter,
} from "@/components/services/services-sections";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Impressão 3D FDM/SLA, modelagem técnica e orgânica, prototipagem rápida e personagens 3D personalizados a partir de fotos.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesBento />
      <PhotoToCharacter />
    </>
  );
}
