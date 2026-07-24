export function formatPrice(priceCents: number | null): string {
  if (priceCents === null) return "Valor sob consulta";

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(priceCents / 100);
}

export function formatPropertyMetric(value: number, suffix = ""): string {
  return value > 0 ? `${value}${suffix}` : "A confirmar";
}
