"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

export function PropertyViewTracker({ referenceCode }: { referenceCode: string }) {
  const tracked = useRef(false);

  useEffect(() => {
    if (tracked.current) return;
    tracked.current = true;
    trackEvent("property_view", { reference_code: referenceCode });
  }, [referenceCode]);

  return null;
}
