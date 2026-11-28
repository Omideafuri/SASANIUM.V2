import type { Metadata } from "next";
import { SubpageShell } from "@/components/SubpageShell";
import { SasaniumDisciplinesSection } from "@/components/SasaniumDisciplinesSection";
import { SplitReveal } from "@/components/SplitReveal";

export const metadata: Metadata = {
  title: "Expertise — SASANIUM | Art Director & Creative Technologist",
  description:
    "Six disciplines across Art Direction, Motion Design, Sound & Voice, AI Media Production, Automation & Mobile Product Design.",
};

export default function ExpertisePage() {
  return (
    <SubpageShell>
      <section className="px-5 pt-16 pb-10 sm:px-12 sm:pt-24 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <SplitReveal
            as="p"
            scrollTrigger
            mode="fade"
            ariaText="01 — 06 // DISCIPLINES"
            className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#E6C27A]"
          >
            01 — 06 // DISCIPLINES
          </SplitReveal>
          <SplitReveal
            as="h1"
            scrollTrigger
            mode="lines"
            delay={0.1}
            ariaText="Six Disciplines. One Standard."
            className="mt-2 text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-[#F4F4F2] sm:text-6xl"
          >
            Six Disciplines. One Standard.
          </SplitReveal>
        </div>
      </section>
      <SasaniumDisciplinesSection />
    </SubpageShell>
  );
}
