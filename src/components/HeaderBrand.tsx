"use client";

import { useEffect, useState } from "react";
import { BrandParrot } from "./BrandParrot";

export function HeaderBrand() {
  const [mounted, setMounted] = useState(false);
  const [showParrot, setShowParrot] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);

    const handlePreloaderDone = () => setShowParrot(true);
    const fallbackTimer = window.setTimeout(handlePreloaderDone, 5000);
    window.addEventListener("iamazonascs_preloader_done", handlePreloaderDone);

    return () => {
      window.clearTimeout(fallbackTimer);
      window.removeEventListener("iamazonascs_preloader_done", handlePreloaderDone);
    };
  }, []);

  return (
    <div
      className="flex size-11 shrink-0 items-center justify-center"
      aria-hidden="true"
      data-parrot-target="true"
    >
      <BrandParrot 
        className={`size-9 ${(!mounted || !showParrot) ? "opacity-0" : "opacity-100"}`} 
      />
    </div>
  );
}
