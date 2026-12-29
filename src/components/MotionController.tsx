"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useScene } from "@/components/SceneContext";
import type { SceneChapterId } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const CHAPTER_IDS: SceneChapterId[] = [
  "hero",
  "approach",
  "experience",
  "projects",
  "system-design",
  "tech-stack",
  "credentials",
  "contact",
];

export function MotionController() {
  const progressBarRef = useRef<HTMLDivElement>(null);
  const { setActiveChapter, viewMode } = useScene();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Cursor spotlight coordinates on interactive surfaces
    const handlePointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const surface = target?.closest<HTMLElement>(
        ".interactive-surface, .interactive-surface-cyan"
      );
      if (!surface) return;

      const rect = surface.getBoundingClientRect();
      surface.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      surface.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    document.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    // Intersection observer updates active 3D WebGL chapter even under reduced motion
    const sectionNodes = CHAPTER_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best?.target.id) {
          setActiveChapter(best.target.id as SceneChapterId);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.05, 0.2, 0.45, 0.7],
      }
    );
    sectionNodes.forEach((n) => observer.observe(n));

    if (prefersReducedMotion || viewMode !== "scroll") {
      return () => {
        observer.disconnect();
        document.removeEventListener("pointermove", handlePointerMove);
      };
    }

    // Smooth scrolling via Lenis synced cleanly with GSAP ScrollTrigger
    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor navigation through Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const dest = document.querySelector<HTMLElement>(href);
      if (!dest) return;
      e.preventDefault();
      lenis.scrollTo(dest, { offset: -72, duration: 1.15 });
    };
    document.addEventListener("click", handleAnchorClick);

    const ctx = gsap.context(() => {
      // Top scroll progress bar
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

      // Hero editorial staggered reveal
      gsap.from("[data-hero-reveal]", {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power4.out",
        clearProps: "transform,opacity",
      });

      // Scroll-scrubbed subtle parallax drift on editorial chapter markers
      gsap.utils.toArray<HTMLElement>("[data-chapter-num]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0.12 },
          {
            y: -22,
            opacity: 0.34,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("section") ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });

      // Chapter reveals
      gsap.utils
        .toArray<HTMLElement>("main > section:not(#hero) [data-reveal]")
        .forEach((node) => {
          gsap.from(node, {
            y: 30,
            opacity: 0,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: node,
              start: "top 88%",
              once: true,
            },
          });
        });
    });

    // Subtle magnetic hover physics on primary actions
    const magneticNodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-magnetic='true']")
    );
    const cleanupMagnetic: Array<() => void> = [];

    magneticNodes.forEach((node) => {
      const onMove = (e: MouseEvent) => {
        const rect = node.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
        gsap.to(node, { x, y, duration: 0.25, ease: "power2.out" });
      };
      const onLeave = () => {
        gsap.to(node, {
          x: 0,
          y: 0,
          duration: 0.5,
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
      observer.disconnect();
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("click", handleAnchorClick);
      cleanupMagnetic.forEach((fn) => fn());
      gsap.ticker.remove(tick);
      lenis.off("scroll", onLenisScroll);
      lenis.destroy();
      ctx.revert();
    };
  }, [setActiveChapter, viewMode]);

  return (
    <div
      aria-hidden="true"
      className={`fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-gradient-to-r from-primary via-secondary to-tertiary origin-left scale-x-0 ${
        viewMode === "orbit" ? "hidden" : ""
      }`}
      ref={progressBarRef}
    />
  );
}
