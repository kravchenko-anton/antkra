import { Check } from "lucide-react"
import Image from "next/image"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardContent } from "@/components/ui/card"
import avatar from "./assets/picture.jpeg"

const linkedinUrl = "https://www.linkedin.com/in/anton-kravchenko-/"
const telegramUrl = "https://t.me/AntonKravchenko10"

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

const technologyStack = [
  {
    name: "Mobile apps",
    technologies: [
      { name: "React Native", icon: "react" },
    ],
  },
  {
    name: "Core backend",
    technologies: [
      { name: "Java", icon: "java" },
    ],
  },
  {
    name: "High-load components",
    technologies: [
      { name: "C++", icon: "cplusplus" },
    ],
  },
  {
    name: "Web & landing pages",
    technologies: [
      { name: "React", icon: "react" },
      { name: "Angular", icon: "angular" },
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
      "Help with implementation",
      "Fix bugs and technical issues",
      "Help choose the right architecture",
      "Audit code or build a feature",
    ],
    cta: "short-contact" as const,
  },
  {
    id: "long-term",
    name: "Long-term role",
    price: "Full-time",
    priceNote: "ongoing role",
    features: [
      "Talk to customers and promote your company",
      "Take an active part in company and team life",
      "Work with passion and solve real problems",
      "Use AI to solve hard technical problems",
      "Beautiful animations and emotional design",
    ],
    cta: "long-contact" as const,
  },
];

const faqs = [
  ["What's the difference between short and long term?", "Short term is flexible, focused software engineering help billed by the hour via Telegram. Long term means bringing me into your team as a full-time software engineer through LinkedIn."],
  ["How does short-term pricing work?", "The rate is $50 per hour. Send me the task and I will confirm the expected time before I start."],
  ["Can another developer hire you for help?", "Yes. Short-term help is for developers as well as founders and teams. Send me the issue and relevant context, and we will define the task before starting."],
  ["How do I start a short-term task?", "Message me on Telegram. Share the repository context, current behavior, and desired result. I will help narrow the scope and confirm what fits the session."],
  ["What does long term look like?", "I join your team as a software engineer and technology consultant, own delivery, work directly with customers and stakeholders, and contribute actively to company life. Start the conversation on LinkedIn."],
  ["Do I need a perfect brief?", "No. A clear problem is enough to start. Turning it into an actionable technical task is part of my process."],
  ["What's your time zone?", "I work from Central European Time and can sync with teams around the world."],
];

function TelegramButton({ children }: { children: React.ReactNode }) {
  return (
    <a
      className="inline-flex h-auto w-full items-center justify-center gap-3 rounded-full border-2 border-outline bg-brand px-6 py-4 text-xl font-bold text-surface transition-opacity hover:opacity-70 md:text-2xl"
      href={telegramUrl}
      rel="noopener noreferrer"
      target="_blank"
    >
      <TelegramIcon className="h-6 w-6 shrink-0 md:h-7 md:w-7" />
      {children}
    </a>
  );
}

function LinkedInButton({ children }: { children: React.ReactNode }) {
  return (
    <a
      className="inline-flex h-auto w-full items-center justify-center gap-3 rounded-full border-2 border-outline bg-nav px-6 py-4 text-xl font-bold text-surface transition-opacity hover:opacity-70 md:text-2xl"
      href={linkedinUrl}
      rel="noopener noreferrer"
      target="_blank"
    >
      <LinkedInIcon className="h-6 w-6 shrink-0 md:h-7 md:w-7" />
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-page font-sans text-ink">
      <header className="px-4 py-2 md:py-4">
        <nav
          aria-label="Global"
          className="mx-auto flex max-w-285 items-center justify-between rounded-[30px] bg-nav px-4 py-4 md:px-8 md:py-6"
        >
          <a className="flex items-center gap-2" href="#">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand text-sm font-black text-surface">A</span>
            <span className="text-base font-extrabold text-surface md:text-lg">Anton Kravchenko</span>
          </a>
          <div className="hidden items-center gap-4 lg:flex">
            <a className="rounded-full bg-surface px-6 py-2 text-sm font-medium text-nav transition-opacity hover:opacity-80" href="#short-term">Hire me short term</a>
            <a className="rounded-full border border-surface px-6 py-2 text-sm font-medium text-surface transition-colors hover:bg-surface hover:text-nav" href="#long-term">Hire me long term</a>
          </div>
          <a className="text-sm font-medium text-surface lg:hidden" href="#work-with-me">Hire me</a>
        </nav>
      </header>

      <section className="py-8 md:py-20">
        <div className="mx-auto max-w-285 px-4">
          <div className="mb-4 flex items-center gap-3 md:mb-6">
            <Image
              alt="Anton Kravchenko"
              className="h-8 w-8 rounded-full object-cover md:h-12 md:w-12"
              height={48}
              sizes="(max-width: 768px) 32px, 48px"
              src={avatar}
              width={48}
            />
            <p className="text-lg leading-tight text-body-text md:text-[32px]">
              Software engineer — <span className="text-brand">Anton Kravchenko</span>
            </p>
          </div>
          <h1 className="mb-6 max-w-5xl text-[26px] font-extrabold uppercase leading-tight text-ink md:mb-8 md:text-[68px]">
            I build and ship software end to end.
          </h1>
          <p className="mb-6 max-w-4xl text-base leading-relaxed text-body-text md:mb-8 md:text-xl">
            Get focused help with an urgent technical task, or hire me full-time to own your product from definition to release.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <div className="flex-1"><TelegramButton>Hire me short term</TelegramButton></div>
            <div className="flex-1"><LinkedInButton>Hire me long term</LinkedInButton></div>
          </div>
          <section aria-labelledby="technology-stack-heading" className="mt-10 md:mt-16">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted md:text-base" id="technology-stack-heading">
              Technology stack
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {technologyStack.map((area) => (
                <div className="rounded-2xl border border-divider bg-surface p-4" key={area.name}>
                  <h3 className="mb-2.5 text-base font-medium leading-snug text-secondary-text">{area.name}</h3>
                  <ul aria-label={`${area.name} technologies`} className="flex flex-wrap gap-x-3 gap-y-2">
                    {area.technologies.map((technology) => (
                      <li className="flex items-center gap-2" key={technology.name}>
                        <Image alt="" aria-hidden="true" className="h-6 w-6 shrink-0" height={24} src={`/tech/${technology.icon}.svg`} width={24} />
                        <span className="text-lg font-medium leading-snug text-ink md:text-xl">{technology.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>

      <section className="py-10 md:py-14" id="work-with-me">
        <div className="mx-auto max-w-285 px-4">
          <h2 className="mb-8 text-2xl font-extrabold text-ink md:text-[40px]">How to work with me</h2>
          <div className="grid gap-8 md:grid-cols-2 md:gap-10">
            {plans.map((plan) => (
              <Card className="h-full rounded-2xl border border-divider" id={plan.id} key={plan.id}>
                <CardContent className="flex h-full flex-col p-8 md:p-10 lg:p-12">
                  <h3 className="mb-7 text-2xl font-bold md:text-[28px]">{plan.name}</h3>
                  <div className="mb-8 flex items-baseline gap-3">
                    <span className="text-4xl font-extrabold text-outline">{plan.price}</span>
                    <span className="text-sm text-muted">{plan.priceNote}</span>
                  </div>
                  <ul className="mb-10 flex flex-col gap-5">
                    {plan.features.map((feature) => (
                      <li className="flex items-start gap-3" key={feature}>
                        <Check className="mt-1 h-6 w-6 shrink-0 text-secondary-text" />
                        <span
                          className={
                            feature === "Beautiful animations and emotional design"
                              ? "text-lg leading-relaxed text-[#F44E3F] md:text-xl"
                              : "text-lg leading-relaxed text-body-text md:text-xl"
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto">
                    {plan.cta === "short-contact" ? (
                      <TelegramButton>Message on Telegram</TelegramButton>
                    ) : (
                      <LinkedInButton>Hire me on LinkedIn</LinkedInButton>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24">
        <div className="mx-auto max-w-285 px-4">
          <Card className="rounded-4xl border-0 shadow-sm">
            <CardContent className="p-4 md:p-8">
              <h2 className="mb-8 text-2xl font-extrabold md:mb-16 md:text-5xl">FAQ</h2>
              <Accordion className="overflow-hidden" collapsible defaultValue="item-0" type="single">
                {faqs.map(([question, answer], index) => (
                  <AccordionItem className="border-divider" key={question} value={`item-${index}`}>
                    <AccordionTrigger className="px-4 py-4 text-lg font-medium text-ink hover:bg-surface-hover hover:text-ink md:px-6 md:text-[22px]">
                      {question}
                    </AccordionTrigger>
                    <AccordionContent className="px-4 text-base text-body-text md:px-6 md:text-lg">{answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
              <div className="mt-8 flex flex-col gap-3 md:mt-16 sm:flex-row sm:gap-4">
                <div className="flex-1"><TelegramButton>Hire me short term</TelegramButton></div>
                <div className="flex-1"><LinkedInButton>Hire me long term</LinkedInButton></div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="border-t border-divider bg-page text-ink">
        <div className="mx-auto flex max-w-300 items-center justify-between gap-6 px-4 py-16 md:px-8 md:py-24">
          <a className="flex items-center gap-3 md:gap-4" href="#">
            <Image
              alt="Anton Kravchenko"
              className="h-12 w-12 rounded-full object-cover md:h-16 md:w-16"
              height={64}
              src={avatar}
              width={64}
            />
            <strong className="text-xl md:text-2xl">Anton Kravchenko</strong>
          </a>
          <p className="text-sm text-secondary-text md:text-base">Copyright © 2026 - All rights reserved</p>
        </div>
      </footer>
    </main>
  );
}
