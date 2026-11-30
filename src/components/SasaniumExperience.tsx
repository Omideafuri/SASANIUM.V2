"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  getSasaniumContent,
  getStage5LineOffsetX,
  Locale,
  STAGE5_TOOLS_LIST,
} from "@/content/sasanium";
import { SasaniumHeader } from "./SasaniumHeader";
import { LoadingScreen } from "./LoadingScreen";
import {
  ContinuousParticleScene,
  PARTICLE_COUNT,
} from "./ContinuousParticleScene";
import { SasaniumProjectDeck } from "./SasaniumProjectDeck";
import { BlurTextReveal } from "./BlurTextReveal";
import { ParticleLink } from "./ParticleLink";
import { RichText } from "./RichText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

function bandFade(
  p: number,
  enterStart: number,
  enterEnd: number,
  exitStart: number,
  exitEnd: number
): { opacity: number; y: number } {
  if (p <= enterStart || p >= exitEnd) return { opacity: 0, y: p <= enterStart ? 18 : -14 };
  if (p < enterEnd) {
    const t = easeOutCubic((p - enterStart) / (enterEnd - enterStart));
    return { opacity: t, y: (1 - t) * 18 };
  }
  if (p > exitStart) {
    const t = easeOutCubic((p - exitStart) / (exitEnd - exitStart));
    return { opacity: 1 - t, y: -t * 14 };
  }
  return { opacity: 1, y: 0 };
}

export function SasaniumExperience() {
  const [locale, setLocale] = useState<Locale>("en");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isPreloading, setIsPreloading] = useState(true);

  const trackRef = useRef<HTMLDivElement>(null);
  const worksViewportRef = useRef<HTMLDivElement>(null);
  const worksRowRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const preloaderRingMixRef = useRef(1);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    let lenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;

    if (!mq.matches) {
      lenis = new Lenis({
        lerp: 0.055,
        duration: 1.65,
        wheelMultiplier: 0.48,
        touchMultiplier: 0.65,
        smoothWheel: true,
      });

      lenis.on("scroll", ScrollTrigger.update);

      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      if (mq.matches) {
        scrollProgressRef.current = 0;
        setScrollProgress(0);
        return;
      }

      ScrollTrigger.create({
        trigger: trackRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          setScrollProgress(self.progress);
        },
      });
    }, trackRef);

    return () => {
      mq.removeEventListener("change", onChange);
      ctx.revert();
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
      }
      lenis?.destroy();
    };
  }, []);

  const { hero, stops, sheet, contact, ui, extra } = getSasaniumContent(locale);

  // Stage -1: Scroll-driven old typewriter letter count for "SASANIUM" (0 -> 8 letters across 0.00 -> 0.055)
  const sasaniumWord = "SASANIUM";
  const typedLettersCount = Math.max(
    1,
    Math.min(
      sasaniumWord.length,
      Math.floor((scrollProgress / 0.052) * sasaniumWord.length) + 1
    )
  );
  const sasaniumTyped = sasaniumWord.slice(0, typedLettersCount);

  // Stage visibility flags synced to ContinuousParticleScene
  const isPortrait = scrollProgress < 0.07;
  const isLionSun = scrollProgress >= 0.07 && scrollProgress < 0.16;
  const isIntro = scrollProgress >= 0.16 && scrollProgress < 0.27;
  const isGlobe = scrollProgress >= 0.27 && scrollProgress < 0.44;
  // Orbital text appears once Globe is fully formed (~0.335) and completes a full 360° circle before Stage 3 (0.44)
  const globeTextVisible = scrollProgress >= 0.335 && scrollProgress < 0.44;
  const globeTextAngle = Math.max(
    0,
    Math.min(360, ((scrollProgress - 0.335) / 0.1) * 360)
  );
  // Stage 3 starts only after Globe begins morphing into DNA Helix (0.44+)
  const isHelix = scrollProgress >= 0.44 && scrollProgress < 0.67;
  const isWorks = scrollProgress >= 0.67 && scrollProgress < 0.78;
  // Stage 5 UI appears only after Ribbon Wave finishes morphing into the line (~0.812) and fades before Stage 6 morph (0.92)
  const isStage5Active = scrollProgress >= 0.812 && scrollProgress < 0.92;
  // Stage 6 Contact appears only after the line finishes morphing into the rectangular frame (0.955+)
  const isContact = scrollProgress >= 0.955;

  // Active discipline index (0..5) spread calmly across 0.44..0.67
  const helixSpan = 0.23;
  const helixProgress = clamp01((scrollProgress - 0.44) / helixSpan);
  const slotFloat = helixProgress * stops.length;
  const activeStopIdx = Math.min(stops.length - 1, Math.floor(slotFloat));
  const activeStop = stops[activeStopIdx] ?? stops[0];
  const slotLocalP = slotFloat - activeStopIdx; // 0..1 within current discipline

  // Top-to-bottom scroll-driven reveals for Stage 3 (pure GPU transform + opacity)
  const s3Eyebrow = bandFade(slotLocalP, 0.0, 0.14, 0.82, 0.94);
  const s3Title = bandFade(slotLocalP, 0.05, 0.19, 0.84, 0.96);
  const s3Intro = bandFade(slotLocalP, 0.1, 0.24, 0.86, 0.97);
  const s3Step0 = bandFade(slotLocalP, 0.14, 0.28, 0.87, 0.98);
  const s3Step1 = bandFade(slotLocalP, 0.18, 0.32, 0.88, 0.99);
  const s3Step2 = bandFade(slotLocalP, 0.22, 0.36, 0.89, 1.0);
  const s3Practice = bandFade(slotLocalP, 0.26, 0.4, 0.9, 1.0);
  const s3Steps = [s3Step0, s3Step1, s3Step2];

  // Stage 4 (0.67..0.78): Top-to-bottom header + sequential card reveals + full horizontal scroll
  const s4P = clamp01((scrollProgress - 0.67) / 0.11);
  const s4Kicker = bandFade(s4P, 0.0, 0.12, 0.9, 1.0);
  const s4Title = bandFade(s4P, 0.05, 0.18, 0.91, 1.0);
  const worksProgress = clamp01((s4P - 0.18) / 0.72);
  const worksMaxShiftPx =
    worksRowRef.current && worksViewportRef.current
      ? Math.max(
          0,
          worksRowRef.current.scrollWidth - worksViewportRef.current.clientWidth
        )
      : 1000;
  const worksTranslatePx = -(worksProgress * worksMaxShiftPx);

  // Stage 5 (0.815..0.92): Winding continuous particle line + 13 ordered 45°-rounded badges
  const s5P = clamp01((scrollProgress - 0.815) / 0.105);
  const s5GlobalFade =
    scrollProgress < 0.812
      ? 0
      : scrollProgress < 0.828
      ? easeOutCubic((scrollProgress - 0.812) / 0.016)
      : scrollProgress > 0.905
      ? 1 - easeOutCubic((scrollProgress - 0.905) / 0.015)
      : 1;

  return (
    <div ref={trackRef} className="relative h-[2500svh] w-full bg-[#0B1021]">
      {/* Gold Particle Ring Loading Screen */}
      <LoadingScreen
        preloaderRingMixRef={preloaderRingMixRef}
        onComplete={() => setIsPreloading(false)}
      />

      {/* Persistent 8,000-Particle Gold 3D Canvas */}
      <ContinuousParticleScene
        scrollProgressRef={scrollProgressRef}
        preloaderRingMixRef={preloaderRingMixRef}
        reducedMotion={reducedMotion}
      />

      {/* Minimal Floating Top Controls (SASANIUM on left, EN/TR on right) */}
      <div
        className={`transition-opacity duration-700 ${
          isPreloading ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <SasaniumHeader
          locale={locale}
          onLocaleChange={setLocale}
          scrollProgress={scrollProgress}
        />
      </div>

      {/* Sticky 100svh Choreography Viewport */}
      <div
        className={`sticky top-0 h-[100svh] w-full overflow-hidden transition-opacity duration-700 ${
          isPreloading ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        {/* STAGE -1 (0% - 7%): Portrait Bust + Scroll-driven old typewriter "SASANIUM" on the left */}
        <div
          aria-hidden={!isPortrait}
          className={`pointer-events-none absolute inset-0 z-20 flex items-center pl-4 sm:pl-14 transition-opacity duration-500 ${
            !isPreloading && isPortrait ? "opacity-100" : "opacity-0"
          }`}
        >
          <h1
            aria-label="SASANIUM"
            className="font-mono text-2xl sm:text-5xl md:text-6xl font-normal tracking-[0.06em] text-[#f0f2f0]"
          >
            <span>{sasaniumTyped}</span>
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-[0.9em] w-[2px] translate-y-[0.08em] bg-[#E6C27A] animate-pulse"
            />
          </h1>
        </div>

        {/* STAGE 0 (7% - 16%): Full-Screen Lion & Sun Emblem with its texts in place */}
        <div
          className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-500 ${
            isLionSun ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute bottom-5 left-6 hidden sm:flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#8b8f8c]">
              {locale === "en"
                ? "SCROLL TO EXPLORE"
                : "KEŞFETMEK İÇİN KAYDIRIN"}
            </span>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#E6C27A] tabular-nums">
              N={PARTICLE_COUNT}
            </span>
          </div>
          {isLionSun && <SasaniumProjectDeck locale={locale} />}
        </div>

        {/* STAGE 1 (7% - 20%): Persian Bull-Capital Column on Right + Sasanium Intro on Left */}
        <section
          aria-hidden={!isIntro}
          className={`absolute inset-0 z-20 flex items-end pb-12 lg:items-center lg:pb-0 pl-4 pr-4 sm:pl-14 sm:pr-10 transition-all duration-500 ${
            isIntro
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        >
          <div className="w-full max-w-xl lg:max-w-[42vw]">
            <BlurTextReveal
              as="p"
              text={hero.subtitle}
              active={isIntro}
              stagger={0.01}
              className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.28em] text-[#E6C27A]"
            />

            <BlurTextReveal
              as="h2"
              text={hero.name}
              active={isIntro}
              stagger={0.015}
              className="mt-2 text-3xl font-medium leading-[1.02] tracking-[-0.03em] text-[#f0f2f0] sm:text-6xl md:text-7xl"
            />

            <BlurTextReveal
              as="p"
              text={hero.title}
              active={isIntro}
              stagger={0.01}
              className="mt-2 text-sm font-medium tracking-[0.06em] text-[#f0f2f0]/90 sm:text-base"
            />

            <p
              className={`mt-4 max-w-xl text-sm leading-relaxed text-[#f0f2f0]/85 sm:text-base transition-all duration-700 ${
                isIntro
                  ? "opacity-100 blur-0 translate-y-0"
                  : "opacity-0 blur-sm translate-y-2"
              }`}
            >
              <RichText text={hero.statement} />
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-xs tracking-[0.14em] text-[#8b8f8c]">
              <span>{hero.location}</span>
              <ParticleLink
                href={hero.handleUrl}
                label={hero.handle}
                external
                className="min-h-[44px] py-2.5 lg:min-h-0 lg:py-1.5 border border-[#E6C27A]/50 bg-[#0B1021]/80 px-3.5 text-[#E6C27A] hover:border-[#E6C27A]"
              />
            </div>
          </div>
        </section>

        {/* STAGE 2 (20% - 41%): 3D Gold Globe + Full 360° Orbital Text Ring Midway */}
        <section
          aria-hidden={!isGlobe}
          className={`pointer-events-none absolute inset-0 z-20 transition-all duration-500 ${
            isGlobe && globeTextVisible
              ? "opacity-100 blur-0"
              : "opacity-0 blur-md"
          }`}
        >
          <div
            className="absolute left-1/2 top-1/2 h-[min(86vw,86vh)] w-[min(86vw,86vh)] lg:h-[88vh] lg:w-[88vh] max-h-[820px] max-w-[820px] will-change-transform"
            style={{
              transform: `translate(-50%, -50%) rotate(${globeTextAngle.toFixed(2)}deg)`,
            }}
          >
            <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible">
              <defs>
                <path
                  id="globe-ring-outer"
                  d="M 200, 200 m -182, 0 a 182,182 0 1,1 364,0 a 182,182 0 1,1 -364,0"
                />
              </defs>
              <circle
                cx="200"
                cy="200"
                r="172"
                fill="none"
                stroke="rgba(230,194,122,0.18)"
                strokeWidth="0.6"
              />
              <text
                fill="#f0f2f0"
                fontSize="8.5"
                letterSpacing="3.4"
                className="font-mono uppercase"
              >
                <textPath href="#globe-ring-outer" startOffset="4%">
                  {extra.globeRingTop}
                </textPath>
                <textPath href="#globe-ring-outer" startOffset="54%">
                  {extra.globeRingBottom}
                </textPath>
              </text>
            </svg>
          </div>
        </section>

        {/* STAGE 3 (44% - 67%): Diagonal 3D DNA Double-Helix + 60fps Top-to-Bottom Scroll-Driven Disciplines */}
        <section
          aria-hidden={!isHelix}
          className={`absolute inset-0 z-20 flex items-end justify-end pb-10 sm:pb-20 pr-4 sm:pr-14 pl-4 sm:pl-6 ${
            isHelix ? "pointer-events-auto" : "pointer-events-none opacity-0"
          }`}
        >
          <div className="max-w-lg text-right">
            <p
              className="font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.28em] text-[#E6C27A] will-change-transform"
              style={{
                opacity: s3Eyebrow.opacity,
                transform: `translate3d(0, ${s3Eyebrow.y.toFixed(2)}px, 0)`,
              }}
            >
              {activeStop.number} · {activeStop.landmark.toUpperCase()}
            </p>
            <h2
              className="mt-2 text-2xl font-medium leading-[1.03] tracking-[-0.03em] text-[#f0f2f0] sm:text-5xl will-change-transform"
              style={{
                opacity: s3Title.opacity,
                transform: `translate3d(0, ${s3Title.y.toFixed(2)}px, 0)`,
              }}
            >
              {activeStop.discipline}
            </h2>
            <p
              className="mt-3 text-sm leading-relaxed text-[#f0f2f0]/88 sm:text-base will-change-transform"
              style={{
                opacity: s3Intro.opacity,
                transform: `translate3d(0, ${s3Intro.y.toFixed(2)}px, 0)`,
              }}
            >
              {activeStop.intro}
            </p>
            <ol className="mt-4 space-y-1.5 pt-2">
              {activeStop.steps.map((step, sIdx) => (
                <li
                  key={sIdx}
                  className="flex items-baseline justify-end gap-2.5 text-xs text-[#f0f2f0]/82 sm:text-sm will-change-transform"
                  style={{
                    opacity: s3Steps[sIdx].opacity,
                    transform: `translate3d(0, ${s3Steps[sIdx].y.toFixed(2)}px, 0)`,
                  }}
                >
                  <span>{step}</span>
                  <span className="font-mono text-[10px] text-[#E6C27A] tabular-nums">
                    0{sIdx + 1}
                  </span>
                </li>
              ))}
            </ol>
            <p
              className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8b8f8c] will-change-transform"
              style={{
                opacity: s3Practice.opacity,
                transform: `translate3d(0, ${s3Practice.y.toFixed(2)}px, 0)`,
              }}
            >
              {ui.inPracticeLabel}: {activeStop.inPractice}
            </p>
          </div>
        </section>

        {/* STAGE 4 (67% - 80%): Undulating 3D Ribbon Wave + 60fps Top-to-Bottom Scroll-Driven Selected Works */}
        <section
          aria-hidden={!isWorks}
          className={`absolute inset-0 z-20 flex flex-col justify-center ${
            isWorks ? "pointer-events-auto" : "pointer-events-none opacity-0"
          }`}
        >
          <div className="px-4 sm:px-14 mb-4 sm:mb-6 flex flex-wrap items-end justify-between gap-2 sm:gap-4">
            <div>
              <p
                className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.28em] text-[#8b8f8c] will-change-transform"
                style={{
                  opacity: s4Kicker.opacity,
                  transform: `translate3d(0, ${s4Kicker.y.toFixed(2)}px, 0)`,
                }}
              >
                {extra.stage4Kicker} · {sheet.pill1.toUpperCase()} ·{" "}
                {sheet.pill2.toUpperCase()}
              </p>
              <h2
                className="mt-1 text-2xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-[#f0f2f0] will-change-transform"
                style={{
                  opacity: s4Title.opacity,
                  transform: `translate3d(0, ${s4Title.y.toFixed(2)}px, 0)`,
                }}
              >
                {sheet.headlineLine1} {sheet.headlineLine2}
              </h2>
            </div>
            <span
              className="font-mono text-[11px] sm:text-xs text-[#E6C27A] will-change-transform"
              style={{
                opacity: s4Title.opacity,
                transform: `translate3d(0, ${s4Title.y.toFixed(2)}px, 0)`,
              }}
            >
              {sheet.topBar.centerWordmark}
            </span>
          </div>

          <div ref={worksViewportRef} className="overflow-hidden w-full">
            <div
              ref={worksRowRef}
              className="flex w-max gap-4 sm:gap-6 px-4 sm:px-14 will-change-transform"
              style={{
                transform: `translate3d(${worksTranslatePx.toFixed(1)}px, 0, 0)`,
              }}
            >
              {sheet.cards.map((card, cIdx) => {
                const cardAnim = bandFade(
                  s4P,
                  0.08 + cIdx * 0.04,
                  0.22 + cIdx * 0.04,
                  0.91,
                  1.0
                );
                return (
                  <article
                    key={card.id}
                    className="w-[calc(100vw-2rem)] max-w-[320px] sm:w-[360px] sm:max-w-none shrink-0 border border-white/15 bg-[#0B1021]/88 backdrop-blur-md p-4 sm:p-5 flex flex-col justify-between gap-3 sm:gap-4 will-change-transform"
                    style={{
                      opacity: cardAnim.opacity,
                      transform: `translate3d(0, ${cardAnim.y.toFixed(2)}px, 0)`,
                    }}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-[#E6C27A] tabular-nums">
                        {card.number}
                      </span>
                      <span className="text-[#8b8f8c] uppercase">
                        {card.category}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-medium uppercase tracking-tight text-[#f0f2f0]">
                        {card.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#f0f2f0]/80 line-clamp-3">
                        {card.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] text-[#8b8f8c]">
                      <span className="truncate">{card.role}</span>
                      <span className="text-[#f0f2f0] tabular-nums">
                        {card.year}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* STAGE 5 (81.2% - 92%): Unbroken Winding Particle Line + 13 Ordered 45°-Rounded Tool Badges */}
        <section
          aria-hidden={!isStage5Active}
          className={`absolute inset-0 z-20 overflow-hidden ${
            isStage5Active ? "pointer-events-auto" : "pointer-events-none"
          }`}
          style={{ opacity: s5GlobalFade }}
        >
          <div className="pointer-events-none absolute top-16 sm:top-20 left-4 sm:left-14 z-30 max-w-xs sm:max-w-md">
            <BlurTextReveal
              as="h2"
              text={extra.stage5Headline}
              active={isStage5Active}
              stagger={0.014}
              className="text-xl sm:text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-[#f0f2f0]"
            />
          </div>

          {STAGE5_TOOLS_LIST.map((item, idx) => {
            const u = idx / (STAGE5_TOOLS_LIST.length - 1);
            const topVh = 35 + u * 280 - s5P * 240;
            const offsetX = getStage5LineOffsetX(u);
            // Visibility & animated scale/opacity as badge travels through viewport
            const inView =
              topVh > 6 && topVh < 96
                ? Math.min(
                    1,
                    Math.min((topVh - 6) / 14, (96 - topVh) / 14)
                  )
                : 0;
            const scale = 0.86 + inView * 0.14;

            return (
              <div
                key={item.number}
                className="pointer-events-none absolute will-change-transform"
                style={{
                  top: `${topVh.toFixed(2)}vh`,
                  left: `calc(50% + ${(offsetX * 100).toFixed(2)}% * var(--line-spread, 1))`,
                  opacity: inView,
                  transform: `translate3d(-50%, -50%, 0) scale(${scale.toFixed(3)})`,
                }}
              >
                <div className="relative flex items-center gap-3 px-4 py-2 sm:px-5 sm:py-2.5">
                  {/* 45-degree rotated rounded background around each badge */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-11 w-11 sm:h-12 sm:w-12 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-xl border border-[#E6C27A]/55 bg-[#0B1021]/92 shadow-[0_0_24px_rgba(230,194,122,0.14)]"
                  />
                  <span className="rounded-full border border-[#E6C27A]/40 bg-[#0B1021]/92 px-3.5 py-1.5 font-mono text-[10px] sm:text-xs tracking-[0.12em] uppercase text-[#f0f2f0] whitespace-nowrap backdrop-blur-sm">
                    <span className="mr-2 text-[#E6C27A] tabular-nums">
                      {item.number}
                    </span>
                    {item.label}
                  </span>
                </div>
              </div>
            );
          })}
        </section>

        {/* STAGE 6 (95.5% - 100%): Centered Gold Particle Frame + Contact & Footer */}
        <section
          aria-hidden={!isContact}
          className={`absolute inset-0 z-20 flex flex-col items-center justify-center px-5 sm:px-6 text-center transition-all duration-700 ${
            isContact
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 translate-y-4 pointer-events-none"
          }`}
        >
          <div className="max-w-xl px-2 sm:px-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#8b8f8c]">
              {extra.stage6Kicker}
            </p>
            <BlurTextReveal
              as="h2"
              text={contact.headline}
              active={isContact}
              stagger={0.014}
              className="mt-3 text-2xl sm:text-5xl font-bold uppercase leading-[0.95] tracking-[-0.03em] text-[#f0f2f0]"
            />
            <p className="mt-3 sm:mt-4 text-xs sm:text-base leading-relaxed text-[#f0f2f0]/80">
              {contact.text}
            </p>
            <div className="mt-5 sm:mt-6 flex flex-col items-center justify-center gap-3">
              <ParticleLink
                href={contact.handleUrl}
                label={`${contact.handle} ↗`}
                external
                className="min-h-[44px] border border-[#E6C27A]/50 bg-[#0B1021]/85 px-6 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#f0f2f0] hover:border-[#E6C27A]"
              />
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8b8f8c]">
                {contact.socials.map((soc, idx) => (
                  <span key={soc.label} className="inline-flex items-center gap-3">
                    <a
                      href={soc.href}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-[#E6C27A] transition-colors"
                    >
                      {soc.label}
                    </a>
                    {idx < contact.socials.length - 1 && (
                      <span aria-hidden="true" className="text-white/20">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute bottom-3 sm:bottom-4 left-4 right-4 sm:left-6 sm:right-6 flex flex-col sm:flex-row items-center justify-between gap-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#8b8f8c] text-center sm:text-left">
            <span>{contact.copyright}</span>
            <span>{hero.location}</span>
          </div>
        </section>
      </div>
    </div>
  );
}
