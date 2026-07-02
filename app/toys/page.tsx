import type { Metadata } from "next";
import {
  UnifiedHero,
  LinePillars,
  ScienceOfTouch,
  SensoryCatalog,
  CortadoresHighlight,
  CustomOrdersCTA,
  LineTestimonial,
} from "@/components/toys/toy-sections";

export const metadata: Metadata = {
  title: "Brinquedos & Kids & Food",
  description:
    "Linha M2CR Kids & Food: brinquedos sensoriais food-safe, cortadores de biscoito personalizados e design pedagógico inclusivo.",
};

export default function ToysPage() {
  return (
    <>
      <UnifiedHero />
      <LinePillars />
      <ScienceOfTouch />
      <SensoryCatalog />
      <CortadoresHighlight />
      <CustomOrdersCTA />
      <LineTestimonial />
    </>
  );
}
