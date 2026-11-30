"use client";

import { getSasaniumContent } from "@/content/sasanium";
import { useSasaniumLocale } from "./SubpageShell";
import { SplitReveal } from "./SplitReveal";

export function SasaniumDisciplinesSection() {
  const locale = useSasaniumLocale();
  const { stops, ui } = getSasaniumContent(locale);

  return (
    <section
      id="expertise"
      aria-label="Disciplines"
      className="relative z-10 border-t border-white/10 bg-[#0B1021] py-20 sm:py-28 px-5 sm:px-12 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {stops.map((stop) => {
            const isTurquoise = stop.accent === "turquoise";
            const labelText = `${stop.number} · ${stop.landmark.toUpperCase()}`;

            return (
              <article
                key={stop.id}
                className="flex flex-col justify-between border border-white/10 bg-white/[0.015] p-6 sm:p-8"
              >
                <div>
                  <SplitReveal
                    as="p"
                    scrollTrigger
                    mode="fade"
                    delay={0}
                    ariaText={labelText}
                    className={`font-mono text-[11px] font-medium uppercase tracking-[0.28em] ${
                      isTurquoise ? "text-[#2a8c82]" : "text-[#E6C27A]"
                    }`}
                  >
                    {labelText}
                  </SplitReveal>

                  <SplitReveal
                    as="h3"
                    scrollTrigger
                    mode="lines"
                    delay={0.1}
                    ariaText={stop.discipline}
                    className="mt-2 text-3xl font-medium leading-[1.03] tracking-[-0.03em] text-[#F4F4F2] sm:text-4xl"
                  >
                    {stop.discipline}
                  </SplitReveal>

                  <SplitReveal
                    as="p"
                    scrollTrigger
                    mode="lines"
                    delay={0.22}
                    ariaText={stop.intro}
                    className="mt-3 max-w-md text-sm leading-relaxed text-[#F4F4F2]/85 sm:text-base"
                  >
                    {stop.intro}
                  </SplitReveal>

                  <div className="mt-4">
                    <SplitReveal
                      as="p"
                      scrollTrigger
                      mode="fade"
                      delay={0.34}
                      ariaText={ui.howIWorkLabel}
                      className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#71717A]"
                    >
                      {ui.howIWorkLabel}
                    </SplitReveal>

                    <ol className="mt-2 space-y-1.5">
                      {stop.steps.map((step, sIdx) => (
                        <SplitReveal
                          key={sIdx}
                          as="li"
                          scrollTrigger
                          mode="fade"
                          delay={0.4 + sIdx * 0.08}
                          ariaText={`0${sIdx + 1} ${step}`}
                          className="flex items-baseline gap-2.5 text-xs leading-snug text-[#F4F4F2]/80 sm:text-sm"
                        >
                          <span
                            className={`font-mono text-[10px] tabular-nums ${
                              isTurquoise ? "text-[#2a8c82]" : "text-[#E6C27A]"
                            }`}
                          >
                            0{sIdx + 1}
                          </span>
                          <span>{step}</span>
                        </SplitReveal>
                      ))}
                    </ol>
                  </div>
                </div>

                <SplitReveal
                  as="p"
                  scrollTrigger
                  mode="fade"
                  delay={0.55}
                  ariaText={`${ui.inPracticeLabel}: ${stop.inPractice}`}
                  className="mt-4 border-t border-white/10 pt-3 text-xs tracking-[0.06em] text-[#71717A]"
                >
                  <span className="font-mono uppercase tracking-[0.2em] text-[#E6C27A]/90">
                    {ui.inPracticeLabel}:{" "}
                  </span>
                  <span className="text-[#F4F4F2]/90">{stop.inPractice}</span>
                </SplitReveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
