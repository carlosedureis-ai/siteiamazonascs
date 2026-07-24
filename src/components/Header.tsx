"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { ContactCta } from "./ContactCta";
import { HeaderBrand } from "./HeaderBrand";
import { useState, useEffect } from "react";

const navigation = [
  { href: "/imoveis", label: "Imóveis" },
  { href: "/vender", label: "Anunciar imóvel" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 w-full border-b transition-all duration-300 ${scrolled ? "bg-white shadow-md border-slate-200" : "bg-white/95 border-transparent backdrop-blur-md"}`}>
      <div className="container mx-auto flex min-h-20 items-center justify-between gap-4 px-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          aria-label="IAMAZONASCS — página inicial"
        >
          <HeaderBrand />
          <span>
            <span className="block font-sans text-base font-semibold leading-tight tracking-[0.12em] text-primary">
              IAMAZONASCS
            </span>
            <span className="block text-[10px] uppercase tracking-widest text-text-muted">
              CRECI-AM 7143-F
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium lg:flex" aria-label="Principal">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded px-2 py-1 text-text-main transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-primary"
            >
              {item.label}
            </Link>
          ))}
          <ContactCta
            message="Olá, Sidney. Acessei o site IAMAZONASCS e gostaria de conversar sobre imóveis em Manaus."
            placement="header"
            className="rounded-lg bg-primary px-5 py-3 font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Falar com Sidney
          </ContactCta>
        </nav>

        <details className="relative lg:hidden">
          <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-lg border border-slate-300 text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            <Menu aria-hidden="true" />
            <span className="sr-only">Abrir menu</span>
          </summary>
          <nav
            className="absolute right-0 top-14 w-64 rounded-xl border border-slate-200 bg-white p-3 shadow-xl"
            aria-label="Principal em dispositivos móveis"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-4 py-3 font-medium text-primary hover:bg-surface focus-visible:outline-2 focus-visible:outline-primary"
              >
                {item.label}
              </Link>
            ))}
            <ContactCta
              message="Olá, Sidney. Acessei o site IAMAZONASCS e gostaria de conversar sobre imóveis em Manaus."
              placement="mobile_menu"
              className="mt-2 block rounded-lg bg-primary px-4 py-3 text-center font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Falar com Sidney
            </ContactCta>
          </nav>
        </details>
      </div>
    </header>
  );
}
