"use client";

import { Check, Copy } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const EMAIL = "antkra3@st.amu.edu.pl";

const BOOKNEXT_SCREENS = [
  {
    id: "catalog",
    label: "Catalog",
    title: "A world of reading right at your fingertips.",
    caption: "Curated Standard Ebooks classics, weekly picks, and personal .epub library.",
    src: "/projects/booknext-appstore-1.png",
    alt: "Booknext Apple App Store screenshot showing curated book catalog",
  },
  {
    id: "focus",
    label: "Focus Mode",
    title: "Only focused minutes count.",
    caption: "Distraction-free offline epub reader with Focus Mode pacing and session tracking.",
    src: "/projects/booknext-appstore-2.png",
    alt: "Booknext Apple App Store screenshot showing Focus Mode reader controls",
  },
  {
    id: "themes",
    label: "Themes & Fonts",
    title: "Customize the page like your favorite IDE.",
    caption: "8 themes (Nord, Gruvbox, Dracula's Castle) and 5 fonts with full typography controls.",
    src: "/projects/booknext-appstore-3.png",
    alt: "Booknext Apple App Store screenshot showing Gruvbox theme and font settings",
  },
  {
    id: "stats",
    label: "Reading Stats",
    title: "Full reading stats in one place.",
    caption: "Daily focus minute rings, weekly streaks, and all-time reading insights.",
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
  const [selected, setSelected] = useState<(typeof BOOKNEXT_SCREENS)[number]["id"]>("catalog");
  const active = BOOKNEXT_SCREENS.find((s) => s.id === selected) ?? BOOKNEXT_SCREENS[0];

  return (
    <div className="flex flex-col items-center rounded-2xl border border-divider bg-page p-5">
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
              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                isActive
                  ? "bg-ink text-page"
                  : "border border-divider bg-surface text-body-text hover:border-border-strong hover:text-ink"
              }`}
            >
              {screen.label}
            </button>
          );
        })}
      </div>

      <div className="w-[236px] overflow-hidden rounded-2xl border border-divider sm:w-[256px]">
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

      <p className="mt-4 text-center text-sm font-medium text-ink">{active.title}</p>
      <p className="mt-1 max-w-xs text-center text-xs leading-relaxed text-muted">
        {active.caption}
      </p>
    </div>
  );
}
