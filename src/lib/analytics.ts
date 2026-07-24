"use client";

export const consentStorageKey = "iamazonascs-analytics-consent";

export type AnalyticsEvent =
  | "whatsapp_click"
  | "property_view"
  | "property_filter"
  | "lead_form_start"
  | "lead_form_submit";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function hasAnalyticsConsent(): boolean {
  return (
    typeof window !== "undefined" &&
    window.localStorage.getItem(consentStorageKey) === "accepted"
  );
}

export function trackEvent(
  event: AnalyticsEvent,
  details: Record<string, unknown> = {},
): void {
  if (!hasAnalyticsConsent()) return;

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...details });
}
