import type { Metadata } from "next";
import "./globals.css";
import { AnalyticsGate, CookieConsent } from "@/components/CookieConsent";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { BrandPreloader } from "@/components/BrandPreloader";
import { isDemoMode } from "@/config/server";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "IAMAZONASCS | Consultoria imobiliária em Manaus",
    template: "%s | IAMAZONASCS",
  },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: siteConfig.name,
    title: "IAMAZONASCS | Consultoria imobiliária em Manaus",
    description: siteConfig.description,
    url: "/",
  },
  robots: isDemoMode
    ? { index: false, follow: false, nocache: true }
    : { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add('js');` }} />
      </head>
      <body className="flex min-h-screen flex-col bg-surface text-text-main antialiased">
        <BrandPreloader />
        <a
          href="#conteudo-principal"
          className="fixed left-4 top-3 z-[100] -translate-y-24 rounded-lg bg-white px-4 py-3 font-bold text-primary shadow-lg transition focus:translate-y-0"
        >
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo-principal" className="flex-1" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <CookieConsent />
        <AnalyticsGate />
      </body>
    </html>
  );
}
