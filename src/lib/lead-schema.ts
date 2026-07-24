import { z } from "zod";

export const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Informe seu nome com pelo menos 3 caracteres.")
    .max(100, "O nome informado é muito longo."),
  whatsapp: z
    .string()
    .trim()
    .transform((value) => value.replace(/\D/g, ""))
    .refine((value) => value.length >= 10 && value.length <= 13, {
      message: "Informe um WhatsApp válido com DDD.",
    }),
  purpose: z.enum(["Vender", "Alugar"], {
    message: "Selecione a finalidade.",
  }),
  neighborhood: z
    .string()
    .trim()
    .min(2, "Informe o bairro do imóvel.")
    .max(100, "O bairro informado é muito longo."),
  privacyAccepted: z.string().refine((value) => value === "on", {
    message: "É necessário concordar com o uso dos dados para responder ao contato.",
  }),
  website: z.string().max(0).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;
