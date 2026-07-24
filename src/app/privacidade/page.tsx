import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Política de privacidade do portal IAMAZONASCS.",
  alternates: { canonical: "/privacidade" },
};

export default function PrivacidadePage() {
  return (
    <article className="container mx-auto max-w-4xl px-4 py-16 md:py-20">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">LGPD</p>
      <h1 className="mt-2 font-serif text-4xl font-bold text-primary">Política de Privacidade</h1>
      <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        <strong>Minuta operacional:</strong> este texto descreve o funcionamento
        técnico atual, mas deve passar por revisão jurídica e receber o canal oficial
        do controlador antes da publicação definitiva.
      </p>

      <div className="mt-10 space-y-9 leading-7 text-text-muted">
        <section>
          <h2 className="font-serif text-2xl font-bold text-primary">Dados tratados</h2>
          <p className="mt-3">
            O formulário de anúncio solicita nome, WhatsApp, finalidade e bairro do
            imóvel. Esses dados são usados para responder à solicitação. O envio só é
            concluído quando um webhook de atendimento estiver configurado.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-bold text-primary">Finalidades</h2>
          <p className="mt-3">
            Responder contatos, compreender a necessidade imobiliária, prevenir abuso
            no formulário e, mediante consentimento, medir interações agregadas no site.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-bold text-primary">Analytics e consentimento</h2>
          <p className="mt-3">
            Scripts não essenciais permanecem bloqueados até o aceite. A escolha é
            armazenada localmente no navegador e pode ser alterada pelo link no rodapé.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-bold text-primary">Compartilhamento e retenção</h2>
          <p className="mt-3">
            A versão atual prepara envio para um webhook configurável. O fornecedor,
            prazo de retenção, encarregado e canal de exercício de direitos devem ser
            preenchidos antes de ativar o recebimento em produção.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-bold text-primary">Seus direitos</h2>
          <p className="mt-3">
            A LGPD prevê direitos como confirmação, acesso, correção e eliminação em
            hipóteses aplicáveis. O canal oficial para solicitações será publicado
            assim que for fornecido.
          </p>
        </section>
      </div>
    </article>
  );
}
