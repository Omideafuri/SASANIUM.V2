import type { Metadata } from "next";
import { SubpageShell } from "@/components/SubpageShell";
import { SasaniumWorksSection } from "@/components/SasaniumWorksSection";

export const metadata: Metadata = {
  title: "Works — SASANIUM | Art Director & Creative Technologist",
  description:
    "Selected commercial campaigns, identities, AI automations, and mobile prototypes.",
};

export default function WorksPage() {
  return (
    <SubpageShell>
      <SasaniumWorksSection />
    </SubpageShell>
  );
}
