import Link from "next/link";
import type { Property } from "@/data/properties";
import { formatPrice, formatPropertyMetric } from "@/lib/format";
import { PropertyMedia } from "./PropertyMedia";

export function PropertyCard({
  property,
  headingLevel = 2,
}: {
  property: Property;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 3 ? "h3" : "h2";

  return (
    <Link
      href={`/imoveis/${property.slug}`}
      className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <div className="relative h-56 overflow-hidden">
        <PropertyMedia
          property={property}
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
          {property.purpose}
        </div>
        {property.isDemo && (
          <div className="absolute bottom-0 left-0 right-0 bg-amber-300 px-3 py-2 text-center text-xs font-bold text-amber-950">
            Imóvel demonstrativo — não disponível
          </div>
        )}
      </div>
      <div className="p-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-text-muted">
          {property.type} · {property.city}
        </p>
        <Heading className="mb-3 min-h-14 font-serif text-xl font-bold text-primary">
          {property.seoTitle}
        </Heading>
        <p className="mb-5 text-2xl font-bold text-primary">
          {formatPrice(property.priceCents)}
        </p>
        <dl className="grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 text-sm">
          <div>
            <dt className="text-text-muted">Área</dt>
            <dd className="font-semibold text-primary">
              {formatPropertyMetric(property.area, " m²")}
            </dd>
          </div>
          <div>
            <dt className="text-text-muted">Quartos</dt>
            <dd className="font-semibold text-primary">
              {formatPropertyMetric(property.bedrooms)}
            </dd>
          </div>
          <div>
            <dt className="text-text-muted">Vagas</dt>
            <dd className="font-semibold text-primary">
              {formatPropertyMetric(property.parkingSpots)}
            </dd>
          </div>
        </dl>
      </div>
    </Link>
  );
}
