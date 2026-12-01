"use client";

import { useEffect, useState } from "react";
import { TickerRingButton } from "./ui/ticker-ring-button";

type ContactTickerButtonsProps = {
  handleUrl: string;
  email: string;
  centered?: boolean;
  className?: string;
};

function formatStamp(now: Date) {
  const date = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
    .format(now)
    .toUpperCase();

  const hour = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(now);

  return `${date} · ${hour}`;
}

export function ContactTickerButtons({
  handleUrl,
  email,
  centered = false,
  className = "",
}: ContactTickerButtonsProps) {
  const [stamp, setStamp] = useState("SASANIUM · LIVE");

  useEffect(() => {
    const update = () => setStamp(formatStamp(new Date()));
    update();
    const id = window.setInterval(update, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      className={`flex flex-wrap items-center gap-4 sm:gap-5 ${
        centered ? "justify-center" : "justify-start"
      } ${className}`}
    >
      <TickerRingButton
        theme="night"
        href={handleUrl}
        target="_blank"
        rel="noreferrer"
        label="INSTAGRAM"
        ticker={`${stamp} · INSTAGRAM @SASANIUM`}
      />
      <TickerRingButton
        theme="night"
        href={`mailto:${email.toLowerCase()}`}
        label="EMAIL"
        ticker={`${stamp} · GMAIL · ${email.toUpperCase()}`}
      />
    </div>
  );
}
