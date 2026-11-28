"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface BlurTextRevealProps {
  text: string;
  active?: boolean;
  stagger?: number;
  duration?: number;
  className?: string;
  as?: "h1" | "h2" | "p" | "span" | "div";
}

/**
 * Letter-by-letter blur-to-sharp reveal matching ingrassiadaniel.it's .blur-anim choreography.
 */
export function BlurTextReveal({
  text,
  active = true,
  stagger = 0.015,
  duration = 0.65,
  className = "",
  as: Tag = "p",
}: BlurTextRevealProps) {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const chars = el.querySelectorAll<HTMLElement>("[data-blur-char]");

    if (reducedMotion) {
      gsap.set(chars, {
        opacity: active ? 1 : 0,
        filter: "blur(0px)",
        y: 0,
      });
      return;
    }

    if (active) {
      gsap.to(chars, {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        duration,
        stagger,
        ease: "power3.out",
        overwrite: true,
      });
    } else {
      gsap.to(chars, {
        opacity: 0,
        filter: "blur(8px)",
        y: -6,
        duration: 0.35,
        stagger: stagger * 0.4,
        ease: "power2.in",
        overwrite: true,
      });
    }
  }, [active, stagger, duration, text]);

  const words = text.split(" ");

  return (
    <Tag
      ref={containerRef as never}
      aria-label={text}
      className={className}
    >
      <span aria-hidden="true">
        {words.map((word, wIdx) => (
          <span key={wIdx} className="inline-block whitespace-nowrap">
            {word.split("").map((ch, cIdx) => (
              <span
                key={`${wIdx}-${cIdx}`}
                data-blur-char
                className="inline-block will-change-[transform,opacity,filter]"
                style={{ opacity: 0, filter: "blur(8px)" }}
              >
                {ch}
              </span>
            ))}
            {wIdx < words.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </span>
    </Tag>
  );
}
