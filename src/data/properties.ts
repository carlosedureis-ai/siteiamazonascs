import { isDemoMode } from "@/config/server";
import { sampleProperties } from "./properties.sample";
import type { Property } from "./properties.types";

export type { Property } from "./properties.types";

// Produção começa intencionalmente vazia. Substitua por dados reais ou pela
// integração com o CRM quando as informações forem fornecidas.
const productionProperties: Property[] = [];

export async function getProperties(): Promise<Property[]> {
  return isDemoMode ? sampleProperties : productionProperties;
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  const properties = await getProperties();
  return properties.find((property) => property.slug === slug) ?? null;
}
