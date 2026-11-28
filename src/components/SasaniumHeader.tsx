"use client";

import { memo } from "react";
import Link from "next/link";
import { Locale } from "@/content/sasanium";

interface SasaniumHeaderProps {
  locale?: Locale;
  onLocaleChange?: (locale: Locale) => void;
  scrollProgress?: number;
}

export const SasaniumHeader = memo(function SasaniumHeader({
  locale = "en",
  onLocaleChange,
}: SasaniumHeaderProps) {
  return (
    <header className="pointer-events-none fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-4 py-3 sm:px-10 sm:py-5">
      <Link
        href="/"
        className="pointer-events-auto inline-flex min-h-[44px] lg:min-h-0 items-center text-[13px] font-semibold tracking-[0.22em] uppercase text-[#f0f2f0] hover:text-[#E6C27A] transition-colors focus:outline-none"
      >
        SASANIUM
      </Link>

      {onLocaleChange && (
        <div
          role="group"
          aria-label="Language selector"
          className="pointer-events-auto flex items-center gap-1 font-mono text-[11px] tracking-[0.16em]"
        >
          <button
            type="button"
            onClick={() => onLocaleChange("en")}
            className={`cursor-pointer min-h-[44px] min-w-[44px] lg:min-h-0 lg:min-w-0 px-2 py-1 lg:px-1.5 transition-colors ${
              locale === "en"
                ? "text-[#E6C27A] font-semibold"
                : "text-[#8b8f8c] hover:text-[#f0f2f0]"
            }`}
          >
            EN
          </button>
          <span className="text-[#8b8f8c]/50" aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onLocaleChange("tr")}
            className={`cursor-pointer min-h-[44px] min-w-[44px] lg:min-h-0 lg:min-w-0 px-2 py-1 lg:px-1.5 transition-colors ${
              locale === "tr"
                ? "text-[#E6C27A] font-semibold"
                : "text-[#8b8f8c] hover:text-[#f0f2f0]"
            }`}
          >
            TR
          </button>
        </div>
      )}
    </header>
  );
});
