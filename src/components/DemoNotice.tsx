import { FlaskConical } from "lucide-react";

export function DemoNotice({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`border border-amber-300 bg-amber-50 text-amber-950 ${compact ? "px-4 py-3" : "px-5 py-4"}`}
      role="status"
    >
      <div className="container mx-auto flex items-start gap-3">
        <FlaskConical className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <p className={compact ? "text-sm" : "text-sm leading-6"}>
          <strong>Ambiente demonstrativo.</strong> Imóveis, localizações,
          características e imagens são apenas exemplos de interface e não estão
          disponíveis para comercialização.
        </p>
      </div>
    </div>
  );
}
