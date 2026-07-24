/* eslint-disable @next/next/no-img-element */

import { Building2 } from "lucide-react";
import type { Property } from "@/data/properties";

export function PropertyMedia({
  property,
  className = "",
}: {
  property: Property;
  className?: string;
}) {
  if (property.imageUrl && !property.isDemo) {
    return (
      <img
        src={property.imageUrl}
        alt={`Vista do imóvel ${property.referenceCode}`}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`property-placeholder flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center text-white ${className}`}
      role="img"
      aria-label="Espaço reservado para a fotografia real do imóvel"
    >
      <Building2 className="size-12 text-gold" aria-hidden="true" />
      <span className="text-sm font-semibold uppercase tracking-[0.16em]">
        Imagem demonstrativa
      </span>
      <span className="max-w-xs text-xs text-white/75">
        A fotografia real será inserida quando o cadastro for fornecido.
      </span>
    </div>
  );
}
