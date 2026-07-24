export const siteConfig = {
  name: "IAMAZONASCS",
  professionalName: "Sidney Macedo Barbosa",
  creci: "CRECI-AM 7143-F",
  city: "Manaus",
  state: "AM",
  description:
    "Consultoria imobiliária em Manaus com atendimento direto e informações transparentes.",
  instagramUrl: "https://www.instagram.com/iamazonascs",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
} as const;

export function getWhatsAppUrl(message: string): string | null {
  if (!siteConfig.whatsappNumber) return null;

  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
