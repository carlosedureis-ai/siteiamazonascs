import { MessageCircle } from "lucide-react";
import { ContactCta } from "./ContactCta";

export function WhatsAppButton() {
  return (
    <ContactCta
      message="Olá, Sidney. Acessei o site IAMAZONASCS e gostaria de uma consultoria imobiliária."
      placement="floating_button"
      className="group fixed bottom-5 right-5 z-30 flex items-center justify-center rounded-full bg-primary p-4 text-white shadow-xl transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <MessageCircle className="size-7" aria-hidden="true" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all group-hover:ml-3 group-hover:max-w-xs group-hover:opacity-100 group-focus-visible:ml-3 group-focus-visible:max-w-xs group-focus-visible:opacity-100">
        Falar com Sidney
      </span>
      <span className="sr-only">Abrir opções de contato com Sidney</span>
    </ContactCta>
  );
}
