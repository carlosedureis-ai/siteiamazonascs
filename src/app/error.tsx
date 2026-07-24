"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Indisponibilidade temporária</p>
      <h1 className="mt-3 font-serif text-4xl font-bold text-primary">
        Não foi possível carregar esta página
      </h1>
      <p className="mt-5 text-lg text-text-muted">
        Tente novamente. Se o problema continuar, use a página de contato.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 rounded-lg bg-primary px-6 py-3 font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Tentar novamente
      </button>
    </div>
  );
}
