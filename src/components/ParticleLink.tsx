"use client";

import { useEffect, useRef } from "react";

interface ParticleLinkProps {
  href: string;
  label: string;
  external?: boolean;
  className?: string;
}

/**
 * Interactive text link with a local particle-disintegration hover canvas
 * inspired by ingrassiadaniel.it's particle-disintegrate links.
 */
export function ParticleLink({
  href,
  label,
  external = false,
  className = "",
}: ParticleLinkProps) {
  const wrapRef = useRef<HTMLAnchorElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hoveringRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sparks: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      size: number;
    }[] = [];

    let rafId = 0;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width + 24));
      canvas.height = Math.max(1, Math.floor(rect.height + 24));
    };
    resize();
    window.addEventListener("resize", resize);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (hoveringRef.current && sparks.length < 48) {
        for (let k = 0; k < 3; k++) {
          sparks.push({
            x: 12 + Math.random() * Math.max(10, canvas.width - 24),
            y: 12 + Math.random() * Math.max(10, canvas.height - 24),
            vx: (Math.random() - 0.5) * 1.4,
            vy: -0.4 - Math.random() * 1.1,
            life: 1,
            size: 1 + Math.random() * 1.5,
          });
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.032;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(240, 242, 240, ${s.life.toFixed(2)})`;
        ctx.fillRect(s.x, s.y, s.size, s.size);
      }

      if (hoveringRef.current || sparks.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onEnter = () => {
      hoveringRef.current = true;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onLeave = () => {
      hoveringRef.current = false;
    };

    wrap.addEventListener("mouseenter", onEnter);
    wrap.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("resize", resize);
      wrap.removeEventListener("mouseenter", onEnter);
      wrap.removeEventListener("mouseleave", onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <a
      ref={wrapRef}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`relative inline-flex items-center gap-2 transition-colors ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)]"
      />
      <span className="relative z-10">{label}</span>
    </a>
  );
}
