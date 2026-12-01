"use client";

import { getSasaniumContent } from "@/content/sasanium";
import { useSasaniumLocale } from "./SubpageShell";
import { SplitReveal } from "./SplitReveal";
import { ContactTickerButtons } from "./ContactTickerButtons";

export function SasaniumContactFooter() {
  const locale = useSasaniumLocale();
  const { contact } = getSasaniumContent(locale);

  return (
    <footer
      id="contact"
      className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-12 sm:pb-28 sm:pt-28 lg:px-16"
    >
      <div className="border border-white/10 bg-white/[0.02] p-6 sm:p-10">
        <SplitReveal
          as="h2"
          scrollTrigger
          mode="words"
          stagger={0.06}
          ariaText={contact.headline}
          className="max-w-4xl text-[clamp(2rem,8.5vw,5.8rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#F4F4F2]"
        >
          {contact.headline}
        </SplitReveal>

        <p className="mt-5 max-w-xl text-sm font-normal leading-relaxed text-[#F4F4F2]/80 sm:mt-6 sm:text-lg">
          {contact.text}
        </p>

        <ContactTickerButtons
          handleUrl={contact.handleUrl}
          email={contact.email}
          className="mt-7 sm:mt-8"
        />

        <div className="mt-14 border-t border-white/10 pt-6 font-mono text-xs uppercase tracking-[0.18em] text-[#71717A]">
          {contact.copyright}
        </div>
      </div>
    </footer>
  );
}
