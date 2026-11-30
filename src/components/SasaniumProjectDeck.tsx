"use client";

import { memo, useState } from "react";
import { getSasaniumContent, Locale } from "@/content/sasanium";

interface SasaniumProjectDeckProps {
  locale: Locale;
}

function statusPillClasses(tone: "ink" | "accent" | "sand"): string {
  switch (tone) {
    case "accent":
      return "border-[#E6C27A]/40 bg-[#E6C27A]/10 text-[#E6C27A]";
    case "sand":
      return "border-[#F4F4F2]/25 bg-[#F4F4F2]/10 text-[#F4F4F2]";
    case "ink":
      return "border-white/15 bg-white/[0.04] text-[#71717A]";
  }
}

export const SasaniumProjectDeck = memo(function SasaniumProjectDeck({
  locale,
}: SasaniumProjectDeckProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const cards = getSasaniumContent(locale).sheet.cards;
  const project = cards[activeIdx];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % cards.length);
  };

  return (
    <div className="pointer-events-auto absolute bottom-4 left-4 right-4 sm:left-auto sm:bottom-5 sm:right-5 z-20 w-auto sm:w-[340px] border border-white/15 bg-[#0B1021]/90 backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-2">
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717A] tabular-nums">
          {project.number} // {project.year}
        </span>
        <span
          className={`px-1.5 py-0.5 border font-mono text-[9px] tracking-wider uppercase ${statusPillClasses(
            project.tone
          )}`}
        >
          {project.category}
        </span>
      </div>

      <div className="p-3.5 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[16px] font-medium tracking-[-0.02em] text-[#F4F4F2] uppercase truncate">
            {project.name}
          </div>
          <div className="mt-0.5 font-mono text-[10px] tracking-wider uppercase text-[#71717A] truncate">
            {project.role}
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-1 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous project"
            className="h-11 w-11 sm:h-7 sm:w-7 flex items-center justify-center border border-white/15 text-[#F4F4F2] hover:border-[#E6C27A] hover:text-[#E6C27A] transition-colors cursor-pointer font-mono text-xs"
          >
            ←
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next project"
            className="h-11 w-11 sm:h-7 sm:w-7 flex items-center justify-center border border-white/15 text-[#F4F4F2] hover:border-[#E6C27A] hover:text-[#E6C27A] transition-colors cursor-pointer font-mono text-xs"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
});
