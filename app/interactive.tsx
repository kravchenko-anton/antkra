"use client";

import { Check, Copy } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const EMAIL = "antkra3@st.amu.edu.pl";

const BOOKNEXT_SCREENS = [
  {
    id: "catalog",
    label: "Catalog",
    src: "/projects/booknext-appstore-1.png",
    alt: "Booknext Apple App Store screenshot showing curated book catalog",
  },
  {
    id: "focus",
    label: "Focus",
    src: "/projects/booknext-appstore-2.png",
    alt: "Booknext Apple App Store screenshot showing Focus Mode reader controls",
  },
  {
    id: "themes",
    label: "Themes",
    src: "/projects/booknext-appstore-3.png",
    alt: "Booknext Apple App Store screenshot showing Gruvbox theme and font settings",
  },
  {
    id: "stats",
    label: "Stats",
    src: "/projects/booknext-appstore-4.png",
    alt: "Booknext Apple App Store screenshot showing daily reading goals and streaks",
  },
] as const;

export function CopyEmailPill() {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <button
      id="antkra-copy-email"
      type="button"
      onClick={onCopy}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-divider bg-surface px-3.5 py-1.5 text-xs font-medium text-body-text transition hover:border-border-strong hover:text-ink"
      aria-label={`Copy ${EMAIL}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-ink" />
          <span className="text-ink">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-muted" />
          <span>Copy email</span>
        </>
      )}
    </button>
  );
}

export function BooknextInteractiveGallery() {
  const [selected, setSelected] =
    useState<(typeof BOOKNEXT_SCREENS)[number]["id"]>("catalog");
  const active =
    BOOKNEXT_SCREENS.find((s) => s.id === selected) ?? BOOKNEXT_SCREENS[0];

  return (
    <div className="flex flex-col items-center">
      <div
        role="tablist"
        aria-label="Booknext Apple App Store screenshots"
        className="mb-4 flex flex-wrap justify-center gap-1.5"
      >
        {BOOKNEXT_SCREENS.map((screen) => {
          const isActive = screen.id === active.id;
          return (
            <button
              key={screen.id}
              id={`antkra-booknext-${screen.id}`}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setSelected(screen.id)}
              className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-medium transition ${
                isActive
                  ? "bg-ink text-page"
                  : "border border-divider bg-page text-body-text hover:border-border-strong hover:text-ink"
              }`}
            >
              {screen.label}
            </button>
          );
        })}
      </div>

      <div className="w-[232px] overflow-hidden rounded-2xl border border-divider sm:w-[248px]">
        <Image
          key={active.id}
          src={active.src}
          alt={active.alt}
          width={300}
          height={650}
          unoptimized
          className="h-auto w-full object-cover"
        />
      </div>
    </div>
  );
}
