"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Locale } from "@/content/sasanium";
import { SasaniumHeader } from "./SasaniumHeader";
import { SasaniumContactFooter } from "./SasaniumContactFooter";

const LocaleContext = createContext<Locale>("en");

export function useSasaniumLocale(): Locale {
  return useContext(LocaleContext);
}

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SubpageShellProps {
  children: ReactNode;
}

export function SubpageShell({ children }: SubpageShellProps) {
  const [locale, setLocale] = useState<Locale>("en");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;

    if (!mq.matches) {
      lenis = new Lenis({
        lerp: 0.085,
        duration: 1.2,
        smoothWheel: true,
      });

      lenis.on("scroll", ScrollTrigger.update);

      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? window.scrollY / maxScroll : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (tickerCallback) gsap.ticker.remove(tickerCallback);
      lenis?.destroy();
    };
  }, []);

  return (
    <LocaleContext.Provider value={locale}>
      <div className="min-h-screen bg-[#0B1021] text-[#f0f2f0]">
        <div className="fixed top-0 left-0 right-0 z-30 h-16 sm:h-[68px] bg-[#0B1021]/90 backdrop-blur-md border-b border-white/10">
          <SasaniumHeader
            locale={locale}
            onLocaleChange={setLocale}
            scrollProgress={scrollProgress}
          />
        </div>
        <main className="pt-16 sm:pt-20">{children}</main>
        <SasaniumContactFooter />
      </div>
    </LocaleContext.Provider>
  );
}
