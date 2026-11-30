"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getSasaniumContent, type SheetProjectCard } from "@/content/sasanium";
import { useSasaniumLocale } from "./SubpageShell";
import { SplitReveal } from "./SplitReveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const TONE_STYLES: Record<
  SheetProjectCard["tone"],
  { bg: string; text: string; num: string; border: string }
> = {
  ink: {
    bg: "bg-[#111114]",
    text: "text-[#F4F4F2]",
    num: "text-[#F4F4F2]/14",
    border: "border-white/15",
  },
  accent: {
    bg: "bg-[#8C6830]/25",
    text: "text-[#F4F4F2]",
    num: "text-[#E6C27A]/25",
    border: "border-[#E6C27A]/35",
  },
  sand: {
    bg: "bg-[#F4F4F2]",
    text: "text-[#09090B]",
    num: "text-[#09090B]/15",
    border: "border-white/20",
  },
};

export function SasaniumWorksSection() {
  const locale = useSasaniumLocale();
  const { sheet } = getSasaniumContent(locale);

  const sectionRef = useRef<HTMLElement | null>(null);
  const pill1Ref = useRef<HTMLSpanElement | null>(null);
  const pill2Ref = useRef<HTMLSpanElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const tickerTrackRef = useRef<HTMLDivElement | null>(null);
  const tickerHoveredRef = useRef(false);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const onScroll = () => {
      const nextY = window.scrollY;
      scrollVelocity = nextY - lastScrollY;
      lastScrollY = nextY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const ctx = gsap.context(() => {
      const pills = [pill1Ref.current, pill2Ref.current].filter(
        Boolean
      ) as HTMLElement[];

      if (pills.length > 0) {
        const baseRotations = [-6, 5];
        const pillTl = gsap.timeline({
          scrollTrigger: {
            trigger: pill1Ref.current,
            start: "top 88%",
            end: "bottom 10%",
            onEnter: () => pillTl.play(),
            onEnterBack: () => pillTl.play(),
            onLeave: () => pillTl.reverse(),
            onLeaveBack: () => pillTl.reverse(),
          },
        });

        if (reducedMotion) {
          gsap.set(pills, { opacity: 0 });
          pillTl.to(pills, { opacity: 1, duration: 0.3, stagger: 0.1 });
        } else {
          pills.forEach((pill, i) => {
            gsap.set(pill, {
              scale: 0,
              opacity: 0,
              rotation: baseRotations[i] - 18,
            });
          });
          pillTl.to(pills, {
            scale: 1,
            opacity: 1,
            rotation: (i) => baseRotations[i],
            duration: 0.5,
            stagger: 0.12,
            ease: "back.out(1.7)",
            delay: 0.25,
          });

          pills.forEach((pill, i) => {
            gsap.to(pill, {
              rotation: baseRotations[i] + (i === 0 ? 1.5 : -1.5),
              duration: 2.6 + i * 0.4,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: 0.9 + i * 0.2,
            });
          });
        }
      }

      if (gridRef.current) {
        const cards = Array.from(
          gridRef.current.querySelectorAll<HTMLElement>("[data-sheet-card]")
        );

        cards.forEach((cardEl, idx) => {
          const cover = cardEl.querySelector<HTMLElement>("[data-card-cover]");
          const trailing =
            cardEl.querySelector<HTMLElement>("[data-card-trailing]");
          const colDelay =
            window.innerWidth >= 1024
              ? (idx % 3) * 0.08
              : window.innerWidth >= 768
              ? (idx % 2) * 0.08
              : 0;

          if (reducedMotion) {
            gsap.set(cardEl, { opacity: 0 });
            gsap.to(cardEl, {
              opacity: 1,
              duration: 0.35,
              scrollTrigger: {
                trigger: cardEl,
                start: "top 95%",
                end: "bottom 5%",
                toggleActions: "play reverse play reverse",
              },
            });
            return;
          }

          if (cover) {
            gsap.set(cover, { clipPath: "inset(100% 0% 0% 0%)", y: 20 });
          }
          if (trailing) {
            gsap.set(trailing, { scale: 0.6, opacity: 0 });
          }

          const cardTl = gsap.timeline({
            scrollTrigger: {
              trigger: cardEl,
              start: "top 94%",
              end: "bottom 6%",
              onEnter: () => cardTl.play(),
              onEnterBack: () => cardTl.play(),
              onLeave: () => cardTl.reverse(),
              onLeaveBack: () => cardTl.reverse(),
            },
          });

          if (cover) {
            cardTl.to(cover, {
              clipPath: "inset(0% 0% 0% 0%)",
              y: 0,
              duration: 0.95,
              delay: colDelay,
              ease: "power3.out",
            });
          }
          if (trailing) {
            cardTl.to(
              trailing,
              {
                scale: 1,
                opacity: 1,
                duration: 0.45,
                ease: "back.out(1.6)",
              },
              colDelay + 0.3
            );
          }
        });
      }
    }, sectionRef);

    let rafId = 0;
    let offset = 0;
    let direction = -1;
    let lastTime = performance.now();

    const tickTicker = (now: number) => {
      rafId = window.requestAnimationFrame(tickTicker);
      if (reducedMotion || document.hidden || tickerHoveredRef.current) {
        lastTime = now;
        return;
      }

      const track = tickerTrackRef.current;
      if (!track) return;

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (Math.abs(scrollVelocity) > 0.4) {
        direction = scrollVelocity > 0 ? -1 : 1;
      }

      const baseSpeed = window.innerWidth < 768 ? 26 : 38;
      const speed = baseSpeed + Math.min(180, Math.abs(scrollVelocity) * 4);
      scrollVelocity *= 0.9;
      offset += direction * speed * dt;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        if (offset <= -halfWidth) offset += halfWidth;
        if (offset >= 0) offset -= halfWidth;
        track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
      }
    };

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tickTicker);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="works"
      ref={sectionRef}
      aria-label="Selected Projects"
      className="relative z-10 w-full overflow-x-clip border-t border-white/10 bg-[#0B1021] text-[#f0f2f0]"
    >
      {/* Top Bar inside Works */}
      <div className="mx-auto grid max-w-7xl grid-cols-2 items-center gap-3 px-5 pb-6 pt-10 sm:px-12 sm:pb-8 sm:pt-14 md:grid-cols-3 lg:px-16">
        <div className="justify-self-start">
          <span className="inline-flex min-h-[36px] items-center border border-[#E6C27A]/40 bg-[#E6C27A]/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#E6C27A]">
            {sheet.topBar.pill}
          </span>
        </div>

        <span className="hidden justify-self-center font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#71717A] md:inline-block">
          {sheet.topBar.centerWordmark}
        </span>

        <div className="flex items-center gap-3 justify-self-end">
          <span className="hidden font-mono text-xs tracking-[0.06em] text-[#71717A] sm:inline-block">
            {sheet.topBar.location}
          </span>
          <a
            href="#contact"
            className="group inline-flex min-h-[40px] items-center gap-2.5 border border-white/20 bg-white/[0.03] py-1.5 pl-4 pr-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[#F4F4F2] transition-colors hover:border-[#E6C27A]"
          >
            <span>{sheet.topBar.cta}</span>
            <span
              aria-hidden="true"
              className="flex h-7 w-7 items-center justify-center bg-[#E6C27A] text-[#09090B] transition-transform duration-300 group-hover:rotate-45"
            >
              ↗
            </span>
          </a>
        </div>
      </div>

      {/* Staggered Giant Headline + Rotated Pills */}
      <div className="mx-auto max-w-7xl px-5 pt-6 sm:px-12 sm:pt-14 lg:px-16">
        <div className="relative">
          <div className="flex justify-end pr-1 sm:pr-12">
            <div className="relative inline-block">
              <SplitReveal
                as="h2"
                scrollTrigger
                mode="lines"
                duration={1.1}
                stagger={0.15}
                ariaText={`${sheet.headlineLine1} ${sheet.headlineLine2}`}
                className="text-right text-[clamp(2rem,9.2vw,7.2rem)] font-bold uppercase leading-[0.92] tracking-[-0.03em] text-[#F4F4F2]"
              >
                {sheet.headlineLine1}
              </SplitReveal>
              <span
                ref={pill1Ref}
                className="pointer-events-none absolute -bottom-3.5 left-1 z-10 inline-block border border-[#E6C27A]/50 bg-[#09090B] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#E6C27A] sm:-bottom-5 sm:-left-8 sm:px-5 sm:py-1.5 sm:text-sm"
              >
                {sheet.pill1}
              </span>
            </div>
          </div>

          <div className="mt-6 flex justify-start sm:mt-9">
            <div className="relative inline-block">
              <SplitReveal
                as="div"
                scrollTrigger
                mode="lines"
                delay={0.15}
                duration={1.1}
                ariaText={sheet.headlineLine2}
                className="text-[clamp(2rem,9.2vw,7.2rem)] font-bold uppercase leading-[0.92] tracking-[-0.03em] text-[#F4F4F2]"
              >
                {sheet.headlineLine2}
              </SplitReveal>
              <span
                ref={pill2Ref}
                className="pointer-events-none absolute -right-1 -top-3.5 z-10 inline-block border border-white/25 bg-[#F4F4F2] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#09090B] sm:-right-12 sm:-top-3 sm:px-5 sm:py-1.5 sm:text-sm"
              >
                {sheet.pill2}
              </span>
            </div>
          </div>
        </div>

        {/* Centered Intro Paragraph */}
        <SplitReveal
          as="p"
          scrollTrigger
          mode="lines"
          delay={0.1}
          ariaText={sheet.intro}
          className="mx-auto mt-12 max-w-2xl border border-white/10 bg-white/[0.02] px-6 py-5 text-center text-lg font-medium leading-relaxed text-[#E6C27A] sm:mt-16 sm:px-8 sm:py-6 sm:text-2xl"
        >
          {sheet.intro}
        </SplitReveal>

        {/* 6-Card Project Grid */}
        <div
          ref={gridRef}
          className="mt-14 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
        >
          {(sheet.cards as readonly SheetProjectCard[]).map((card) => {
            const tone = TONE_STYLES[card.tone];

            return (
              <article
                key={card.id}
                data-sheet-card
                className="group flex flex-col"
              >
                <div
                  data-card-cover
                  className={`relative aspect-[4/3] w-full overflow-hidden border ${tone.border} ${tone.bg} ${tone.text}`}
                >
                  <div className="flex h-full w-full flex-col justify-between p-5 transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:p-7">
                    <span
                      aria-hidden="true"
                      className={`select-none font-mono text-5xl font-bold leading-none sm:text-7xl ${tone.num}`}
                    >
                      {card.number}
                    </span>
                    <div className="space-y-1.5">
                      <p className="text-xl font-semibold uppercase leading-[1.04] tracking-tight sm:text-2xl">
                        {card.name}
                      </p>
                      <p className="line-clamp-3 text-xs leading-relaxed opacity-80">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="mt-3.5 flex min-h-[88px] flex-1 items-center justify-between gap-3 border border-white/10 bg-white/[0.02] px-4 py-3.5">
                  <div className="flex min-w-0 items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 bg-white/[0.04] font-mono text-xs uppercase text-[#E6C27A]"
                    >
                      {card.monogram}
                    </span>

                    <div className="min-w-0 space-y-1">
                      <SplitReveal
                        as="h3"
                        scrollTrigger
                        mode="lines"
                        ariaText={card.name}
                        className="block text-base font-medium uppercase leading-snug tracking-tight text-[#F4F4F2] sm:text-lg"
                      >
                        <span className="relative inline-block">
                          {card.name}
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#E6C27A] transition-transform duration-300 ease-out group-hover:scale-x-100"
                          />
                        </span>
                      </SplitReveal>

                      <SplitReveal
                        as="p"
                        scrollTrigger
                        mode="lines"
                        delay={0.08}
                        ariaText={card.category}
                        className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A]"
                      >
                        {card.category}
                      </SplitReveal>
                    </div>
                  </div>

                  <div data-card-trailing className="shrink-0 pt-1">
                    <span className="font-mono text-xs font-medium tracking-[0.12em] text-[#E6C27A] tabular-nums">
                      {card.year}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Tools Infinite Horizontal Marquee */}
      <div
        onMouseEnter={() => {
          tickerHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          tickerHoveredRef.current = false;
        }}
        className="mt-16 overflow-hidden border-y border-white/10 bg-[#111114] py-4 text-[#F4F4F2] sm:mt-24 sm:py-6"
        aria-label="Tools and technologies"
      >
        <div
          ref={tickerTrackRef}
          className="flex w-max items-center whitespace-nowrap will-change-transform"
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
              {sheet.toolsTicker.map((tool) => (
                <span
                  key={`${dup}-${tool}`}
                  className="mx-4 font-mono text-xs uppercase tracking-[0.18em] text-[#F4F4F2] sm:mx-8 sm:text-base"
                >
                  {tool}
                  <span className="ml-8 text-[#E6C27A] sm:ml-16" aria-hidden="true">
                    ·
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
