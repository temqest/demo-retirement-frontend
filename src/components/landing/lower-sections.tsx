"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUp, Check, Lock, Clock, ShieldCheck } from "lucide-react";
import {
  CAREER_STAGES,
  FAQ_ITEMS,
  PROGRAM_PILLARS,
  type ProgramPillar,
} from "@/lib/synthetic-data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

interface LowerSectionsProps {
  onGetStarted: () => void;
}

const ABOUT_TAKEAWAYS = [
  "Plain-language guidance built for everyday employees",
  "Designed around your career stage, not one-size-fits-all advice",
  "Completely private—your personal figures stay strictly yours",
];

function ProgramCard({
  pillar,
  index,
}: {
  pillar: ProgramPillar;
  index: number;
}) {
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <Reveal delay={index * 95} className="h-full">
      <article
        onMouseMove={handleMouseMove}
        className="card-sheen group relative flex h-full flex-col overflow-hidden rounded-xl border border-border/90 bg-white p-7 shadow-[0_1px_2px_rgba(10,34,37,0.03)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_18px_36px_-20px_rgba(10,34,37,0.18)] sm:p-8"
      >
        {/* Top base hairline + animated amber sweep on hover */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-primary/12"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#D4952A] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
        />

        <div className="relative z-10 flex items-center justify-between gap-3">
          <span className="font-mono text-xs font-medium tracking-wider text-primary/70">
            STEP {pillar.step}
          </span>
          <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
            {pillar.highlight}
          </span>
        </div>

        <h3 className="relative z-10 mt-6 font-serif text-2xl font-medium tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary">
          {pillar.title}
        </h3>

        <p className="relative z-10 mt-3 text-sm leading-relaxed text-muted-foreground">
          {pillar.description}
        </p>

        <div className="relative z-10 mt-auto pt-6">
          <div className="border-t border-border/80 pt-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              What you get
            </p>
            <ul className="mt-3 space-y-2.5">
              {pillar.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-[13px] leading-snug text-foreground/90"
                >
                  <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/8 text-primary">
                    <Check className="size-2.5 stroke-[2.5]" />
                  </span>
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function LowerSections({ onGetStarted }: LowerSectionsProps) {
  const [activeStageId, setActiveStageId] = React.useState(CAREER_STAGES[0].id);
  const activeStage =
    CAREER_STAGES.find((stage) => stage.id === activeStageId) ??
    CAREER_STAGES[0];

  const handleStageKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const nextIndex =
      e.key === "ArrowRight"
        ? (index + 1) % CAREER_STAGES.length
        : (index - 1 + CAREER_STAGES.length) % CAREER_STAGES.length;
    setActiveStageId(CAREER_STAGES[nextIndex].id);
  };

  return (
    <>
      {/* 2. Why Project Retire — Editorial Photo + Human Story */}
      <section
        id="about"
        className="scroll-mt-24 bg-white py-20 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal variant="scale" className="order-2 lg:order-1 lg:col-span-6">
              <div className="relative">
                {/* Subtle architectural offset frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 -left-3 hidden h-full w-full rounded-2xl border border-primary/12 sm:block"
                />
                <div className="group relative overflow-hidden rounded-2xl bg-secondary shadow-[0_20px_48px_-28px_rgba(10,34,37,0.28)]">
                  <Image
                    src="/images/story-morning-table.jpg"
                    alt="An open reflection journal, pen, ceramic vase, and black coffee on a warm oak table"
                    width={1280}
                    height={800}
                    className="aspect-[16/11] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                  {/* Subtle bottom gradient for caption legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A2225]/70 via-[#0A2225]/25 to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#0A2225]/80 px-4 py-3 text-white backdrop-blur-md">
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-[#F0C97A]">
                        Quiet clarity
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-white/90">
                        Built for everyday workdays—not dense financial jargon.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Why Project Retire
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.15] tracking-tight text-foreground text-balance sm:text-4xl lg:text-[2.6rem]">
                  Retirement planning shouldn’t feel intimidating or rushed.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                  Most working professionals want to prepare well for their
                  future, yet put it off because financial advice often feels
                  complicated, impersonal, or tied to a sales pitch.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  Project Retire gives you a straightforward starting point—so
                  you can see what matters now, take manageable steps, and
                  revisit your plan as your career grows.
                </p>
              </Reveal>

              <Reveal variant="line" delay={100} className="my-8 h-px bg-border" />

              <ul className="space-y-3.5">
                {ABOUT_TAKEAWAYS.map((point, index) => (
                  <li key={point}>
                    <Reveal
                      delay={130 + index * 75}
                      className="flex items-start gap-3.5 text-sm font-medium text-foreground"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                        <Check className="size-3.5 stroke-[2.25]" />
                      </span>
                      <span className="leading-snug">{point}</span>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Inside the Program — Sequential 3-Step Showcase */}
      <section
        id="programs"
        className="scroll-mt-24 border-t border-border bg-secondary py-20 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Inside the program
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.15] tracking-tight text-foreground text-balance sm:text-4xl">
                Three clear steps to build lasting readiness.
              </h2>
            </Reveal>

            <Reveal delay={90} className="lg:col-span-5">
              <p className="text-base leading-relaxed text-muted-foreground">
                No cluttered dashboards or overwhelming spreadsheets—just a
                calm sequence of tools and practical education you can use at
                your own pace.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:gap-7">
            {PROGRAM_PILLARS.map((pillar, index) => (
              <ProgramCard key={pillar.title} pillar={pillar} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Guidance for Every Decade — Interactive Career-Stage Showcase */}
      <section
        id="stages"
        className="scroll-mt-24 border-t border-border bg-white py-20 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Built for every decade
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.15] tracking-tight text-foreground text-balance sm:text-4xl">
              Practical guidance that meets you where you are.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Retirement priorities shift as life evolves. Explore what matters
              most in your current decade.
            </p>
          </Reveal>

          <Reveal delay={80} className="mt-10">
            <div className="relative overflow-hidden rounded-2xl bg-[#0A2225] text-white shadow-[0_24px_56px_-28px_rgba(10,34,37,0.55)]">
              {/* Subtle ambient radial depth inside the showcase */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-[radial-gradient(circle,rgba(212,149,42,0.16),transparent_68%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 -left-20 size-96 rounded-full bg-[radial-gradient(circle,rgba(31,115,123,0.22),transparent_70%)]"
              />

              {/* Stage Selector Bar */}
              <div className="relative z-10 border-b border-white/12 px-5 py-4 sm:px-8 sm:py-5">
                <div
                  role="tablist"
                  aria-label="Career stages by decade"
                  className="flex flex-wrap gap-2.5"
                >
                  {CAREER_STAGES.map((stage, index) => {
                    const isActive = stage.id === activeStage.id;
                    return (
                      <button
                        key={stage.id}
                        id={`stage-tab-${stage.id}`}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls={`stage-panel-${stage.id}`}
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => setActiveStageId(stage.id)}
                        onKeyDown={(e) => handleStageKeyDown(e, index)}
                        className={cn(
                          "min-h-11 cursor-pointer rounded-lg px-4 py-2 text-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0C97A]",
                          isActive
                            ? "bg-[#D4952A] text-[#0A2225] shadow-sm"
                            : "bg-white/[0.05] text-white/80 hover:bg-white/[0.1] hover:text-white"
                        )}
                      >
                        <span className="block text-sm font-semibold leading-none">
                          {stage.decade}
                        </span>
                        <span
                          className={cn(
                            "mt-1 block text-[11px] font-medium leading-none",
                            isActive ? "text-[#0A2225]/80" : "text-[#BFD1D3]"
                          )}
                        >
                          {stage.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Stage Panel */}
              <div
                key={activeStage.id}
                id={`stage-panel-${activeStage.id}`}
                role="tabpanel"
                aria-labelledby={`stage-tab-${activeStage.id}`}
                className="animate-stage-enter relative z-10 grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12"
              >
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F0C97A]">
                      {activeStage.decade} · {activeStage.label}
                    </p>
                    <h3 className="mt-3 font-serif text-2xl font-medium leading-snug tracking-tight text-white sm:text-3xl">
                      {activeStage.headline}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#D2E2E4] sm:text-base">
                      {activeStage.summary}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-white/12 pt-6">
                    <p className="text-xs leading-relaxed text-[#BFD1D3]">
                      {activeStage.reassurance}
                    </p>
                    <div className="mt-5">
                      <Button
                        type="button"
                        onClick={onGetStarted}
                        className="group h-11 bg-[#D4952A] px-6 text-sm font-semibold text-[#0A2225] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#C48620] active:scale-[0.98]"
                      >
                        Check your readiness
                        <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#BFD1D3]">
                    What to focus on now
                  </p>
                  <div className="mt-4 space-y-3.5">
                    {activeStage.priorities.map((item, idx) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-white/10 bg-white/[0.04] p-5 transition-colors duration-300 hover:border-[#F0C97A]/35 hover:bg-white/[0.06]"
                      >
                        <div className="flex items-start gap-4">
                          <span className="mt-0.5 font-mono text-xs font-medium text-[#F0C97A]">
                            0{idx + 1}
                          </span>
                          <div>
                            <h4 className="text-sm font-semibold tracking-tight text-white sm:text-base">
                              {item.label}
                            </h4>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#BFD1D3]">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Concise Employee FAQ */}
      <section
        id="faq"
        className="scroll-mt-24 border-t border-border bg-secondary/60 py-20 sm:py-28"
      >
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Questions & privacy
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Common questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Everything you should know before starting your retirement
              readiness check.
            </p>

            <div className="mt-8 rounded-xl border border-border bg-white p-5">
              <p className="text-sm font-medium text-foreground">
                Prefer to see it firsthand?
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                The readiness check takes five minutes and requires zero
                financial documents.
              </p>
              <button
                type="button"
                onClick={onGetStarted}
                className="group mt-4 inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-[#9A6812] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Start your readiness check
                <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
              </button>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-8">
            <div className="overflow-hidden rounded-xl border border-border bg-white shadow-[0_1px_2px_rgba(10,34,37,0.03)]">
              <Accordion
                type="single"
                collapsible
                defaultValue={FAQ_ITEMS[0].id}
              >
                {FAQ_ITEMS.map((item) => (
                  <AccordionItem key={item.id} value={item.id}>
                    <AccordionTrigger>{item.question}</AccordionTrigger>
                    <AccordionContent>{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. High-Contrast Atmospheric Closing CTA Band */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0D3B40] to-[#082226] py-20 text-white sm:py-28">
        {/* Subtle ambient radial depth */}
        <div
          aria-hidden="true"
          className="animate-ambient-drift pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(212,149,42,0.2),transparent_68%)]"
        />
        <div
          aria-hidden="true"
          className="animate-ambient-drift pointer-events-none absolute -bottom-28 -left-24 size-[26rem] rounded-full bg-[radial-gradient(circle,rgba(31,115,123,0.28),transparent_70%)]"
          style={{ animationDelay: "-5s" }}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
          <div className="rounded-2xl border border-white/12 bg-white/[0.03] px-6 py-12 text-center backdrop-blur-xs sm:px-12 sm:py-16">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F0C97A]">
                Start at your own pace
              </p>
              <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl font-medium leading-[1.12] tracking-tight text-white text-balance sm:text-4xl lg:text-[2.75rem]">
                Take your first step toward a calmer, confident retirement.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#D2E2E4]">
                Five quiet minutes today can bring years of clarity. Start your
                private readiness check whenever you’re ready.
              </p>
            </Reveal>

            <Reveal
              delay={100}
              className="mt-9 flex flex-wrap items-center justify-center gap-5"
            >
              <Button
                type="button"
                size="lg"
                onClick={onGetStarted}
                className="group h-12 bg-[#D4952A] px-8 text-sm font-semibold text-[#0A2225] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#C48620] active:scale-[0.98]"
              >
                Start your readiness check
                <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
              </Button>
              <Link
                href="/sign-in"
                className="relative inline-flex min-h-11 items-center py-1 text-sm font-medium text-white/90 transition-colors duration-200 hover:text-[#F0C97A] after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-[#F0C97A] after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:after:scale-x-100"
              >
                Sign in to workspace
              </Link>
            </Reveal>

            <Reveal delay={180}>
              <div className="mx-auto mt-10 grid max-w-2xl gap-4 border-t border-white/12 pt-7 text-xs text-[#BFD1D3] sm:grid-cols-3">
                <div className="flex items-center justify-center gap-2">
                  <Clock className="size-3.5 text-[#F0C97A]" aria-hidden="true" />
                  <span>5-minute readiness check</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Lock className="size-3.5 text-[#F0C97A]" aria-hidden="true" />
                  <span>Strictly private answers</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <ShieldCheck
                    className="size-3.5 text-[#F0C97A]"
                    aria-hidden="true"
                  />
                  <span>Education first, zero sales pitch</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

export function LandingFooter() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <a
              href="#top"
              className="inline-block font-serif text-xl font-medium tracking-tight text-foreground"
            >
              Project Retire
            </a>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              Calm, practical financial education and retirement readiness
              built for working professionals at every stage of their career.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-muted-foreground"
          >
            <a
              href="#about"
              className="transition-colors hover:text-foreground"
            >
              Why Project Retire
            </a>
            <a
              href="#programs"
              className="transition-colors hover:text-foreground"
            >
              Programs
            </a>
            <a
              href="#stages"
              className="transition-colors hover:text-foreground"
            >
              By Decade
            </a>
            <a href="#faq" className="transition-colors hover:text-foreground">
              FAQ
            </a>
            <Link
              href="/sign-in"
              className="text-primary transition-colors hover:text-[#9A6812]"
            >
              Sign in
            </Link>
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            Employee financial wellness prototype using synthetic data only.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-medium text-foreground/80 transition-colors hover:text-primary"
          >
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
