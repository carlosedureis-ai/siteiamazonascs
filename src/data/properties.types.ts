export interface Property {
  slug: string;
  referenceCode: string;
  city: string;
  state: string;
  addressDisplay: string;
  neighborhood: string;
  features: string[];
  featured: boolean;
  priceCents: number | null;
  publishedAt: string;
  updatedAt: string;
  seoTitle: string;
  seoDescription: string;
  type: string;
  purpose: "Venda" | "Locação";
  area: number;
  bedrooms: number;
  bathrooms: number;
  parkingSpots: number;
  status: "Disponível" | "Vendido" | "Alugado" | "Negociação";
  imageUrl?: string;
  description: string;
  isDemo?: boolean;
}
