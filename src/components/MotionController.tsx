"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function MotionController() {
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Cursor-tracking spotlight coordinates for interactive cards
    const handlePointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const card = target?.closest<HTMLElement>(
        ".interactive-card, .interactive-card-cyan"
      );
      if (!card) return;

      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };

    document.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    if (prefersReducedMotion) {
      return () => {
        document.removeEventListener("pointermove", handlePointerMove);
      };
    }

    const ctx = gsap.context(() => {
      // Scroll progress indicator
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        });
      }

      // Hero staggered entrance
      gsap.from("[data-hero-reveal]", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from("[data-hero-card]", {
        x: 24,
        opacity: 0,
        duration: 0.75,
        delay: 0.15,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      // Scroll-triggered reveals for sections below the hero
      const sections = gsap.utils.toArray<HTMLElement>(
        "main > section:not(#hero)"
      );
      sections.forEach((section) => {
        const heading = section.firstElementChild;
        if (heading) {
          gsap.from(heading, {
            y: 20,
            opacity: 0,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              once: true,
            },
          });
        }

        // Skip conditional filterable project cards so filter tab switches stay crisp
        if (section.id === "projects") return;

        const cards = section.querySelectorAll(
          ".interactive-card, .interactive-card-cyan"
        );
        if (cards.length > 0) {
          gsap.from(cards, {
            y: 24,
            opacity: 0,
            duration: 0.55,
            stagger: 0.07,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
              once: true,
            },
          });
        }
      });
    });

    // Subtle magnetic hover effect on primary CTAs
    const magneticNodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-magnetic='true']")
    );
    const cleanupMagnetic: Array<() => void> = [];

    magneticNodes.forEach((node) => {
      const onMove = (e: MouseEvent) => {
        const rect = node.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
        gsap.to(node, {
          x,
          y,
          duration: 0.25,
          ease: "power2.out",
        });
      };

      const onLeave = () => {
        gsap.to(node, {
          x: 0,
          y: 0,
          duration: 0.45,
          ease: "elastic.out(1, 0.4)",
          clearProps: "transform",
        });
      };

      node.addEventListener("mousemove", onMove);
      node.addEventListener("mouseleave", onLeave);
      cleanupMagnetic.push(() => {
        node.removeEventListener("mousemove", onMove);
        node.removeEventListener("mouseleave", onLeave);
      });
    });

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      cleanupMagnetic.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-gradient-to-r from-primary via-secondary to-tertiary origin-left scale-x-0"
      ref={progressBarRef}
    />
  );
}
