"use client";

import Image from "next/image";
import { useEffect, useState, useRef } from "react";

interface BrandParrotProps {
  className?: string;
}

export function BrandParrot({ className = "" }: BrandParrotProps) {
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Para garantir fallback em navegadores que bloqueiam autoplay sem interação
    if (videoRef.current) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setVideoFailed(true);
        });
      }
    }
  }, []);

  return (
    <div className={`relative ${className}`} aria-hidden="true">
      {!videoFailed && (
        <video
          ref={videoRef}
          src="/brand/brand-parrot-flight.webm"
          className="absolute inset-0 h-full w-full object-contain"
          autoPlay
          muted
          loop
          playsInline
          onError={() => setVideoFailed(true)}
        />
      )}
      
      {videoFailed && (
        <Image 
          src="/brand/brand-parrot-cutout.png" 
          alt="" 
          fill
          sizes="(max-width: 768px) 160px, 160px"
          className="object-contain"
          priority
        />
      )}
    </div>
  );
}
