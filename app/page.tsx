import type { Metadata } from "next";
import {
  HomeHero,
  HomeServicesHighlights,
  HomeProcess,
  HomePhotoToCharacterCTA,
  HomeKidsFoodTeaser,
} from "@/components/home/home-sections";

export const metadata: Metadata = {
  title: "M2CR Studio — Prototipagem 3D & Impressão",
  description:
    "Estúdio de prototipagem rápida, modelagem 3D, brinquedos sensoriais, cortadores de biscoito personalizados e personagens 3D a partir de fotos.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeServicesHighlights />
      <HomeProcess />
      <HomePhotoToCharacterCTA />
      <HomeKidsFoodTeaser />
    </>
  );
}
