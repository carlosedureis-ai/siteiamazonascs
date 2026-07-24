"use client";

import { useMemo, useState } from "react";
import type { Property } from "@/data/properties";
import { trackEvent } from "@/lib/analytics";
import { StaggerContainer, StaggerItem, Reveal } from "@/components/animations";
import { PropertyCard } from "./PropertyCard";

export function PropertyCatalog({ properties }: { properties: Property[] }) {
  const [purpose, setPurpose] = useState("Todos");
  const [type, setType] = useState("Todos");

  const types = useMemo(
    () => ["Todos", ...Array.from(new Set(properties.map((property) => property.type)))],
    [properties],
  );

  const filtered = useMemo(
    () =>
      properties.filter(
        (property) =>
          (purpose === "Todos" || property.purpose === purpose) &&
          (type === "Todos" || property.type === type),
      ),
    [properties, purpose, type],
  );

  function registerFilter(filter: string, value: string) {
    trackEvent("property_filter", { filter, value });
  }

  return (
    <>
      <Reveal
        className="mb-10 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2"
        aria-label="Filtros do catálogo"
      >
        <div>
          <label htmlFor="purpose-filter" className="mb-2 block text-sm font-semibold">
            Finalidade
          </label>
          <select
            id="purpose-filter"
            value={purpose}
            onChange={(event) => {
              setPurpose(event.target.value);
              registerFilter("purpose", event.target.value);
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <option>Todos</option>
            <option>Venda</option>
            <option>Locação</option>
          </select>
        </div>
        <div>
          <label htmlFor="type-filter" className="mb-2 block text-sm font-semibold">
            Tipo de imóvel
          </label>
          <select
            id="type-filter"
            value={type}
            onChange={(event) => {
              setType(event.target.value);
              registerFilter("type", event.target.value);
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {types.map((option) => (
              <option key={option}>{option}</option>
            ))}
            </select>
          </div>
      </Reveal>

      <p className="mb-5 text-sm text-text-muted" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "resultado" : "resultados"}
      </p>
      {filtered.length ? (
        <StaggerContainer className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property) => (
            <StaggerItem key={property.slug}>
              <PropertyCard property={property} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <h2 className="font-serif text-2xl font-bold text-primary">
            Nenhum exemplo com esses filtros
          </h2>
          <p className="mt-2 text-text-muted">Ajuste os filtros para ver outros resultados.</p>
        </div>
      )}
    </>
  );
}
