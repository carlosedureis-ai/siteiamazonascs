"use server";

import { leadSchema } from "@/lib/lead-schema";
import { checkRateLimit } from "@/lib/rate-limit";

export type LeadFormState = {
  status: "idle" | "error" | "success" | "unavailable";
  message: string;
  fieldErrors?: Record<string, string[]>;
};

export async function submitLead(
  _previousState: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  const rawData = {
    name: String(formData.get("name") ?? ""),
    whatsapp: String(formData.get("whatsapp") ?? ""),
    purpose: String(formData.get("purpose") ?? ""),
    neighborhood: String(formData.get("neighborhood") ?? ""),
    privacyAccepted: String(formData.get("privacyAccepted") ?? ""),
    website: String(formData.get("website") ?? ""),
  };

  // Honeypot: responde sem processar para não ensinar o bot a contornar o campo.
  if (rawData.website) {
    return {
      status: "success",
      message: "Solicitação recebida.",
    };
  }

  const result = leadSchema.safeParse(rawData);
  if (!result.success) {
    return {
      status: "error",
      message: "Revise os campos destacados.",
      fieldErrors: result.error.flatten().fieldErrors,
    };
  }

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (!webhookUrl) {
    return {
      status: "unavailable",
      message:
        "O recebimento do formulário ainda não foi configurado. Use o Instagram ou o WhatsApp quando disponível.",
    };
  }

  const rateLimit = checkRateLimit(`lead:${result.data.whatsapp}`);
  if (!rateLimit.allowed) {
    return {
      status: "error",
      message: `Muitas tentativas. Aguarde cerca de ${Math.ceil(rateLimit.retryAfterSeconds / 60)} minuto(s) e tente novamente.`,
    };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.LEAD_WEBHOOK_TOKEN
          ? { Authorization: `Bearer ${process.env.LEAD_WEBHOOK_TOKEN}` }
          : {}),
      },
      body: JSON.stringify({
        ...result.data,
        privacyAccepted: true,
        source: "iamazonascs-site",
        submittedAt: new Date().toISOString(),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      return {
        status: "unavailable",
        message:
          "O canal de recebimento está temporariamente indisponível. Tente novamente mais tarde ou fale diretamente com Sidney.",
      };
    }
  } catch {
    return {
      status: "unavailable",
      message:
        "Não foi possível enviar agora. Tente novamente mais tarde ou fale diretamente com Sidney.",
    };
  }

  return {
    status: "success",
    message: "Solicitação enviada. Sidney poderá entrar em contato pelo WhatsApp informado.",
  };
}
