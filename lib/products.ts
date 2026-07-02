export type ProductTheme =
  | "animals"
  | "letters-numbers"
  | "geometric"
  | "dates";

export type ProductSize = "small" | "medium" | "large" | "custom";

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  theme: ProductTheme;
  size: ProductSize;
  sizeLabel: string;
  priceCents: number | null;
  priceLabel: string;
  image: string;
  imageAlt: string;
  highlight?: boolean;
};

export const productThemes: { value: ProductTheme; label: string }[] = [
  { value: "animals", label: "Animais" },
  { value: "letters-numbers", label: "Letras & Números" },
  { value: "geometric", label: "Geométricos" },
  { value: "dates", label: "Datas Comemorativas" },
];

export const productSizes: { value: ProductSize; label: string }[] = [
  { value: "small", label: "Pequeno (5cm)" },
  { value: "medium", label: "Médio (8cm)" },
  { value: "large", label: "Grande (12cm)" },
  { value: "custom", label: "Personalizado" },
];

export const products: Product[] = [
  {
    id: "fox",
    slug: "raposa-geometrica",
    name: "Raposa Geométrica",
    description: "Cortador geométrico com pontas precisas para detalhes delicados.",
    theme: "animals",
    size: "medium",
    sizeLabel: "Médio (8cm)",
    priceCents: 1590,
    priceLabel: "R$ 15,90",
    image: "/images/shop/fox.jpg",
    imageAlt:
      "Close-up de um cortador de biscoito 3D roxo em formato de raposa geométrica, sobre fundo branco.",
    highlight: true,
  },
  {
    id: "alphabet",
    slug: "kit-alfabeto",
    name: "Kit Alfabeto",
    description: "Conjunto completo de 26 cortadores em tamanho pequeno para letras e números.",
    theme: "letters-numbers",
    size: "small",
    sizeLabel: "Pequeno (5cm) - 26 peças",
    priceCents: 8990,
    priceLabel: "R$ 89,90",
    image: "/images/shop/alphabet.jpg",
    imageAlt:
      "Conjunto de cortadores 3D em verde menta, formato de alfabeto, dispostos em superfície de madeira clara.",
    highlight: true,
  },
  {
    id: "logo-corporate",
    slug: "logo-corporativo",
    name: "Logo Corporativo",
    description:
      "Cortador com a forma do logo da sua empresa. Ideal para ações de marketing e brindes.",
    theme: "geometric",
    size: "custom",
    sizeLabel: "Personalizado",
    priceCents: null,
    priceLabel: "Sob Consulta",
    image: "/images/shop/logo-corporate.jpg",
    imageAlt:
      "Cortador 3D personalizado no formato de um logo corporativo, com biscoito assado ao lado em prato branco.",
  },
  {
    id: "t-rex",
    slug: "dinossauro-t-rex",
    name: "Dinossauro T-Rex",
    description: "Cortador divertido em tamanho grande, perfeito para festas infantis.",
    theme: "animals",
    size: "large",
    sizeLabel: "Grande (12cm)",
    priceCents: 1890,
    priceLabel: "R$ 18,90",
    image: "/images/shop/t-rex.jpg",
    imageAlt:
      "Cortador 3D roxo brilhante em formato de dinossauro T-Rex, sobre fundo branco.",
    highlight: true,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
