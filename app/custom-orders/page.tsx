import type { Metadata } from "next";
import { OrderWizard } from "@/components/custom-orders/order-wizard";

export const metadata: Metadata = {
  title: "Pedidos Personalizados",
  description:
    "Transforme os desenhos dos seus filhos ou suas ideias de culinária em objetos 3D reais. Brinquedos personalizados e cortadores de biscoito sob medida.",
};

export default function CustomOrdersPage() {
  return <OrderWizard />;
}
