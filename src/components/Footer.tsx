import Link from "next/link";
import { AtSign, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CookieSettingsButton } from "./CookieConsent";

export function Footer() {
  return (
    <footer className="bg-primary pb-8 pt-16 text-white">
      <div className="container mx-auto mb-12 grid grid-cols-1 gap-10 px-4 md:grid-cols-3">
        <div>
          <h2 className="font-serif text-2xl font-bold">IAMAZONASCS</h2>
          <p className="mt-4 max-w-md leading-7 text-slate-300">
            Consultoria imobiliária em Manaus com atendimento direto, comunicação
            clara e confirmação de dados antes de qualquer decisão.
          </p>
          <Link
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir Instagram da IAMAZONASCS"
            className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/25 px-4 py-2 text-sm font-semibold transition hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <AtSign className="size-5" aria-hidden="true" />
            @iamazonascs
          </Link>
        </div>

        <div>
          <h3 className="text-lg font-bold text-gold">Navegação</h3>
          <ul className="mt-4 space-y-3 text-slate-300">
            <li><Link href="/imoveis" className="rounded hover:text-white focus-visible:outline-2 focus-visible:outline-white">Imóveis</Link></li>
            <li><Link href="/vender" className="rounded hover:text-white focus-visible:outline-2 focus-visible:outline-white">Anuncie seu imóvel</Link></li>
            <li><Link href="/sobre" className="rounded hover:text-white focus-visible:outline-2 focus-visible:outline-white">Sobre Sidney</Link></li>
            <li><Link href="/contato" className="rounded hover:text-white focus-visible:outline-2 focus-visible:outline-white">Contato</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold text-gold">Informações</h3>
          <ul className="mt-4 space-y-3 text-slate-300">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              Manaus, Amazonas
            </li>
            <li>{siteConfig.creci}</li>
            <li><Link href="/privacidade" className="rounded hover:text-white focus-visible:outline-2 focus-visible:outline-white">Política de Privacidade</Link></li>
            <li><Link href="/cookies" className="rounded hover:text-white focus-visible:outline-2 focus-visible:outline-white">Política de Cookies</Link></li>
            <li><CookieSettingsButton /></li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto flex flex-col gap-2 border-t border-white/15 px-4 pt-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} IAMAZONASCS. {siteConfig.creci}.</p>
        <p>Preço e disponibilidade sempre sujeitos a confirmação.</p>
      </div>
    </footer>
  );
}
