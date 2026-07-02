export type NavItem = {
  label: string;
  href: string;
  highlight?: boolean;
};

export const primaryNav: NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Serviços", href: "/services" },
  { label: "Brinquedos", href: "/toys" },
  { label: "Loja", href: "/shop" },
  { label: "Personalizados", href: "/custom-orders" },
  { label: "Portfólio", href: "/portfolio" },
  { label: "Depoimentos", href: "/testimonials" },
  { label: "Contato", href: "/contact" },
];

export const footerNav = {
  brand: {
    title: "M2CR Studio",
    tagline: "© 2024 M2CR Studio. Precision in every dimension.",
  },
  social: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Twitter", href: "#" },
  ],
  info: [
    { label: "Process", href: "/services" },
    { label: "FAQ", href: "/contact" },
  ],
};
