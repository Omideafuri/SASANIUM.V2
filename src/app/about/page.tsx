import type { Metadata } from "next";
import { SubpageShell } from "@/components/SubpageShell";
import { SasaniumIntroSection } from "@/components/SasaniumIntroSection";

export const metadata: Metadata = {
  title: "About — SASANIUM | Art Director & Creative Technologist",
  description:
    "Art director and creative technologist in Paris creating commercial video campaigns, AI media pipelines, automation systems and mobile prototypes for clients worldwide.",
};

export default function AboutPage() {
  return (
    <SubpageShell>
      <SasaniumIntroSection />
    </SubpageShell>
  );
}
