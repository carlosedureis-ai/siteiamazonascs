import type { Metadata } from "next";
import Link from "next/link";
import { AtSign, MessageCircle } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { TrackedLink } from "@/components/TrackedLink";

export const metadata: Metadata = {
  title: "Contato",
  description: "Entre em contato com Sidney Macedo Barbosa, corretor de imóveis em Manaus.",
  alternates: { canonical: "/contato" },
};

export default function ContatoPage() {
  const whatsappUrl = getWhatsAppUrl(
    "Olá, Sidney. Acessei o site IAMAZONASCS e gostaria de conversar.",
  );

  return (
    <div className="container mx-auto max-w-5xl px-4 py-16 md:py-24">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Contato</p>
      <h1 className="mt-2 font-serif text-4xl font-bold text-primary md:text-5xl">
        Fale diretamente com Sidney
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-text-muted">
        Use um dos canais confirmados abaixo. Nenhum telefone ou horário fictício é
        exibido enquanto essas informações não forem fornecidas.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <AtSign className="size-9 text-gold" aria-hidden="true" />
          <h2 className="mt-5 font-serif text-2xl font-bold text-primary">Instagram</h2>
          <p className="mt-3 leading-7 text-text-muted">
            Perfil público informado para a IAMAZONASCS.
          </p>
          <Link
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex rounded-lg bg-primary px-5 py-3 font-bold text-white"
          >
            Abrir @iamazonascs
          </Link>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <MessageCircle className="size-9 text-gold" aria-hidden="true" />
          <h2 className="mt-5 font-serif text-2xl font-bold text-primary">WhatsApp</h2>
          {whatsappUrl ? (
            <>
              <p className="mt-3 leading-7 text-text-muted">
                Inicie uma conversa com uma mensagem contextualizada.
              </p>
              <TrackedLink
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventName="whatsapp_click"
                eventDetails={{ placement: "contact_page" }}
                className="mt-6 inline-flex rounded-lg bg-primary px-5 py-3 font-bold text-white"
              >
                Abrir WhatsApp
              </TrackedLink>
            </>
          ) : (
            <>
              <p className="mt-3 leading-7 text-text-muted">
                O número ainda não foi fornecido. Este botão será ativado assim que
                <code className="mx-1 rounded bg-surface px-1 py-0.5 text-sm">NEXT_PUBLIC_WHATSAPP_NUMBER</code>
                for configurado.
              </p>
              <span className="mt-6 inline-flex cursor-not-allowed rounded-lg bg-slate-200 px-5 py-3 font-bold text-slate-600">
                WhatsApp em configuração
              </span>
            </>
          )}
        </article>
      </div>
    </div>
  );
}
