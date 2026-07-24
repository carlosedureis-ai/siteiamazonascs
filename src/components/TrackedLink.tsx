"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { trackEvent, type AnalyticsEvent } from "@/lib/analytics";

type TrackedLinkProps = ComponentProps<typeof Link> & {
  eventName?: AnalyticsEvent;
  eventDetails?: Record<string, unknown>;
};

export function TrackedLink({
  eventName,
  eventDetails,
  onClick,
  ...props
}: TrackedLinkProps) {
  return (
    <Link
      {...props}
      onClick={(event) => {
        if (eventName) trackEvent(eventName, eventDetails);
        onClick?.(event);
      }}
    />
  );
}
