import type { Metadata } from "next";
import { ContactCta } from "@/components/ContactCta";
import { DemoNotice } from "@/components/DemoNotice";
import { PropertyCatalog } from "@/components/PropertyCatalog";
import { isDemoMode } from "@/config/server";
import { siteConfig } from "@/config/site";
import { getProperties } from "@/data/properties";
import { JsonLd } from "@/lib/json-ld";
import { AnimatedSection, Reveal } from "@/components/animations";

export const metadata: Metadata = {
  title: "Imóveis em Manaus",
  description:
    "Consulte o catálogo da IAMAZONASCS e confirme preço e disponibilidade diretamente com Sidney.",
  alternates: { canonical: "/imoveis" },
  openGraph: {
    title: "Imóveis em Manaus",
    description: "Catálogo imobiliário da IAMAZONASCS em Manaus.",
    url: "/imoveis",
  },
};

export default async function ImoveisPage() {
  const properties = await getProperties();
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Início",
        item: siteConfig.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Imóveis",
        item: `${siteConfig.siteUrl}/imoveis`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumb} />
      {isDemoMode && <DemoNotice compact />}
      <AnimatedSection className="container mx-auto px-4 py-16 md:py-20">
        <Reveal as="p" delay={50} className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Manaus, Amazonas</Reveal>
        <Reveal as="h1" delay={150} className="mt-2 font-serif text-4xl font-bold text-primary md:text-5xl">
          Catálogo de imóveis
        </Reveal>
        <Reveal as="p" delay={250} className="mb-10 mt-5 max-w-3xl text-lg leading-8 text-text-muted">
          A revalidação reduz a possibilidade de defasagem; preço e disponibilidade
          devem ser confirmados no contato direto.
        </Reveal>

        {properties.length ? (
          <Reveal delay={350}><PropertyCatalog properties={properties} /></Reveal>
        ) : (
          <Reveal as="section" delay={350} className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
            <h2 className="font-serif text-3xl font-bold text-primary">
              Nosso catálogo está sendo atualizado
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-text-muted">
              Fale diretamente com Sidney para receber opções de imóveis disponíveis em Manaus.
            </p>
            <ContactCta
              message="Olá, Sidney. Gostaria de receber opções de imóveis disponíveis em Manaus."
              placement="catalog_empty_state"
              className="mt-7 inline-flex rounded-lg bg-primary px-6 py-4 font-bold text-white"
            >
              Consultar opções com Sidney
            </ContactCta>
          </Reveal>
        )}
      </AnimatedSection>
    </>
  );
}
