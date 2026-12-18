import { Check } from "lucide-react";
import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import avatar from "./assets/picture.jpeg";
import { BooknextInteractiveGallery, CopyEmailPill } from "./interactive";

const siteUrl = "https://anton-kravchenko.com";
const email = "antkra3@st.amu.edu.pl";
const emailHref = `mailto:${email}`;
const linkedinUrl = "https://www.linkedin.com/in/anton-kravchenko-/";
const telegramUrl = "https://t.me/AntonKravchenko10";
const githubUrl = "https://github.com/kravchenko-anton";
const booknextSiteUrl = "https://booknext.anton-kravchenko.com/";
const booknextAppStoreUrl =
  "https://apps.apple.com/us/app/booknext-book-reader-more/id6837672126";
const booknextRepoUrl = "https://github.com/kravchenko-anton/booknex-2";
const amppzRankingUrl = "https://ranking.amppz.edu.pl/amppz2025/";
const amppzPostUrl =
  "https://www.facebook.com/amppz.contest/posts/w%C5%9Br%C3%B3d-uczestnik%C3%B3w-amppz-2025-nie-zabrak%C5%82o-reprezentacji-uam-zesp%C3%B3%C5%82-uam-0x5f3759d/1296574729323327/";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 1.881 4.267 4.329v6.412zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

type ProofCard = {
  event: string;
  badge: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  links: { label: string; href: string }[];
};

const proofCards: ProofCard[] = [
  {
    event: "AMPPZ 2025 · ICPC Poland National Finals",
    badge: "#1 UAM · Top 2 Poznań",
    title: "Top 9 university in Poland in first semester of Computer Science",
    description:
      "Team UAM: 0x5F3759DF achieved the fastest 4-problem solve nationwide (01:37:53, zero wrong-answer penalties on accepted solutions, #40 out of 70+ Polish university teams), outranking Wrocław Tech, Gdańsk Tech, Łódź Tech, and Poznań Tech PUT 2/3.",
    links: [
      { label: "Official Ranking", href: amppzRankingUrl },
      { label: "AMPPZ Post", href: amppzPostUrl },
    ],
  },
  {
    event: "NASA Space Apps Challenge 2026",
    badge: "5th Place · CERN & TU Delft",
    title: "NASA-ACEs: Geospatial AI wildfire & grid shutoff simulator",
    description:
      "Built with CERN and TU Delft teammates using NASA NISAR L-band SAR radar and LightGBM (top 14.5% risk tier captured 64 of 80 large fires vs 26 for standard FWI). Led frontend architecture and pitched live to 100+ judges.",
    image: "/projects/nasa-wildfire.jpg",
    imageAlt: "NASA-ACEs 3D wildfire spread and transmission-line risk simulation",
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/NASA-ACEs/public-submission",
      },
    ],
  },
  {
    event: "Google Student AI Hackathon 2026 · Warsaw",
    badge: "Google Warsaw · Minerva & IBM",
    title: "ShowMeTheWay: Live web-grounded AI roadmap engine",
    description:
      "Resumable LangGraph + Google Gemini API pipeline that researches any field live and mutates DAG learning roadmaps. Built core AI workflow and pitched live before Google engineers.",
    links: [
      { label: "GitHub", href: "https://github.com/JMadejczyk/ShowMeTheWay" },
      {
        label: "LinkedIn Proof",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7505919884782993411/",
      },
    ],
  },
  {
    event: "HackYeah 2026 & Open Source",
    badge: "7.2/10 + Published on npm",
    title: "HelpME (with Visa & Cloudfide) + react-native-squircle-shape",
    description:
      "Built an offline Bluetooth emergency rescue locator (HelpME) alongside open-source native iOS/Android Fabric modules (react-native-squircle-shape on npm), MCP servers (Floret), and Cloudflare Workers tools (YouTube Toolbox).",
    links: [
      {
        label: "HelpME Proof",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7513007931051859968/",
      },
      {
        label: "Squircle (npm)",
        href: "https://www.npmjs.com/package/react-native-squircle-shape",
      },
      { label: "All GitHub Repos", href: githubUrl },
    ],
  },
];

const plans = [
  {
    id: "short-term",
    name: "Short-term help",
    price: "$50",
    priceNote: "per hour",
    features: [
      "Help with implementation across mobile, backend, or web",
      "Fix tricky bugs and production bottlenecks",
      "Choose pragmatic, scalable system architecture",
      "Audit code or ship an urgent feature fast",
    ],
    cta: "short-contact" as const,
  },
  {
    id: "long-term",
    name: "Long-term role",
    price: "Full-time",
    priceNote: "Remote or Hybrid (Poznań / Wrocław / Warsaw)",
    features: [
      "Own products end to end — from scoping to App Store or cloud release",
      "Stack-agnostic engineering tailored to your codebase",
      "Work directly with users, founders, and teammates",
      "Apply AI pragmatically to solve hard technical problems",
      "High craft in performance, animations, and UX",
    ],
    cta: "long-contact" as const,
  },
];

const faqs = [
  [
    "What's the difference between short and long term?",
    "Short term is flexible, focused software engineering help billed at $50/hour via Telegram or email (antkra3@st.amu.edu.pl). Long term means joining your team as a Software Engineer through LinkedIn or email.",
  ],
  [
    "Are you tied to one specific tech stack?",
    "No. I stay stack-agnostic and adapt rapidly to whatever languages, frameworks, and cloud tools fit the product best — across mobile apps, backend APIs, web apps, AI workflows, native platform modules, and cloud infrastructure.",
  ],
  [
    "What is Booknext?",
    "Booknext (booknext.anton-kravchenko.com) is my flagship solo-built offline-first epub reader and Focus Mode app, published live on the Apple App Store with 150+ active readers, backed by a full-stack monorepo on GitHub (kravchenko-anton/booknex-2).",
  ],
  [
    "How do I start a short-term task?",
    "Message me on Telegram (@AntonKravchenko10) or email antkra3@st.amu.edu.pl. Share the repository context, current behavior, and desired result, and I will confirm scope and expected hours before starting.",
  ],
  [
    "What does long term look like?",
    "I join your team as a Software Engineer, own delivery end to end, collaborate directly with engineers and stakeholders, and ship reliable software. Start the conversation on LinkedIn or by email.",
  ],
  [
    "Where are you based and what languages do you speak?",
    "I am studying Computer Science at Adam Mickiewicz University in Poznań, Poland (Central European Time), open to 100% Remote or Hybrid in Poznań, Wrocław, or Warsaw. I speak English (C1), Polish (C1), and Russian / Ukrainian (Native).",
  ],
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

function PrimaryButton({
  href,
  children,
  icon,
}: {
  href: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <a
      className="inline-flex h-auto w-full items-center justify-center gap-3 rounded-full bg-ink px-6 py-4 text-base font-semibold text-page transition hover:bg-body-text md:text-lg"
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      {icon}
      {children}
    </a>
  );
}

function SecondaryButton({
  href,
  children,
  icon,
}: {
  href: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <a
      className="inline-flex h-auto w-full items-center justify-center gap-3 rounded-full border border-divider bg-surface px-6 py-4 text-base font-semibold text-ink transition hover:border-border-strong hover:bg-surface-hover md:text-lg"
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      {icon}
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-page font-sans text-body-text">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-divider bg-page/95 backdrop-blur-sm">
        <nav
          aria-label="Global"
          className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6"
        >
          <a className="flex items-center gap-2.5" href="#">
            <Image
              alt="Anton Kravchenko"
              className="h-8 w-8 rounded-full border border-divider object-cover"
              height={32}
              src={avatar}
              width={32}
            />
            <span className="text-base font-semibold text-ink">Anton Kravchenko</span>
          </a>
          <div className="hidden items-center gap-6 text-sm text-muted lg:flex">
            <a className="transition hover:text-ink" href="#booknext">
              Booknext
            </a>
            <a className="transition hover:text-ink" href="#proof">
              Proof &amp; Awards
            </a>
            <a className="transition hover:text-ink" href="#work-with-me">
              Work with me
            </a>
            <a className="transition hover:text-ink" href="#faq">
              FAQ
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <a
              className="hidden rounded-full border border-divider bg-surface px-4 py-2 text-xs font-medium text-ink transition hover:border-border-strong md:inline-flex"
              href="#short-term"
            >
              Short term
            </a>
            <a
              className="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-page transition hover:bg-body-text"
              href="#long-term"
            >
              Hire full-time
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="mb-6 flex items-center gap-4">
            <Image
              alt="Anton Kravchenko — Software Engineer"
              className="h-14 w-14 rounded-full border border-border-strong object-cover md:h-16 md:w-16"
              height={64}
              priority
              src={avatar}
              width={64}
            />
            <div>
              <p className="text-sm font-medium text-ink md:text-base">
                Anton Kravchenko · Software Engineer
              </p>
              <p className="text-xs text-muted md:text-sm">
                Computer Science @{" "}
                <a
                  className="text-body-text underline decoration-border-strong underline-offset-4 hover:text-ink"
                  href="https://amu.edu.pl/en"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Adam Mickiewicz University
                </a>{" "}
                (Poznań, Poland · GPA 4.2/5)
              </p>
            </div>
          </div>

          <h1 className="mb-5 max-w-4xl text-3xl font-bold tracking-tight text-ink md:mb-6 md:text-6xl md:leading-[1.08]">
            I build and ship software end to end.
          </h1>

          <p className="mb-7 max-w-3xl text-base leading-relaxed text-body-text md:text-xl">
            Stack-agnostic Software Engineer shipping real products — from{" "}
            <a
              className="font-medium text-ink underline decoration-border-strong underline-offset-4 hover:decoration-ink"
              href={booknextSiteUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Booknext
            </a>{" "}
            live on the Apple App Store to geospatial AI simulators and
            production backends. Hire me hourly for focused execution or
            full-time to own your product from idea to release.
          </p>

          {/* Verified proof pills */}
          <div className="mb-8 flex flex-wrap gap-2">
            <span className="rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-page">
              Booknext · Apple Store
            </span>
            <span className="rounded-full border border-divider bg-surface px-4 py-1.5 text-xs font-medium text-body-text">
              AMPPZ 2025 · #1 UAM / Top 2 Poznań
            </span>
            <span className="rounded-full border border-divider bg-surface px-4 py-1.5 text-xs font-medium text-body-text">
              NASA Space Apps · 5th Place
            </span>
            <span className="rounded-full border border-divider bg-surface px-4 py-1.5 text-xs font-medium text-body-text">
              Google AI Hackathon · Warsaw
            </span>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <div className="flex-1">
              <PrimaryButton
                href={telegramUrl}
                icon={<TelegramIcon className="h-5 w-5 shrink-0" />}
              >
                Hire me short term
              </PrimaryButton>
            </div>
            <div className="flex-1">
              <SecondaryButton
                href={linkedinUrl}
                icon={<LinkedInIcon className="h-5 w-5 shrink-0" />}
              >
                Hire me long term
              </SecondaryButton>
            </div>
          </div>

          {/* Direct visible contact row */}
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-divider pt-5 text-xs text-muted md:text-sm">
            <a
              className="font-medium text-ink underline decoration-border-strong underline-offset-4 hover:decoration-ink"
              href={emailHref}
            >
              {email}
            </a>
            <CopyEmailPill />
            <span aria-hidden="true" className="text-border-strong">
              ·
            </span>
            <a
              className="text-body-text transition hover:text-ink"
              href={githubUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              GitHub ↗
            </a>
            <a
              className="text-body-text transition hover:text-ink"
              href={linkedinUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              LinkedIn ↗
            </a>
            <a
              className="text-body-text transition hover:text-ink"
              href={telegramUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Telegram (@AntonKravchenko10) ↗
            </a>
            <a
              className="text-body-text transition hover:text-ink"
              href={siteUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              anton-kravchenko.com ↗
            </a>
          </div>
        </div>
      </section>

      {/* Flagship Product: Booknext */}
      <section className="py-10 md:py-14" id="booknext">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Flagship Shipped Product
            </p>
            <h2 className="mt-1 text-2xl font-bold text-ink md:text-4xl">
              Booknext — Published on the Apple App Store
            </h2>
          </div>

          <div className="grid gap-8 rounded-3xl border border-divider bg-surface p-6 md:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-ink px-3.5 py-1 text-xs font-semibold text-page">
                  Apple Store
                </span>
                <span className="rounded-full border border-divider bg-page px-3 py-1 text-xs font-medium text-body-text">
                  150+ active readers
                </span>
                <span className="rounded-full border border-divider bg-page px-3 py-1 text-xs font-medium text-body-text">
                  5% → 19% weekly retention
                </span>
              </div>

              <p className="mt-4 text-base leading-relaxed text-body-text">
                Solo-built offline-first mobile epub reader and Focus Mode
                platform live on the Apple App Store. Includes curated
                public-domain classics from Standard Ebooks, personal{" "}
                <code className="rounded border border-divider bg-page px-1.5 py-0.5 text-sm text-ink">
                  .epub
                </code>{" "}
                import, 8 IDE-inspired themes, 5 fonts, and daily reading goal
                streaks.
              </p>

              <div className="mt-5 rounded-2xl border border-divider bg-page p-4 text-sm text-body-text">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Full-Stack Monorepo (booknex-2)
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  <li>
                    <strong className="text-ink">Mobile:</strong> Expo &amp;
                    React Native, offline epub cache, Apple/Google Sign-In, EAS
                    Build &amp; OTA updates.
                  </li>
                  <li>
                    <strong className="text-ink">Backend:</strong> NestJS,
                    Prisma, PostgreSQL, OpenAPI, Docker on VPS, AWS S3, Sentry,
                    PostHog &amp; Prometheus.
                  </li>
                  <li>
                    <strong className="text-ink">Web:</strong> Next.js site at{" "}
                    <a
                      className="text-ink underline decoration-border-strong underline-offset-4 hover:decoration-ink"
                      href={booknextSiteUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      booknext.anton-kravchenko.com
                    </a>
                    .
                  </li>
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  className="inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-page transition hover:bg-body-text"
                  href={booknextAppStoreUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Apple App Store ↗
                </a>
                <a
                  className="inline-flex items-center rounded-full border border-divider bg-page px-4 py-2.5 text-sm font-medium text-ink transition hover:border-border-strong"
                  href={booknextSiteUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Official Website ↗
                </a>
                <a
                  className="inline-flex items-center rounded-full border border-divider bg-page px-4 py-2.5 text-sm font-medium text-body-text transition hover:border-border-strong hover:text-ink"
                  href={booknextRepoUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  GitHub Monorepo ↗
                </a>
              </div>
            </div>

            <BooknextInteractiveGallery />
          </div>
        </div>
      </section>

      {/* Proof & Competitions */}
      <section className="py-10 md:py-14" id="proof">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Verified Track Record
            </p>
            <h2 className="mt-1 text-2xl font-bold text-ink md:text-4xl">
              Proof-backed engineering results
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {proofCards.map((card) => (
              <article
                className="flex flex-col rounded-3xl border border-divider bg-surface p-6 transition hover:border-border-strong"
                key={card.title}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-muted">{card.event}</span>
                  <span className="rounded-full bg-ink px-3 py-0.5 text-[11px] font-semibold text-page">
                    {card.badge}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-ink md:text-xl">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body-text">
                  {card.description}
                </p>
                {card.image && (
                  <div className="mt-4 overflow-hidden rounded-2xl border border-divider">
                    <Image
                      alt={card.imageAlt ?? card.title}
                      className="h-44 w-full object-cover"
                      height={740}
                      src={card.image}
                      unoptimized
                      width={1200}
                    />
                  </div>
                )}
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {card.links.map((link, idx) => (
                    <a
                      className={
                        idx === 0
                          ? "inline-flex items-center rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-page transition hover:bg-body-text"
                          : "inline-flex items-center rounded-full border border-divider bg-page px-4 py-1.5 text-xs font-medium text-body-text transition hover:border-border-strong hover:text-ink"
                      }
                      href={link.href}
                      key={link.href}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How to work with me */}
      <section className="py-10 md:py-14" id="work-with-me">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="mb-8 text-2xl font-bold text-ink md:text-4xl">
            How to work with me
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {plans.map((plan) => (
              <Card
                className="h-full rounded-3xl border border-divider bg-surface text-body-text"
                id={plan.id}
                key={plan.id}
              >
                <CardContent className="flex h-full flex-col p-7 md:p-9">
                  <h3 className="mb-4 text-2xl font-bold text-ink">
                    {plan.name}
                  </h3>
                  <div className="mb-7 flex flex-wrap items-baseline gap-3">
                    <span className="text-4xl font-bold text-ink">
                      {plan.price}
                    </span>
                    <span className="text-xs text-muted md:text-sm">
                      {plan.priceNote}
                    </span>
                  </div>
                  <ul className="mb-8 flex flex-col gap-4">
                    {plan.features.map((feature) => (
                      <li className="flex items-start gap-3" key={feature}>
                        <Check className="mt-1 h-5 w-5 shrink-0 text-ink" />
                        <span className="text-sm leading-relaxed text-body-text md:text-base">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto">
                    {plan.cta === "short-contact" ? (
                      <PrimaryButton
                        href={telegramUrl}
                        icon={<TelegramIcon className="h-5 w-5 shrink-0" />}
                      >
                        Message on Telegram
                      </PrimaryButton>
                    ) : (
                      <SecondaryButton
                        href={linkedinUrl}
                        icon={<LinkedInIcon className="h-5 w-5 shrink-0" />}
                      >
                        Hire me on LinkedIn
                      </SecondaryButton>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 md:py-20" id="faq">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Card className="rounded-3xl border border-divider bg-surface text-body-text">
            <CardContent className="p-6 md:p-10">
              <h2 className="mb-6 text-2xl font-bold text-ink md:mb-10 md:text-4xl">
                FAQ
              </h2>
              <Accordion
                className="overflow-hidden"
                collapsible
                defaultValue="item-0"
                type="single"
              >
                {faqs.map(([question, answer], index) => (
                  <AccordionItem
                    className="border-divider"
                    key={question}
                    value={`item-${index}`}
                  >
                    <AccordionTrigger className="px-3 py-4 text-left text-base font-medium text-ink hover:bg-surface-hover hover:text-ink md:px-5 md:text-lg">
                      {question}
                    </AccordionTrigger>
                    <AccordionContent className="px-3 text-sm leading-relaxed text-body-text md:px-5 md:text-base">
                      {answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4 md:mt-12">
                <div className="flex-1">
                  <PrimaryButton
                    href={telegramUrl}
                    icon={<TelegramIcon className="h-5 w-5 shrink-0" />}
                  >
                    Hire me short term
                  </PrimaryButton>
                </div>
                <div className="flex-1">
                  <SecondaryButton
                    href={linkedinUrl}
                    icon={<LinkedInIcon className="h-5 w-5 shrink-0" />}
                  >
                    Hire me long term
                  </SecondaryButton>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-divider bg-page text-body-text">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 md:flex-row md:items-center md:px-6">
          <a className="flex items-center gap-3" href="#">
            <Image
              alt="Anton Kravchenko"
              className="h-12 w-12 rounded-full border border-divider object-cover"
              height={48}
              src={avatar}
              width={48}
            />
            <div>
              <strong className="block text-base text-ink">
                Anton Kravchenko
              </strong>
              <span className="text-xs text-muted">
                Software Engineer · Computer Science @ AMU · Poznań, Poland
              </span>
            </div>
          </a>
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
            <a className="text-body-text hover:text-ink" href={emailHref}>
              {email}
            </a>
            <a
              className="hover:text-ink"
              href={githubUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              GitHub
            </a>
            <a
              className="hover:text-ink"
              href={linkedinUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>
            <a
              className="hover:text-ink"
              href={telegramUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Telegram
            </a>
            <a className="hover:text-ink" href="/llms.txt">
              llms.txt
            </a>
            <span>© {new Date().getFullYear()} Anton Kravchenko</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
