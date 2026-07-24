import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, MapPin, MessagesSquare } from "lucide-react";
import { ContactCta } from "@/components/ContactCta";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Sobre Sidney",
  description:
    "Conheça a proposta de atendimento de Sidney Macedo Barbosa, corretor de imóveis em Manaus.",
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  return (
    <div>
      <section className="bg-primary-deep py-20 text-white">
        <div className="container mx-auto px-4">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Sobre</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold md:text-6xl">
            Atendimento imobiliário com conversa direta e informação clara.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
            {siteConfig.professionalName} atua como corretor de imóveis em Manaus,
            com registro {siteConfig.creci}.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl bg-surface p-8">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-gold">
              Informações verificadas
            </p>
            <dl className="mt-6 space-y-5">
              <div className="flex gap-3">
                <BadgeCheck className="size-6 text-primary" aria-hidden="true" />
                <div>
                  <dt className="font-bold text-primary">Registro profissional</dt>
                  <dd className="text-text-muted">{siteConfig.creci}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin className="size-6 text-primary" aria-hidden="true" />
                <div>
                  <dt className="font-bold text-primary">Área de atendimento</dt>
                  <dd className="text-text-muted">Manaus, Amazonas</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <MessagesSquare className="size-6 text-primary" aria-hidden="true" />
                <div>
                  <dt className="font-bold text-primary">Canal público confirmado</dt>
                  <dd>
                    <Link
                      href={siteConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary underline"
                    >
                      @iamazonascs no Instagram
                    </Link>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div>
            <h2 className="font-serif text-3xl font-bold text-primary">
              O que você pode esperar do atendimento
            </h2>
            <div className="mt-7 space-y-6 text-lg leading-8 text-text-muted">
              <p>
                O ponto de partida é entender o objetivo: buscar um imóvel, anunciar
                um patrimônio ou esclarecer as etapas de uma negociação.
              </p>
              <p>
                O site não substitui a confirmação direta. Dados de imóveis, preços,
                disponibilidade e condições são validados no atendimento antes de
                qualquer decisão.
              </p>
              <p>
                Informações como trajetória profissional, especialidades adicionais
                e depoimentos serão publicadas somente depois de serem fornecidas e
                verificadas.
              </p>
            </div>
            <ContactCta
              message="Olá, Sidney. Gostaria de conversar sobre uma necessidade imobiliária em Manaus."
              placement="about"
              className="mt-9 inline-flex rounded-lg bg-primary px-6 py-4 font-bold text-white"
            >
              Iniciar uma conversa
            </ContactCta>
          </div>
        </div>
      </section>
    </div>
  );
}
