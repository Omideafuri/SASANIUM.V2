"use client";

import { memo } from "react";
import Link from "next/link";
import { Locale } from "@/content/sasanium";

interface SasaniumHeaderProps {
  locale?: Locale;
  onLocaleChange?: (locale: Locale) => void;
  scrollProgress?: number;
}

const LOCALES: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "tr", label: "TR" },
  { code: "it", label: "IT" },
  { code: "fr", label: "FR" },
];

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
          {LOCALES.map((item, idx) => (
            <span key={item.code} className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => onLocaleChange(item.code)}
                className={`cursor-pointer min-h-[44px] min-w-[44px] lg:min-h-0 lg:min-w-0 px-2 py-1 lg:px-1.5 transition-colors ${
                  locale === item.code
                    ? "text-[#E6C27A] font-semibold"
                    : "text-[#8b8f8c] hover:text-[#f0f2f0]"
                }`}
              >
                {item.label}
              </button>
              {idx < LOCALES.length - 1 && (
                <span className="text-[#8b8f8c]/50" aria-hidden="true">
                  /
                </span>
              )}
            </span>
          ))}
        </div>
      )}
    </header>
  );
});
