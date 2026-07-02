import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { TopNavBar } from "@/components/layout/top-nav-bar";
import { Footer } from "@/components/layout/footer";
import { PageTransition } from "@/components/layout/page-transition";
import { NavigationProgress } from "@/components/layout/navigation-progress";
import { Toaster } from "sonner";
import "./globals.css";

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://m2crstudio.com.br",
  ),
  title: {
    default: "M2CR Studio — Prototipagem 3D & Impressão",
    template: "%s | M2CR Studio",
  },
  description:
    "Estúdio de prototipagem rápida, modelagem 3D e impressão. Da concepção digital à realidade física com precisão técnica e design acessível.",
  keywords: [
    "prototipagem 3D",
    "impressão 3D",
    "modelagem 3D",
    "cortadores de biscoito",
    "brinquedos sensoriais",
    "personagens 3D",
  ],
  authors: [{ name: "M2CR Studio" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "M2CR Studio",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${hanken.variable}`}>
      <body className="bg-background text-on-background flex min-h-screen flex-col font-body-md">
        <a href="#main" className="skip-link">
          Pular para o conteúdo
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <NavigationProgress />
          <TopNavBar />
          <main id="main" className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <Toaster position="top-right" richColors closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
