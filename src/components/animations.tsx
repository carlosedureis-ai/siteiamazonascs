"use client";

import { useEffect, useRef, useState, ReactNode, HTMLAttributes } from "react";
import type { ElementType } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const PRELOADER_DONE_EVENT = "iamazonascs_preloader_done";
let siteMotionReady = false;

function useSiteMotionReady() {
  const [ready, setReady] = useState(siteMotionReady);

  useEffect(() => {
    if (siteMotionReady) return;

    const handleReady = () => {
      siteMotionReady = true;
      setReady(true);
    };

    window.addEventListener(PRELOADER_DONE_EVENT, handleReady);

    // Em navegações internas, o preloader já foi desmontado e o evento pode
    // ter acontecido antes de esta página montar.
    const readinessCheck = window.setTimeout(() => {
      const preloader = document.querySelector(
        '[aria-label="Carregando IAMAZONASCS"]',
      );

      if (!preloader) handleReady();
    }, 120);

    // Mantém o conteúdo acessível mesmo se o preloader falhar antes de emitir
    // o evento de conclusão.
    const fallback = window.setTimeout(handleReady, 5200);

    return () => {
      window.clearTimeout(readinessCheck);
      window.clearTimeout(fallback);
      window.removeEventListener(PRELOADER_DONE_EVENT, handleReady);
    };
  }, []);

  return ready;
}

export function useIntersectionObserver(options = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }) {
  const ref = useRef<HTMLElement>(null);
  const motionReady = useSiteMotionReady();

  useEffect(() => {
    if (!motionReady) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }, options);

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [motionReady, options?.threshold, options?.rootMargin]);

  return ref;
}

interface AnimationProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
}

export function AnimatedSection({ children, className = "", delay = 0, as: Component = "section", ...props }: AnimationProps) {
  const ref = useIntersectionObserver();
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Component ref={ref as React.Ref<any>} className={`animate-on-scroll fade-up ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined} {...props}>
      {children}
    </Component>
  );
}

export function Reveal({ children, className = "", delay = 0, as: Component = "div", ...props }: AnimationProps) {
  const ref = useIntersectionObserver();
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Component ref={ref as React.Ref<any>} className={`animate-on-scroll fade-in ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined} {...props}>
      {children}
    </Component>
  );
}

export function StaggerContainer({ children, className = "", as: Component = "div", ...props }: AnimationProps) {
  const ref = useIntersectionObserver();
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Component ref={ref as React.Ref<any>} className={`stagger-container animate-on-scroll ${className}`} {...props}>
      {children}
    </Component>
  );
}

export function StaggerItem({ children, className = "", delay = 0, as: Component = "div", ...props }: AnimationProps & { index?: number }) {
  // If delay is provided, use it, otherwise rely on CSS nth-child if applicable
  return (
    <Component className={`stagger-item ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined} {...props}>
      {children}
    </Component>
  );
}

// ==========================================
// NOVOS COMPONENTES CINEMATOGRÁFICOS (GSAP)
// ==========================================

export function SplitTextReveal({ children, className = "", as: Component = "div" }: AnimationProps) {
  const containerRef = useRef<HTMLElement>(null);
  const motionReady = useSiteMotionReady();

  useGSAP(() => {
    if (!motionReady || !containerRef.current) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    gsap.fromTo(
      containerRef.current.querySelectorAll(".split-word"),
      reducedMotion
        ? { y: "0%", opacity: 0 }
        : { y: "100%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration: reducedMotion ? 0.25 : 0.8,
        stagger: reducedMotion ? 0.015 : 0.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
        }
      }
    );
  }, {
    scope: containerRef,
    dependencies: [motionReady],
    revertOnUpdate: true,
  });

  // Fallback rudimentar para SplitText gratuito: dividimos o conteúdo por palavras 
  // (Atenção: só suporta string direta como children)
  const content = typeof children === "string" 
    ? children.split(" ").map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
          <span className="split-word inline-block opacity-0 translate-y-full">{word}</span>
          <span>&nbsp;</span>
        </span>
      ))
    : children;

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Component ref={containerRef as React.Ref<any>} className={className}>
      {content}
    </Component>
  );
}

export function ParallaxImage({ 
  src, 
  alt, 
  className = "", 
  imageClassName = "", 
  speed = 0.5 
}: { 
  src: string, 
  alt: string, 
  className?: string, 
  imageClassName?: string, 
  speed?: number 
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const motionReady = useSiteMotionReady();

  useGSAP(() => {
    if (
      !motionReady ||
      !containerRef.current ||
      !imageRef.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.to(imageRef.current, {
      y: () => (window.innerHeight * speed),
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      }
    });
  }, {
    scope: containerRef,
    dependencies: [motionReady, speed],
    revertOnUpdate: true,
  });

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        className={`absolute top-[-20%] left-0 h-[140%] w-full object-cover ${imageClassName}`}
      />
    </div>
  );
}

export function ScrollPinnedSection({ children, className = "" }: AnimationProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const motionReady = useSiteMotionReady();

  useGSAP(() => {
    if (
      !motionReady ||
      !sectionRef.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "+=100%", // Fixa durante 100% da altura da tela
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
    });
  }, {
    scope: sectionRef,
    dependencies: [motionReady],
    revertOnUpdate: true,
  });

  return (
    <div ref={sectionRef} className={className}>
      {children}
    </div>
  );
}
