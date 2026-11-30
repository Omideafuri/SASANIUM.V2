"use client";

import { getSasaniumContent } from "@/content/sasanium";
import { useSasaniumLocale } from "./SubpageShell";
import { RichText, stripBoldMarkers } from "./RichText";
import { SplitReveal } from "./SplitReveal";

export function SasaniumIntroSection() {
  const locale = useSasaniumLocale();
  const { hero } = getSasaniumContent(locale);

  return (
    <section
      aria-label={hero.name}
      className="relative z-10 border-t border-white/10 bg-[#0B1021] py-16 sm:py-28 px-5 sm:pl-14 sm:pr-14"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <SplitReveal
            as="p"
            scrollTrigger
            mode="fade"
            delay={0}
            ariaText={hero.subtitle}
            className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#E6C27A]"
          >
            {hero.subtitle}
          </SplitReveal>

          <SplitReveal
            as="h2"
            scrollTrigger
            mode="lines"
            delay={0.12}
            ariaText={hero.name}
            className="mt-2 text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-[#F4F4F2] sm:text-6xl md:text-7xl"
          >
            {hero.name}
          </SplitReveal>

          <SplitReveal
            as="p"
            scrollTrigger
            mode="fade"
            delay={0.24}
            ariaText={hero.title}
            className="mt-2 text-sm font-medium tracking-[0.06em] text-[#F4F4F2]/90 sm:text-base"
          >
            {hero.title}
          </SplitReveal>

          <SplitReveal
            as="p"
            scrollTrigger
            mode="words"
            delay={0.34}
            ariaText={stripBoldMarkers(hero.statement)}
            className="mt-4 max-w-xl text-sm leading-relaxed text-[#F4F4F2]/85 sm:text-base"
          >
            <RichText text={hero.statement} />
          </SplitReveal>

          <SplitReveal
            as="div"
            scrollTrigger
            mode="fade"
            delay={0.48}
            ariaText={hero.location}
            className="mt-5 flex flex-wrap items-center gap-4 font-mono text-xs tracking-[0.14em] text-[#71717A]"
          >
            <span>{hero.location}</span>
            {hero.handle && (
              <a
                href={hero.handleUrl}
                target="_blank"
                rel="noreferrer"
                className="border border-[#E6C27A]/50 bg-[#09090B]/60 px-3.5 py-1.5 text-[#E6C27A] transition-colors hover:border-[#E6C27A] hover:bg-[#E6C27A]/15"
              >
                {hero.handle}
              </a>
            )}
          </SplitReveal>
        </div>
      </div>
    </section>
  );
}
