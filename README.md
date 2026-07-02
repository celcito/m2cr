# Vértice Studio

Site institucional e e-commerce da **Vértice Studio** — estúdio de prototipagem 3D, modelagem, brinquedos sensoriais e cortadores de biscoito personalizados.

Portado do projeto Stitch `16832537277350709387` (Studio 3D Prototyping & Printing).

## Stack

- **Next.js 16** (App Router, RSC, Turbopack)
- **TypeScript** (strict)
- **Tailwind v4** (CSS-first `@theme`, sem `tailwind.config.ts`)
- **Hanken Grotesk** via `next/font/google`
- **Material Symbols Outlined** via `<link>`
- **Dark mode** via `next-themes`
- **Zustand** (persist) para o carrinho
- **Zod + react-hook-form** para os formulários
- **Resend + React Email** para envio transacional
- **Vercel** para deploy

## Estrutura

```
app/
  layout.tsx          # RootLayout (fontes + ThemeProvider + TopNavBar + Footer)
  globals.css         # @theme + layers (base, components, utilities)
  page.tsx            # /
  services/           # /services
  toys/               # /toys
  shop/               # /shop
  custom-orders/      # /custom-orders
  kids-food/          # /kids-food
  portfolio/          # /portfolio
  testimonials/       # /testimonials
  contact/            # /contact
  api/
    contact/route.ts  # POST → Resend
    custom-order/route.ts
  sitemap.ts
  robots.ts

components/
  layout/             # TopNavBar, Footer, Logo, ThemeToggle, ThemeProvider
  ui/                 # SectionHeading, BentoCard
  home/, services/, toys/, shop/, custom-orders/, contact/, kids-food/

lib/
  nav.ts              # navegação
  products.ts         # data mock dos cortadores
  resend.ts           # factory Resend (instancia SDK dentro do handler)
  email-templates/    # React Email templates
  utils.ts            # cn, formatBRL, slugify

stores/
  cart.ts             # zustand persistido em localStorage

public/images/        # 11 imagens do Stitch + Unsplash nas redesigns
```

## Regras do projeto

1. **Variáveis, funções, tipos, arquivos e pastas** → inglês. Texto visível (UI) → PT-BR.
2. **SDKs com Web APIs** (Resend, Stripe, etc.) → instanciar **dentro** da função handler, após env guards. Nunca em module scope.
3. **Tailwind layered** → `@theme` → `@layer base` → `@layer components` → `@utility`.

## Comandos

```bash
pnpm install         # instalar dependências
pnpm dev             # dev server (Turbopack)
pnpm build           # build de produção
pnpm start           # rodar build
pnpm lint            # ESLint
pnpm format          # Prettier
```

## Variáveis de ambiente

Copie `.env.example` para `.env.local` e preencha:

```env
RESEND_API_KEY=re_xxx
CONTACT_EMAIL=contato@verticestudio.com.br
RESEND_FROM_EMAIL=Vértice Studio <noreply@verticestudio.com.br>
NEXT_PUBLIC_SITE_URL=https://verticestudio.com.br
```

Sem essas envs, os endpoints `/api/contact` e `/api/custom-order` entram em modo stub (validam e respondem 200 sem enviar).

## Deploy

Vercel (configuração padrão Next.js). Configurar as envs no painel do projeto.

## Origem

| Recurso | Fonte |
|---|---|
| DESIGN.md | `~/Downloads/stitch_studio_3d_prototyping_printing/vertex_geometric_studio/DESIGN.md` |
| HTML /services | `.../servi_os_v_rtice_studio_com_personagens_3d/code.html` |
| HTML /toys | `.../brinquedos_sensoriais_e_educativos/code.html` |
| HTML /shop | `.../loja_cortadores_de_biscoito/code.html` |
| HTML /custom-orders | `.../pedidos_personalizados_kids_food/code.html` |
| Imagens Stitch | `lh3.googleusercontent.com` (URLs nos HTMLs) |
| Imagens redesigns | `images.unsplash.com` (Home, Kids & Food) |
