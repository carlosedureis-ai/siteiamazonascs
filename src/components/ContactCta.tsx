import { getWhatsAppUrl } from "@/config/site";
import { TrackedLink } from "./TrackedLink";

type ContactCtaProps = {
  message: string;
  children: React.ReactNode;
  className?: string;
  placement: string;
};

export function ContactCta({
  message,
  children,
  className,
  placement,
}: ContactCtaProps) {
  const whatsappUrl = getWhatsAppUrl(message);

  return (
    <TrackedLink
      href={whatsappUrl ?? "/contato"}
      target={whatsappUrl ? "_blank" : undefined}
      rel={whatsappUrl ? "noopener noreferrer" : undefined}
      eventName={whatsappUrl ? "whatsapp_click" : undefined}
      eventDetails={{ placement }}
      className={className}
    >
      {children}
    </TrackedLink>
  );
}
