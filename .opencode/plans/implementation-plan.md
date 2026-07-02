# M2CR Studio — Plano de Implementação Next.js

Site institucional da **M2CR Studio** (prototipagem 3D + linha Kids & Food) portado do projeto Stitch `16832537277350709387`.

## Stack & Decisões

| Item | Escolha |
|---|---|
| Framework | Next.js 15 (App Router, RSC, Turbopack) |
| Linguagem | TypeScript (strict) |
| Estilo | **Tailwind v4** (CSS-first `@theme`, sem `tailwind.config.ts`) |
| Package manager | **pnpm** (11.9.0) |
| Fontes | `next/font/google` → Hanken Grotesk (400/500/600/700); Material Symbols Outlined via `<link>` self-host |
| Dark mode | `next-themes` + toggle no TopNavBar |
| Formulários | Resend + React Email (`@react-email/components`) |
| Imagens | Baixadas para `public/images/`, otimizadas com `next/image` |
| SEO | `metadata` por rota + `sitemap.ts` + `robots.ts` |
| Ícones | Material Symbols (fidelidade) |
| Deploy | Vercel |
| Lint/Format | ESLint (config Next) + Prettier |

## Regras do Projeto (hard constraints)

1. **Nomes em inglês**: variáveis, funções, tipos, interfaces, enums, constantes, props, arquivos e pastas → inglês. Texto visível (UI) e metadata → PT-BR.
2. **SDKs com Web APIs** (Resend, Stripe, etc.): instanciar **dentro da função handler**, após env guards. Nunca em module scope.
3. **Tailwind layered**: usar `@layer base` / `@layer components` / `@utility` para organizar o CSS. Ordem: `@import "tailwindcss"` → `@theme` → `@layer base` → `@layer components` → `@utility`.

## Roteamento (EN URLs + PT labels)

| URL | Página | Label visível |
|---|---|---|
| `/` | Home M2CR Studio | "Início" |
| `/kids-food` | Home M2CR Kids & Food | "Kids & Food" |
| `/services` | Serviços | "Serviços" |
| `/toys` | Brinquedos Sensoriais | "Brinquedos" |
| `/shop` | Loja Cortadores | "Loja" |
| `/custom-orders` | Pedidos Personalizados | "Personalizados" |
| `/portfolio` | Portfólio (stub) | "Portfólio" |
| `/testimonials` | Depoimentos (stub) | "Depoimentos" |
| `/contact` | Contato (form Resend) | "Contato" |

## Estrutura de arquivos

```
m2cr/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── services/page.tsx
│   ├── toys/page.tsx
│   ├── shop/page.tsx
│   ├── custom-orders/page.tsx
│   ├── kids-food/page.tsx
│   ├── portfolio/page.tsx
│   ├── testimonials/page.tsx
│   ├── contact/page.tsx
│   └── api/
│       ├── contact/route.ts
│       └── custom-order/route.ts
├── components/
│   ├── layout/ (TopNavBar, Footer, Logo, MobileNav, ThemeToggle)
│   ├── ui/ (Button, Chip, Card, SectionHeading, DotGrid, Container)
│   ├── home/ (Hero, ServicesHighlights, ProcessSteps)
│   ├── services/ (ServicesBento, ServiceSubCard, PhotoToCharacter)
│   ├── toys/ (ToyHero, ScienceOfTouch, SensoryCatalog)
│   ├── shop/ (ShopHero, ShopFilters, ProductCard, ProductGrid, CartDrawer)
│   ├── custom-orders/ (OrderWizard, StepType, StepUpload, StepDetails, InspirationSidebar)
│   └── contact/ (ContactForm)
├── lib/ (products, nav, content, resend factory, email-templates, utils)
├── stores/ (cart — zustand)
├── public/images/{home,services,toys,shop,custom-orders}/
├── .env.example
├── .gitignore
├── .eslintrc.json
├── .prettierrc
├── next.config.mjs
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
└── README.md
```

## Design System — M2CR Studio

Paleta do cubo 3D M2CR:
- Primary: `#7C3AED` (roxo) / Primary Container: `#EDE9FE`
- Secondary: `#F97316` (laranja) / Secondary Container: `#FFF7ED`
- Tertiary: `#3B82F6` (azul) / Tertiary Container: `#EFF6FF`
- Amber: `#F59E0B` (destaque)
- Surfaces: `#F7F6F3` (base) → `#1A1A1A` (dark)
- Extras: `brand-glow: #A78BFA`, `surface-soft: #FAF9F7`, `grid-line: #E3E0DB`

Tipografia: **Hanken Grotesk** (única), escala `display-lg / headline-lg / headline-md / body-lg / body-md / label-md / label-sm`.

Espaçamento: 8px baseline, 64px margem desktop, 1280px max-width.

Sombras: Level 1 = `0 4px 20px rgba(44,44,42,0.06)`, Brand Glow = `0 0 24px rgba(139,92,246,0.25)`.

## Padrão SDK com Web APIs (Resend)

```ts
// lib/resend.ts
import { Resend } from "resend";

export function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not configured");
  return new Resend(apiKey);
}

// app/api/contact/route.ts
export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_EMAIL;
  if (!apiKey || !toEmail) {
    return Response.json({ ok: false, error: "Not configured" }, { status: 503 });
  }
  const resend = new Resend(apiKey); // instanciado DENTRO, após guards
  // ...
}
```

## Sequência de execução

1. `pnpm create next-app@latest` + dependências
2. Configurar `globals.css` com `@theme` + layers
3. Layout (TopNavBar, Footer, Logo, ThemeToggle)
4. Download 11 imagens do Stitch para `public/images/`
5. `/services` (1:1 com Stitch)
6. `/toys` (1:1 com Stitch)
7. `/shop` (filtros + cart zustand)
8. `/custom-orders` (wizard 3 steps)
9. `/` redesign do zero
10. `/kids-food` redesign do zero
11. Stubs `/portfolio`, `/testimonials`, `/contact`
12. `metadata` + `sitemap.ts` + `robots.ts`
13. Build + lint + responsivo + a11y

## Critérios de aceite

- [ ] `pnpm dev` sobe sem warnings
- [ ] `pnpm build` completa com sucesso
- [ ] `pnpm lint` sem erros
- [ ] Todas as 9 rotas respondem 200
- [ ] Responsivo em 360/768/1024/1440
- [ ] Dark mode funcional
- [ ] Lighthouse ≥ 90 (Perf / A11y / BP / SEO)
- [ ] Formulários validam e enviam (Resend stub OK)
- [ ] Loja filtra e adiciona ao carrinho
- [ ] Todas as imagens com `alt` descritivo
