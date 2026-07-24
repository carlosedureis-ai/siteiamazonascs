import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/ContactCta";
import { DemoNotice } from "@/components/DemoNotice";
import { PropertyMedia } from "@/components/PropertyMedia";
import { PropertyViewTracker } from "@/components/PropertyViewTracker";
import { isDemoMode } from "@/config/server";
import { siteConfig } from "@/config/site";
import { getProperties, getPropertyBySlug } from "@/data/properties";
import { formatPrice, formatPropertyMetric } from "@/lib/format";
import { JsonLd } from "@/lib/json-ld";
import { AnimatedSection, Reveal, StaggerContainer, StaggerItem } from "@/components/animations";

export const dynamicParams = false;

export async function generateStaticParams() {
  const properties = await getProperties();
  if (properties.length === 0) return [{ slug: "placeholder-property" }];
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    return {
      title: "Imóvel não encontrado",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: property.seoTitle,
    description: property.seoDescription,
    alternates: { canonical: `/imoveis/${property.slug}` },
    robots: property.isDemo
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: property.seoTitle,
      description: property.seoDescription,
      url: `/imoveis/${property.slug}`,
    },
  };
}

export default async function PropertyDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) notFound();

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
      {
        "@type": "ListItem",
        position: 3,
        name: property.seoTitle,
        item: `${siteConfig.siteUrl}/imoveis/${property.slug}`,
      },
    ],
  };

  const propertySchema =
    !property.isDemo && !isDemoMode
      ? {
          "@context": "https://schema.org",
          "@type": "Offer",
          url: `${siteConfig.siteUrl}/imoveis/${property.slug}`,
          availability: "https://schema.org/InStock",
          priceCurrency: "BRL",
          ...(property.priceCents !== null
            ? { price: (property.priceCents / 100).toFixed(2) }
            : {}),
          itemOffered: {
            "@type": "Residence",
            name: property.seoTitle,
            description: property.seoDescription,
            address: {
              "@type": "PostalAddress",
              addressLocality: property.city,
              addressRegion: property.state,
              addressCountry: "BR",
            },
          },
        }
      : null;

  return (
    <article className="pb-24">
      <PropertyViewTracker referenceCode={property.referenceCode} />
      <JsonLd data={breadcrumb} />
      {propertySchema && <JsonLd data={propertySchema} />}
      {property.isDemo && <DemoNotice compact />}

      <Reveal delay={100} className="h-[42vh] min-h-80 w-full bg-primary">
        <PropertyMedia property={property} />
      </Reveal>

      <AnimatedSection className="container relative z-10 mx-auto -mt-12 px-4">
        <div className="mx-auto grid max-w-6xl gap-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl md:p-10 lg:grid-cols-[1fr_20rem]">
          <StaggerContainer as="div">
            <StaggerItem as="nav" aria-label="Navegação estrutural" className="mb-6 text-sm text-text-muted">
              <Link href="/" className="underline-offset-4 hover:underline">Início</Link>
              <span aria-hidden="true"> / </span>
              <Link href="/imoveis" className="underline-offset-4 hover:underline">Imóveis</Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">{property.referenceCode}</span>
            </StaggerItem>

            <StaggerItem className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
                {property.purpose}
              </span>
              <span className="rounded-full bg-surface px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary">
                {property.status}
              </span>
              <span className="text-sm text-text-muted">Cód. {property.referenceCode}</span>
            </StaggerItem>

            <StaggerItem as="h1" className="font-serif text-3xl font-bold text-primary md:text-5xl">
              {property.seoTitle}
            </StaggerItem>
            <StaggerItem as="p" className="mt-4 text-text-muted">{property.addressDisplay}</StaggerItem>
            <StaggerItem as="p" className="mt-6 text-3xl font-bold text-gold">
              {formatPrice(property.priceCents)}
            </StaggerItem>

            <StaggerItem as="dl" className="my-8 grid grid-cols-2 gap-5 border-y border-slate-200 py-6 sm:grid-cols-4">
              {[
                ["Área", formatPropertyMetric(property.area, " m²")],
                ["Quartos", formatPropertyMetric(property.bedrooms)],
                ["Banheiros", formatPropertyMetric(property.bathrooms)],
                ["Vagas", formatPropertyMetric(property.parkingSpots)],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm uppercase tracking-wider text-text-muted">{label}</dt>
                  <dd className="mt-1 text-lg font-bold text-primary">{value}</dd>
                </div>
              ))}
            </StaggerItem>

            <StaggerItem as="section" aria-labelledby="sobre-imovel">
              <h2 id="sobre-imovel" className="font-serif text-2xl font-bold text-primary">
                Sobre o imóvel
              </h2>
              <p className="mt-4 leading-8 text-text-main">{property.description}</p>
            </StaggerItem>

            <StaggerItem as="section" className="mt-8" aria-labelledby="caracteristicas-imovel">
              <h2 id="caracteristicas-imovel" className="font-serif text-2xl font-bold text-primary">
                Características
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span className="font-bold text-gold" aria-hidden="true">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </StaggerItem>

            <StaggerItem as="aside" className="mt-9 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
              <strong>Aviso:</strong> a revalidação reduz a possibilidade de
              defasagem; preço, disponibilidade, encargos e demais condições devem
              ser confirmados no contato direto.
            </StaggerItem>
          </StaggerContainer>

          <Reveal as="aside" delay={400}>
            <div className="sticky top-28 rounded-2xl border border-slate-200 bg-surface p-6">
              <h2 className="font-serif text-2xl font-bold text-primary">
                Quer confirmar os detalhes?
              </h2>
              <p className="mt-3 text-sm leading-6 text-text-muted">
                Fale com Sidney e mencione o código {property.referenceCode}.
              </p>
              <ContactCta
                message={`Olá, Sidney. Vi o código ${property.referenceCode} no site e gostaria de confirmar os detalhes.`}
                placement="property_detail"
                className="mt-6 block rounded-lg bg-primary px-5 py-4 text-center font-bold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Falar sobre este imóvel
              </ContactCta>
            </div>
          </Reveal>
        </div>
      </AnimatedSection>
    </article>
  );
}
