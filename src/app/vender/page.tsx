import type { Metadata } from "next";
import { FileCheck2, Megaphone, Scale } from "lucide-react";
import { LeadForm } from "./LeadForm";
import { AnimatedSection, Reveal, StaggerContainer, StaggerItem } from "@/components/animations";

export const metadata: Metadata = {
  title: "Anunciar imóvel",
  description:
    "Envie as informações iniciais para conversar com Sidney sobre venda ou locação de imóvel em Manaus.",
  alternates: { canonical: "/vender" },
};

export default function VenderPage() {
  return (
    <AnimatedSection className="container mx-auto max-w-6xl px-4 py-16 md:py-20">
      <StaggerContainer className="mx-auto max-w-3xl text-center">
        <StaggerItem as="p" className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Captação</StaggerItem>
        <StaggerItem as="h1" className="mt-2 font-serif text-4xl font-bold text-primary md:text-5xl">
          Converse sobre a venda ou locação do seu imóvel
        </StaggerItem>
        <StaggerItem as="p" className="mt-5 text-lg leading-8 text-text-muted">
          Este primeiro contato pede apenas o essencial. Fotos, documentos e detalhes
          adicionais serão solicitados depois, por um canal confirmado.
        </StaggerItem>
      </StaggerContainer>

      <div className="mt-12 grid gap-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl md:p-10 lg:grid-cols-[1fr_0.7fr]">
        <Reveal as="section" delay={300} aria-labelledby="form-heading">
          <h2 id="form-heading" className="mb-7 font-serif text-2xl font-bold text-primary">
            Informações iniciais
          </h2>
          <LeadForm />
        </Reveal>

        <Reveal as="aside" delay={400} className="rounded-2xl bg-surface p-7">
          <h2 className="font-serif text-2xl font-bold text-primary">Próximos passos</h2>
          <StaggerContainer className="mt-7 space-y-7">
            {[
              {
                icon: FileCheck2,
                title: "Entendimento do imóvel",
                text: "Sidney confirma os dados necessários para avaliar o atendimento.",
              },
              {
                icon: Scale,
                title: "Análise responsável",
                text: "Condições e expectativas são discutidas sem promessas antecipadas.",
              },
              {
                icon: Megaphone,
                title: "Estratégia de apresentação",
                text: "Divulgação e materiais são definidos depois que os dados reais estiverem disponíveis.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title} className="flex gap-4">
                <Icon className="mt-0.5 size-6 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <h3 className="font-bold text-primary">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-text-muted">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Reveal>
      </div>
    </AnimatedSection>
  );
}
