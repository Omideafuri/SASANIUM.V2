"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText, ScrollTrigger);
}

export type SplitRevealMode = "lines" | "words" | "fade";

const SPLIT_DEFAULTS = {
  linesDuration: 1.2,
  linesStagger: 0.1,
  wordsDuration: 1.2,
  wordsStagger: 0.06,
  fadeDuration: 0.8,
  exitDuration: 0.4,
  ease: "power3.out",
} as const;

interface SplitRevealProps {
  children: ReactNode;
  ariaText: string;
  active?: boolean;
  scrollTrigger?: boolean;
  immediate?: boolean;
  mode?: SplitRevealMode;
  delay?: number;
  duration?: number;
  stagger?: number;
  ease?: string;
  className?: string;
  as?: "div" | "p" | "h1" | "h2" | "h3" | "span" | "li" | "ul";
}

export function SplitReveal({
  children,
  ariaText,
  active = false,
  scrollTrigger = false,
  immediate = false,
  mode = "lines",
  delay = 0,
  duration,
  stagger,
  ease = SPLIT_DEFAULTS.ease,
  className = "",
  as: Tag = "div",
}: SplitRevealProps) {
  const elRef = useRef<HTMLElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const splitRef = useRef<SplitText | null>(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    let disposed = false;
    let resizeTimer: number | null = null;
    let lastWidth = el.offsetWidth;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const buildTimeline = () => {
      if (disposed || !elRef.current) return;

      stRef.current?.kill();
      stRef.current = null;
      tlRef.current?.kill();
      splitRef.current?.revert();
      splitRef.current = null;

      const elNode = elRef.current;
      const resolvedDuration =
        duration ??
        (mode === "fade"
          ? SPLIT_DEFAULTS.fadeDuration
          : mode === "words"
          ? SPLIT_DEFAULTS.wordsDuration
          : SPLIT_DEFAULTS.linesDuration);

      const resolvedStagger =
        stagger ??
        (mode === "words"
          ? SPLIT_DEFAULTS.wordsStagger
          : SPLIT_DEFAULTS.linesStagger);

      const tl = gsap.timeline({ paused: true });

      if (reducedMotion || mode === "fade") {
        gsap.set(elNode, {
          opacity: 0,
          y: reducedMotion ? 0 : 16,
        });
        tl.to(elNode, {
          opacity: 1,
          y: 0,
          duration: reducedMotion ? 0.3 : resolvedDuration,
          ease,
          delay,
        });
      } else {
        const splitType = mode === "words" ? "words" : "lines";
        const split = SplitText.create(elNode, {
          type: splitType,
          mask: splitType,
          linesClass: "split-line",
          wordsClass: "split-word",
          aria: "none",
        });
        splitRef.current = split;

        const targets = mode === "words" ? split.words : split.lines;
        if (targets.length > 0) {
          targets.forEach((node) => node.setAttribute("aria-hidden", "true"));
          gsap.set(elNode, { opacity: 1, y: 0 });
          gsap.set(targets, { yPercent: 110, opacity: 1 });
          tl.to(targets, {
            yPercent: 0,
            duration: resolvedDuration,
            stagger: resolvedStagger,
            ease,
            delay,
          });
        } else {
          gsap.set(elNode, { opacity: 0 });
          tl.to(elNode, {
            opacity: 1,
            duration: resolvedDuration,
            ease,
            delay,
          });
        }
      }

      tlRef.current = tl;

      if (scrollTrigger) {
        stRef.current = ScrollTrigger.create({
          trigger: elNode,
          start: "top 95%",
          end: "bottom 5%",
          onEnter: () => tl.timeScale(1).play(),
          onEnterBack: () => tl.timeScale(1).play(),
          onLeave: () => tl.timeScale(1.8).reverse(),
          onLeaveBack: () => tl.timeScale(1.8).reverse(),
        });
        if (stRef.current.isActive) {
          tl.progress(1);
        }
      } else {
        tl.progress(activeRef.current ? 1 : 0);
      }
    };

    const init = async () => {
      try {
        await document.fonts.ready;
      } catch {
        // Proceed if fonts API is unavailable
      }
      if (!disposed) {
        buildTimeline();
      }
    };

    void init();

    const ro = new ResizeObserver(() => {
      if (!elRef.current || disposed) return;
      const nextWidth = elRef.current.offsetWidth;
      if (Math.abs(nextWidth - lastWidth) > 2) {
        lastWidth = nextWidth;
        if (resizeTimer !== null) window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          buildTimeline();
        }, 180);
      }
    });
    ro.observe(el);

    return () => {
      disposed = true;
      ro.disconnect();
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      stRef.current?.kill();
      tlRef.current?.kill();
      splitRef.current?.revert();
      splitRef.current = null;
    };
  }, [ariaText, mode, delay, duration, stagger, ease, scrollTrigger]);

  useEffect(() => {
    if (scrollTrigger) return;
    const tl = tlRef.current;
    if (!tl) return;

    if (immediate) {
      tl.pause(active ? tl.duration() : 0);
      return;
    }

    if (active) {
      tl.timeScale(1).play();
    } else {
      const dur = tl.duration() || 0.4;
      const exitScale = Math.max(1, dur / SPLIT_DEFAULTS.exitDuration);
      tl.timeScale(exitScale).reverse();
    }
  }, [active, immediate, scrollTrigger]);

  return (
    <Tag
      ref={elRef as never}
      aria-label={ariaText}
      className={className}
    >
      {children}
    </Tag>
  );
}
