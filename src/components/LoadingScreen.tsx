"use client";

import { useEffect, useRef, useState } from "react";

interface LoadingScreenProps {
  preloaderRingMixRef: React.MutableRefObject<number>;
  onComplete: () => void;
}

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function LoadingScreen({
  preloaderRingMixRef,
  onComplete,
}: LoadingScreenProps) {
  const [count, setCount] = useState(0);
  const [entered, setEntered] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      preloaderRingMixRef.current = 0;
      setDismissed(true);
      onCompleteRef.current();
      return;
    }

    preloaderRingMixRef.current = 1;

    // Fade/unblur 0% in immediately
    const enterTimer = window.setTimeout(() => setEntered(true), 80);

    let rafId = 0;
    const start = performance.now();
    const countDelay = 200;
    const countDuration = 1900; // 0% -> 100% cubic ease-in
    const morphDelay = 2150;
    const morphDuration = 1000; // Ring -> Lion & Sun morph

    let completed = false;

    const tick = (now: number) => {
      const elapsed = now - start;

      // 1. Cubic-eased 0% -> 100% counter
      if (elapsed >= countDelay && elapsed <= countDelay + countDuration) {
        const a = Math.min(1, (elapsed - countDelay) / countDuration);
        setCount(Math.round(a * a * a * 100));
      } else if (elapsed > countDelay + countDuration) {
        setCount(100);
      }

      // 2. Blur out counter at 2100ms
      if (elapsed >= 2100) {
        setEntered(false);
      }

      // 3. Morph particle ring (1 -> 0) into Lion & Sun emblem
      if (elapsed >= morphDelay) {
        const m = Math.min(1, (elapsed - morphDelay) / morphDuration);
        preloaderRingMixRef.current = 1 - easeInOutCubic(m);
      }

      if (elapsed < morphDelay + morphDuration) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        preloaderRingMixRef.current = 0;
        if (!completed) {
          completed = true;
          setDismissed(true);
          onCompleteRef.current();
        }
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.clearTimeout(enterTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, [preloaderRingMixRef]);

  if (dismissed) return null;

  return (
    <div
      aria-label="Loading SASANIUM"
      className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center"
    >
      <span
        className="font-sans text-[15px] font-normal tracking-[0.026em] text-[#E6C27A] tabular-nums transition-[opacity,filter] duration-500 ease-out"
        style={{
          opacity: entered ? 1 : 0,
          filter: entered ? "blur(0px)" : "blur(10px)",
        }}
      >
        {count}%
      </span>
    </div>
  );
}
