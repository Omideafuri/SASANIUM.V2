import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { GoldCursor } from "@/components/GoldCursor";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SASANIUM | Art Director & Creative Technologist",
  description:
    "Art director and creative technologist in İzmir creating commercial video campaigns, AI media pipelines, automation systems and mobile prototypes for clients worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="bg-[#0B1021] text-[#f0f2f0] font-sans antialiased selection:bg-[#E6C27A]/30 selection:text-[#f0f2f0] overflow-x-hidden">
        <div aria-hidden="true" className="noise-layer" />
        <GoldCursor />
        {children}
      </body>
    </html>
  );
}
