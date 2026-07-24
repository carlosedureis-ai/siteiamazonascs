import Link from "next/link";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
      <SearchX className="size-14 text-gold" aria-hidden="true" />
      <p className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-gold">Erro 404</p>
      <h1 className="mt-2 font-serif text-4xl font-bold text-primary">
        Esta página não foi encontrada
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-text-muted">
        O endereço pode ter mudado, ou o imóvel não está disponível neste catálogo.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/" className="rounded-lg bg-primary px-6 py-3 font-bold text-white">
          Voltar ao início
        </Link>
        <Link href="/imoveis" className="rounded-lg border border-primary px-6 py-3 font-bold text-primary">
          Ver catálogo
        </Link>
      </div>
    </div>
  );
}
