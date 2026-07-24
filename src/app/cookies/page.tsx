import type { Metadata } from "next";
import { CookieSettingsButton } from "@/components/CookieConsent";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description: "Entenda como o portal IAMAZONASCS usa armazenamento local e analytics.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <article className="container mx-auto max-w-4xl px-4 py-16 md:py-20">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Privacidade</p>
      <h1 className="mt-2 font-serif text-4xl font-bold text-primary">Política de Cookies</h1>
      <p className="mt-5 text-lg leading-8 text-text-muted">
        Esta página explica os mecanismos previstos no site e será atualizada quando
        as ferramentas definitivas de medição forem configuradas.
      </p>

      <div className="mt-10 space-y-8 leading-7 text-text-muted">
        <section>
          <h2 className="font-serif text-2xl font-bold text-primary">Armazenamento essencial</h2>
          <p className="mt-3">
            Uma preferência local registra se você aceitou ou recusou analytics. Ela
            é necessária para respeitar sua escolha em visitas futuras.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-bold text-primary">Analytics opcional</h2>
          <p className="mt-3">
            Quando aceito e configurado, o Google Tag Manager pode receber eventos
            como clique no WhatsApp, visualização de imóvel, uso de filtros e envio
            de formulário. Sem aceite, o script não é carregado.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-bold text-primary">Alterar sua escolha</h2>
          <p className="mt-3">Você pode reabrir o painel a qualquer momento.</p>
          <div className="mt-4 inline-flex rounded-lg bg-primary px-5 py-3 font-bold text-white">
            <CookieSettingsButton />
          </div>
        </section>
      </div>
    </article>
  );
}
