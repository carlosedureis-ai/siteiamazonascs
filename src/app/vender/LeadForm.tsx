"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { trackEvent } from "@/lib/analytics";
import {
  submitLead,
  type LeadFormState,
} from "./actions";

const initialLeadFormState: LeadFormState = {
  status: "idle",
  message: "",
};

function FieldError({
  state,
  field,
  id,
}: {
  state: LeadFormState;
  field: string;
  id: string;
}) {
  const message = state.fieldErrors?.[field]?.[0];
  return message ? (
    <p id={id} className="mt-1 text-sm text-red-700">
      {message}
    </p>
  ) : null;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-lg bg-primary py-4 font-bold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-65"
    >
      {pending ? "Enviando com segurança…" : "Enviar solicitação"}
    </button>
  );
}

export function LeadForm() {
  const [state, formAction] = useActionState(submitLead, initialLeadFormState);
  const started = useRef(false);

  useEffect(() => {
    if (state.status === "success") {
      trackEvent("lead_form_submit", { form: "property_capture" });
    }
  }, [state.status]);

  function registerStart() {
    if (started.current) return;
    started.current = true;
    trackEvent("lead_form_start", { form: "property_capture" });
  }

  if (state.status === "success") {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950" role="status">
        <h2 className="text-xl font-bold">Solicitação enviada</h2>
        <p className="mt-2 leading-7">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-6" onFocus={registerStart} noValidate>
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-semibold">
          Seu nome
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          minLength={3}
          aria-invalid={Boolean(state.fieldErrors?.name)}
          aria-describedby={state.fieldErrors?.name ? "name-error" : undefined}
          className="w-full rounded-lg border border-slate-300 px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
        <FieldError state={state} field="name" id="name-error" />
      </div>

      <div>
        <label htmlFor="whatsapp" className="mb-2 block text-sm font-semibold">
          WhatsApp com DDD
        </label>
        <input
          id="whatsapp"
          name="whatsapp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          placeholder="(92) 90000-0000"
          aria-invalid={Boolean(state.fieldErrors?.whatsapp)}
          aria-describedby={state.fieldErrors?.whatsapp ? "whatsapp-error" : undefined}
          className="w-full rounded-lg border border-slate-300 px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
        <FieldError state={state} field="whatsapp" id="whatsapp-error" />
      </div>

      <div>
        <label htmlFor="purpose" className="mb-2 block text-sm font-semibold">
          O que deseja fazer?
        </label>
        <select
          id="purpose"
          name="purpose"
          defaultValue="Vender"
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <option value="Vender">Vender o imóvel</option>
          <option value="Alugar">Alugar o imóvel</option>
        </select>
      </div>

      <div>
        <label htmlFor="neighborhood" className="mb-2 block text-sm font-semibold">
          Bairro do imóvel em Manaus
        </label>
        <input
          id="neighborhood"
          name="neighborhood"
          type="text"
          autoComplete="address-level3"
          required
          aria-invalid={Boolean(state.fieldErrors?.neighborhood)}
          aria-describedby={state.fieldErrors?.neighborhood ? "neighborhood-error" : undefined}
          className="w-full rounded-lg border border-slate-300 px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
        <FieldError state={state} field="neighborhood" id="neighborhood-error" />
      </div>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Não preencha este campo</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm leading-6">
          <input
            type="checkbox"
            name="privacyAccepted"
            className="mt-1 size-4 accent-primary"
            aria-invalid={Boolean(state.fieldErrors?.privacyAccepted)}
            aria-describedby={
              state.fieldErrors?.privacyAccepted ? "privacy-error" : "privacy-help"
            }
          />
          <span>
            Concordo com o uso destes dados para responder ao meu contato, conforme a{" "}
            <Link href="/privacidade" className="font-semibold text-primary underline">
              Política de Privacidade
            </Link>.
          </span>
        </label>
        <p id="privacy-help" className="mt-2 text-xs text-text-muted">
          Não envie documentos, fotos ou dados financeiros neste primeiro contato.
        </p>
        <FieldError state={state} field="privacyAccepted" id="privacy-error" />
      </div>

      {state.message && (
        <p
          className={`rounded-lg border p-4 text-sm leading-6 ${
            state.status === "unavailable"
              ? "border-amber-200 bg-amber-50 text-amber-950"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
          role="alert"
        >
          {state.message}
        </p>
      )}

      <SubmitButton />
    </form>
  );
}
