"use client";

import { useEffect, useRef, useState } from "react";

const GOLD_HEX = "#E6C27A";
const TRAIL_WINDOW_MS = 150;
const MIN_SAMPLE_DIST = 1.5;
const LERP_FACTOR = 0.28;

interface TrailPoint {
  x: number;
  y: number;
  t: number;
}

export function GoldCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const headRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(pointer: fine) and (hover: hover)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let hasSnapped = false;
    let isVisible = false;
    const trail: TrailPoint[] = [];
    let rafId = 0;

    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const ctx = canvas.getContext("2d");
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!hasSnapped) {
        current.x = e.clientX;
        current.y = e.clientY;
        hasSnapped = true;
      }
      if (!isVisible) {
        isVisible = true;
        setVisible(true);
      }
    };

    const onPointerOver = (e: PointerEvent) => {
      const el = e.target as HTMLElement | null;
      const interactive = el?.closest("a, button, [data-cursor]");
      setHovering(Boolean(interactive));
    };

    const onPointerLeave = () => {
      isVisible = false;
      setVisible(false);
      trail.length = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    const tick = (now: number) => {
      if (hasSnapped) {
        current.x += (target.x - current.x) * LERP_FACTOR;
        current.y += (target.y - current.y) * LERP_FACTOR;

        if (headRef.current) {
          headRef.current.style.transform = `translate3d(${current.x.toFixed(
            2
          )}px, ${current.y.toFixed(2)}px, 0)`;
        }

        // Sample smoothed trail points >= 1.5px apart
        const last = trail[trail.length - 1];
        if (
          !last ||
          Math.hypot(current.x - last.x, current.y - last.y) >= MIN_SAMPLE_DIST
        ) {
          trail.push({ x: current.x, y: current.y, t: now });
        }
      }

      // Prune points older than 150ms
      while (trail.length > 0 && now - trail[0].t > TRAIL_WINDOW_MS) {
        trail.shift();
      }

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (ctx && canvas) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        if (isVisible && trail.length >= 3) {
          const leftPts: { x: number; y: number }[] = [];
          const rightPts: { x: number; y: number }[] = [];
          const n = trail.length;

          for (let i = 0; i < n; i++) {
            const p = trail[i];
            const prev = trail[Math.max(0, i - 1)];
            const next = trail[Math.min(n - 1, i + 1)];
            const dx = next.x - prev.x;
            const dy = next.y - prev.y;
            const len = Math.hypot(dx, dy) || 1;
            const nx = -dy / len;
            const ny = dx / len;

            const frac = i / (n - 1);
            const halfW = (1.5 + frac * 7.5) * 0.5;
            leftPts.push({ x: p.x + nx * halfW, y: p.y + ny * halfW });
            rightPts.push({ x: p.x - nx * halfW, y: p.y - ny * halfW });
          }

          const headPt = trail[n - 1];
          const tailPt = trail[0];
          const grad = ctx.createLinearGradient(
            tailPt.x,
            tailPt.y,
            headPt.x,
            headPt.y
          );
          grad.addColorStop(0, "rgba(230, 194, 122, 0)");
          grad.addColorStop(1, GOLD_HEX);

          ctx.save();
          ctx.shadowColor = GOLD_HEX;
          ctx.shadowBlur = 10;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(leftPts[0].x, leftPts[0].y);
          for (let i = 1; i < n; i++) {
            ctx.lineTo(leftPts[i].x, leftPts[i].y);
          }
          for (let i = n - 1; i >= 0; i--) {
            ctx.lineTo(rightPts[i].x, rightPts[i].y);
          }
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave
      );
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      data-visible={visible ? "true" : "false"}
      data-hover={hovering ? "true" : "false"}
      className="gold-cursor-root"
    >
      <canvas ref={canvasRef} className="gold-cursor-canvas" />
      <div ref={headRef} className="gold-cursor-head" />
    </div>
  );
}
