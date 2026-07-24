"use client";

import { useEffect, useState, useRef } from "react";
import { BrandParrot } from "./BrandParrot";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function BrandPreloader() {
  const [mounted, setMounted] = useState(false);
  const [done, setDone] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const parrotContainerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const finishPreloader = () => {
    window.dispatchEvent(new Event("iamazonascs_preloader_done"));
    setDone(true);
    document.body.style.overflow = "";
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    
    document.body.style.overflow = "hidden";
  }, []);

  useGSAP(() => {
    if (!mounted || done) return;

    const parrot = parrotContainerRef.current;
    const text = textRef.current;
    const container = containerRef.current;

    if (!parrot || !text || !container) return;

    // Timeline principal do Preloader Cinematográfico
    const tl = gsap.timeline({
      onComplete: finishPreloader
    });

    // 0. Setup Inicial (Fora da tela, inclinado, transparente)
    gsap.set(parrot, {
      x: "-100vw", // Vem da esquerda
      y: "30vh",   // Vem de baixo
      rotation: -15, // Inclinado para cima
      scale: 0.8,
      opacity: 0,
    });

    gsap.set(text, {
      y: 20,
      opacity: 0,
      clipPath: "inset(100% 0% 0% 0%)" // Máscara cortando de baixo
    });

    // 1. Voo de entrada (curva construída com diferenças de easing)
    tl.to(parrot, {
      x: 0,
      ease: "power2.out",
      duration: 1.4,
    }, "+=0.2")
    .to(parrot, {
      y: 0,
      ease: "power3.out",
      duration: 1.4,
    }, "<") // Sincronizado com x
    .to(parrot, {
      rotation: 0,
      scale: 1,
      opacity: 1,
      duration: 1.4,
      ease: "power2.out",
    }, "<")

    // 2. Revelação elegante do texto "IAMAZONASCS"
    .to(text, {
      y: 0,
      opacity: 1,
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 0.8,
      ease: "power3.out",
    }, "-=0.6") // Começa antes do papagaio terminar de frear

    // 3. Pequeno respiro/float para manter o dinamismo
    .to(parrot, {
      y: -8,
      rotation: 2,
      duration: 1.2,
      yoyo: true,
      repeat: 1,
      ease: "sine.inOut"
    }, "-=0.4")

    // 4. Fade-out cinematográfico do texto
    .to(text, {
      y: -15,
      opacity: 0,
      filter: "blur(8px)",
      duration: 0.8,
      ease: "power2.in",
    }, "-=1.0")

    // 5. Calculo e Voo final até o Cabeçalho
    .to(parrot, {
      duration: 0.9,
      ease: "power3.inOut",
      onStart: () => {
        // Busca a âncora final no header no exato milissegundo de partida
        const targetEl = document.querySelector('[data-parrot-target="true"]');
        if (targetEl) {
          const targetRect = targetEl.getBoundingClientRect();
          const scale = 36 / 160; // Proporção exata entre w-40 e size-9
          
          const centerX = window.innerWidth / 2;
          const centerY = window.innerHeight / 2;
          
          const targetCenterX = targetRect.left + targetRect.width / 2;
          const targetCenterY = targetRect.top + targetRect.height / 2;
          
          const deltaX = targetCenterX - centerX;
          const deltaY = targetCenterY - centerY;

          // Animando a posição X/Y simultaneamente
          gsap.to(parrot, {
            x: deltaX,
            y: deltaY,
            scale: scale,
            rotation: 0,
            duration: 0.9,
            ease: "power3.inOut",
          });
          
          // Apaga o fundo revelando o site por trás
          gsap.to(container, {
            backgroundColor: "transparent",
            duration: 0.8,
            ease: "power2.inOut",
          });
        }
      }
    });

  }, { scope: containerRef, dependencies: [mounted, done] });

  if (!mounted || done) return null;

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-surface"
      aria-label="Carregando IAMAZONASCS"
      role="alert"
      aria-busy="true"
    >
      <div className="relative flex flex-col items-center justify-center">
        {/* Container animado do Papagaio Rasterizado */}
        <div ref={parrotContainerRef}>
          <BrandParrot className="h-40 w-40" />
        </div>
        
        {/* Texto da Marca IAMAZONASCS original */}
        <div className="absolute top-full mt-6 text-center">
          <span 
            ref={textRef}
            className="block font-serif text-3xl font-bold tracking-[0.2em] text-primary"
          >
            IAMAZONASCS
          </span>
        </div>
      </div>
    </div>
  );
}
