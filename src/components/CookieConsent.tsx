"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import { consentStorageKey } from "@/lib/analytics";

type Consent = "accepted" | "rejected" | null;

const consentChangeEvent = "iamazonascs-consent-change";

function readConsent(): Consent {
  if (typeof window === "undefined") return null;
  const value = window.localStorage.getItem(consentStorageKey);
  return value === "accepted" || value === "rejected" ? value : null;
}

export function AnalyticsGate() {
  const [consent, setConsent] = useState<Consent>(null);
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  useEffect(() => {
    const update = () => setConsent(readConsent());
    update();
    window.addEventListener(consentChangeEvent, update);
    return () => window.removeEventListener(consentChangeEvent, update);
  }, []);

  useEffect(() => {
    if (consent === "accepted") {
      window.dataLayer = window.dataLayer ?? [];
    }
  }, [consent]);

  if (consent !== "accepted" || !gtmId) return null;

  return (
    <>
      <Script id="gtm-bootstrap" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`}
      </Script>
      <Script
        id="gtm-script"
        src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`}
        strategy="afterInteractive"
      />
    </>
  );
}

export function CookieConsent() {
  const [consent, setConsent] = useState<Consent>(null);
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const update = () => {
      const current = readConsent();
      setConsent(current);
      setVisible(current === null);
    };
    const openSettings = () => {
      setShowDetails(true);
      setVisible(true);
    };
    update();
    window.addEventListener(consentChangeEvent, update);
    window.addEventListener("iamazonascs-open-cookie-settings", openSettings);
    return () => {
      window.removeEventListener(consentChangeEvent, update);
      window.removeEventListener("iamazonascs-open-cookie-settings", openSettings);
    };
  }, []);

  function save(value: Exclude<Consent, null>) {
    window.localStorage.setItem(consentStorageKey, value);
    setConsent(value);
    setVisible(false);
    window.dispatchEvent(new Event(consentChangeEvent));
  }

  if (!visible) return null;

  return (
    <section
      className="fixed bottom-0 left-0 right-0 z-[60] border-t border-slate-300 bg-white p-4 shadow-[0_-12px_30px_rgba(15,23,42,0.18)]"
      aria-label="Preferências de cookies"
      role="dialog"
      aria-modal="false"
    >
      <div className="container mx-auto flex max-w-6xl flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-serif text-xl font-bold text-primary">Sua privacidade importa</h2>
          <p className="mt-2 text-sm leading-6 text-text-muted">
            O site usa armazenamento essencial para lembrar sua escolha. Analytics
            só é carregado após consentimento. Leia a{" "}
            <Link href="/cookies" className="font-semibold text-primary underline">
              Política de Cookies
            </Link>.
          </p>
          {showDetails && (
            <div className="mt-3 rounded-lg bg-surface p-3 text-sm">
              <strong>Analytics opcional:</strong> ajuda a entender cliques e uso
              das páginas. Nenhum script de medição é carregado antes do aceite.
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setShowDetails((current) => !current)}
            className="rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Gerenciar
          </button>
          <button
            type="button"
            onClick={() => save("rejected")}
            className="rounded-lg border border-primary px-4 py-3 text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => save("accepted")}
            className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Aceitar analytics
          </button>
        </div>
      </div>
      <span className="sr-only">Estado atual: {consent ?? "não definido"}</span>
    </section>
  );
}

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("iamazonascs-open-cookie-settings"))}
      className="rounded text-left hover:text-white focus-visible:outline-2 focus-visible:outline-white"
    >
      Preferências de cookies
    </button>
  );
}
