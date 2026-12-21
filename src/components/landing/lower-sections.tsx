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

const PROGRAM_SHORT_LABELS = ["Readiness", "Planning", "Learning"];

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
    <Reveal
      delay={index * 95}
      className="h-full w-[84vw] max-w-[340px] shrink-0 snap-center lg:w-auto lg:max-w-none"
    >
      <article
        onMouseMove={handleMouseMove}
        className="card-sheen group relative flex h-full flex-col overflow-hidden rounded-xl border border-border/90 bg-white p-6 shadow-[0_1px_2px_rgba(10,34,37,0.03)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_18px_36px_-20px_rgba(10,34,37,0.18)] sm:p-8"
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

        <div className="relative z-10 flex items-center justify-between gap-2.5">
          <span className="font-mono text-xs font-medium tracking-wider text-primary/70">
            STEP {pillar.step}
          </span>
          <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-medium text-accent-foreground sm:text-xs">
            {pillar.highlight}
          </span>
        </div>

        <h3 className="relative z-10 mt-5 font-serif text-xl font-medium tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary sm:mt-6 sm:text-2xl">
          {pillar.title}
        </h3>

        <p className="relative z-10 mt-2.5 text-sm leading-relaxed text-muted-foreground sm:mt-3">
          {pillar.description}
        </p>

        <div className="relative z-10 mt-auto pt-5 sm:pt-6">
          <div className="border-t border-border/80 pt-4 sm:pt-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              What you get
            </p>
            <ul className="mt-2.5 space-y-2 sm:mt-3 sm:space-y-2.5">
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
  const [activeProgramIdx, setActiveProgramIdx] = React.useState(0);
  const programRailRef = React.useRef<HTMLDivElement>(null);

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

  const handleProgramScroll = () => {
    const rail = programRailRef.current;
    if (!rail) return;
    const railCenter = rail.scrollLeft + rail.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;
    Array.from(rail.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const elCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(elCenter - railCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });
    setActiveProgramIdx(closestIdx);
  };

  const scrollToProgram = (index: number) => {
    setActiveProgramIdx(index);
    const rail = programRailRef.current;
    if (!rail) return;
    const target = rail.children[index] as HTMLElement | undefined;
    target?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  return (
    <>
      {/* 2. Why Project Retire — Editorial Photo + Human Story */}
      <section
        id="about"
        className="scroll-mt-20 bg-white py-14 sm:scroll-mt-24 sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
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
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] sm:aspect-[16/11]"
                  />
                  {/* Subtle bottom gradient for caption legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A2225]/70 via-[#0A2225]/25 to-transparent sm:h-28"
                  />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#0A2225]/82 px-3.5 py-2.5 text-white backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:px-4 sm:py-3">
                    <div>
                      <p className="text-[11px] font-semibold tracking-wide text-[#F0C97A] sm:text-xs">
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
                <h2 className="mt-2.5 font-serif text-[1.75rem] font-medium leading-[1.15] tracking-tight text-foreground text-balance sm:mt-3 sm:text-4xl lg:text-[2.6rem]">
                  Retirement planning shouldn’t feel intimidating or rushed.
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground sm:mt-5 sm:text-base">
                  Most working professionals want to prepare well for their
                  future, yet put it off because financial advice often feels
                  complicated, impersonal, or tied to a sales pitch.
                </p>
                <p className="mt-3.5 text-[15px] leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
                  Project Retire gives you a straightforward starting point—so
                  you can see what matters now, take manageable steps, and
                  revisit your plan as your career grows.
                </p>
              </Reveal>

              <Reveal
                variant="line"
                delay={100}
                className="my-6 h-px bg-border sm:my-8"
              />

              <ul className="space-y-3 sm:space-y-3.5">
                {ABOUT_TAKEAWAYS.map((point, index) => (
                  <li key={point}>
                    <Reveal
                      delay={130 + index * 75}
                      className="flex items-start gap-3 text-sm font-medium text-foreground sm:gap-3.5"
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

      {/* 3. Inside the Program — Swipeable Step Deck on Mobile, 3-Column Grid on Desktop */}
      <section
        id="programs"
        className="scroll-mt-20 border-t border-border bg-secondary py-14 sm:scroll-mt-24 sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-end gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Inside the program
              </p>
              <h2 className="mt-2.5 font-serif text-[1.75rem] font-medium leading-[1.15] tracking-tight text-foreground text-balance sm:mt-3 sm:text-4xl">
                Three clear steps to build lasting readiness.
              </h2>
            </Reveal>

            <Reveal delay={90} className="lg:col-span-5">
              <p className="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                No cluttered dashboards or overwhelming spreadsheets—just a
                calm sequence of tools and practical education you can use at
                your own pace.
              </p>
            </Reveal>
          </div>

          {/* Mobile & Tablet Step Jump Bar (replaces endless vertical card stacking) */}
          <div
            role="tablist"
            aria-label="Program steps"
            className="mt-6 grid grid-cols-3 gap-1.5 rounded-xl border border-border bg-white/80 p-1 lg:hidden"
          >
            {PROGRAM_PILLARS.map((pillar, idx) => {
              const isActive = activeProgramIdx === idx;
              return (
                <button
                  key={pillar.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => scrollToProgram(idx)}
                  className={cn(
                    "flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold transition-all duration-200",
                    isActive
                      ? "bg-[#0D3B40] text-white shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[11px]",
                      isActive ? "text-[#F0C97A]" : "text-primary/60"
                    )}
                  >
                    {pillar.step}
                  </span>
                  <span className="truncate">{PROGRAM_SHORT_LABELS[idx]}</span>
                </button>
              );
            })}
          </div>

          {/* Horizontal snap-scroll rail on < lg, 3-column grid on lg+ */}
          <div
            ref={programRailRef}
            onScroll={handleProgramScroll}
            className="no-scrollbar -mx-5 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-14 lg:grid lg:grid-cols-3 lg:gap-7 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {PROGRAM_PILLARS.map((pillar, index) => (
              <ProgramCard key={pillar.title} pillar={pillar} index={index} />
            ))}
          </div>

          <p className="mt-3 text-center text-xs text-muted-foreground lg:hidden">
            Swipe or tap a step above to explore all three stages
          </p>
        </div>
      </section>

      {/* 4. Guidance for Every Decade — Interactive Career-Stage Showcase */}
      <section
        id="stages"
        className="scroll-mt-20 border-t border-border bg-white py-14 sm:scroll-mt-24 sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Built for every decade
            </p>
            <h2 className="mt-2.5 font-serif text-[1.75rem] font-medium leading-[1.15] tracking-tight text-foreground text-balance sm:mt-3 sm:text-4xl">
              Practical guidance that meets you where you are.
            </h2>
            <p className="mt-3.5 text-[15px] leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
              Retirement priorities shift as life evolves. Explore what matters
              most in your current decade.
            </p>
          </Reveal>

          <Reveal delay={80} className="mt-7 sm:mt-10">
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

              {/* Stage Selector Bar: 3-column segmented control on mobile, inline tabs on sm+ */}
              <div className="relative z-10 border-b border-white/12 p-3 sm:px-8 sm:py-5">
                <div
                  role="tablist"
                  aria-label="Career stages by decade"
                  className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:gap-2.5"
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
                          "min-h-12 cursor-pointer rounded-lg px-2 py-2 text-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0C97A] sm:min-h-11 sm:px-4 sm:text-left",
                          isActive
                            ? "bg-[#D4952A] text-[#0A2225] shadow-sm"
                            : "bg-white/[0.06] text-white/80 hover:bg-white/[0.1] hover:text-white"
                        )}
                      >
                        <span className="block text-[13px] font-semibold leading-none sm:text-sm">
                          {stage.decade}
                        </span>
                        <span
                          className={cn(
                            "mt-1 block truncate text-[10px] font-medium leading-none sm:text-[11px]",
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

              {/* Active Stage Panel: Mobile order = Intro -> Priorities -> Reassurance/CTA; Desktop = 2 columns */}
              <div
                key={activeStage.id}
                id={`stage-panel-${activeStage.id}`}
                role="tabpanel"
                aria-labelledby={`stage-tab-${activeStage.id}`}
                className="animate-stage-enter relative z-10 grid gap-6 p-5 sm:gap-8 sm:p-10 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-8 lg:p-12"
              >
                {/* 1. Stage Intro */}
                <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F0C97A]">
                    {activeStage.decade} · {activeStage.label}
                  </p>
                  <h3 className="mt-2.5 font-serif text-2xl font-medium leading-snug tracking-tight text-white sm:mt-3 sm:text-3xl">
                    {activeStage.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#D2E2E4] sm:mt-4 sm:text-base">
                    {activeStage.summary}
                  </p>
                </div>

                {/* 2. Priorities — compact hairline-divided panel on mobile, spacious cards on sm+ */}
                <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#BFD1D3]">
                    What to focus on now
                  </p>
                  <div className="mt-3 divide-y divide-white/10 rounded-xl border border-white/10 bg-white/[0.04] sm:mt-4 sm:space-y-3.5 sm:divide-y-0 sm:rounded-none sm:border-0 sm:bg-transparent">
                    {activeStage.priorities.map((item, idx) => (
                      <div
                        key={item.label}
                        className="p-4 transition-colors duration-300 sm:rounded-xl sm:border sm:border-white/10 sm:bg-white/[0.04] sm:p-5 sm:hover:border-[#F0C97A]/35 sm:hover:bg-white/[0.06]"
                      >
                        <div className="flex items-start gap-3 sm:gap-4">
                          <span className="mt-0.5 font-mono text-xs font-medium text-[#F0C97A]">
                            0{idx + 1}
                          </span>
                          <div>
                            <h4 className="text-sm font-semibold tracking-tight text-white sm:text-base">
                              {item.label}
                            </h4>
                            <p className="mt-1 text-[13px] leading-relaxed text-[#BFD1D3] sm:mt-1.5 sm:text-sm">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Reassurance & CTA — naturally last on mobile, bottom-left on desktop */}
                <div className="border-t border-white/12 pt-5 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-end lg:pt-6">
                  <p className="text-xs leading-relaxed text-[#BFD1D3]">
                    {activeStage.reassurance}
                  </p>
                  <div className="mt-4 sm:mt-5">
                    <Button
                      type="button"
                      onClick={onGetStarted}
                      className="group h-11 w-full justify-center bg-[#D4952A] px-6 text-sm font-semibold text-[#0A2225] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#C48620] active:scale-[0.98] sm:w-auto"
                    >
                      Check your readiness
                      <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Concise Employee FAQ — Mobile order: Heading -> Accordion -> Nudge Card */}
      <section
        id="faq"
        className="scroll-mt-20 border-t border-border bg-secondary/60 py-14 sm:scroll-mt-24 sm:py-24"
      >
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:gap-8 sm:px-8 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-8">
          <Reveal className="lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Questions & privacy
            </p>
            <h2 className="mt-2.5 font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:mt-3 sm:text-4xl">
              Common questions
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:mt-3">
              Everything you should know before starting your retirement
              readiness check.
            </p>
          </Reveal>

          <Reveal
            delay={100}
            className="lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1"
          >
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

          <Reveal
            delay={120}
            className="lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:self-start"
          >
            <div className="rounded-xl border border-border bg-white p-5">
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
                className="group mt-3.5 inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-[#9A6812] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Start your readiness check
                <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. High-Contrast Atmospheric Closing CTA Band */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0D3B40] to-[#082226] py-14 text-white sm:py-24">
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
          <div className="rounded-2xl border border-white/12 bg-white/[0.03] px-5 py-9 text-center backdrop-blur-xs sm:px-12 sm:py-16">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F0C97A]">
                Start at your own pace
              </p>
              <h2 className="mx-auto mt-3 max-w-2xl font-serif text-[1.75rem] font-medium leading-[1.12] tracking-tight text-white text-balance sm:mt-4 sm:text-4xl lg:text-[2.75rem]">
                Take your first step toward a calmer, confident retirement.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-[#D2E2E4] sm:mt-5 sm:text-base">
                Five quiet minutes today can bring years of clarity. Start your
                private readiness check whenever you’re ready.
              </p>
            </Reveal>

            <Reveal
              delay={100}
              className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5"
            >
              <Button
                type="button"
                size="lg"
                onClick={onGetStarted}
                className="group h-12 w-full justify-center bg-[#D4952A] px-8 text-sm font-semibold text-[#0A2225] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#C48620] active:scale-[0.98] sm:w-auto"
              >
                Start your readiness check
                <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
              </Button>
              <Link
                href="/sign-in"
                className="relative inline-flex min-h-11 items-center justify-center py-1 text-sm font-medium text-white/90 transition-colors duration-200 hover:text-[#F0C97A] after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-[#F0C97A] after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] sm:hover:after:scale-x-100"
              >
                Sign in to workspace
              </Link>
            </Reveal>

            <Reveal delay={180}>
              <div className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-x-5 gap-y-2.5 border-t border-white/12 pt-6 text-xs text-[#BFD1D3] sm:mt-10 sm:grid sm:grid-cols-3 sm:gap-4 sm:pt-7">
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
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-start md:gap-8">
          <div className="max-w-sm">
            <a
              href="#top"
              className="inline-block font-serif text-xl font-medium tracking-tight text-foreground"
            >
              Project Retire
            </a>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:mt-2.5">
              Calm, practical financial education and retirement readiness
              built for working professionals at every stage of their career.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm font-medium text-muted-foreground sm:flex sm:flex-wrap sm:items-center sm:gap-x-7 sm:gap-y-3"
          >
            <a
              href="#about"
              className="inline-flex min-h-10 items-center transition-colors hover:text-foreground sm:min-h-0"
            >
              Why Project Retire
            </a>
            <a
              href="#programs"
              className="inline-flex min-h-10 items-center transition-colors hover:text-foreground sm:min-h-0"
            >
              Programs
            </a>
            <a
              href="#stages"
              className="inline-flex min-h-10 items-center transition-colors hover:text-foreground sm:min-h-0"
            >
              By Decade
            </a>
            <a
              href="#faq"
              className="inline-flex min-h-10 items-center transition-colors hover:text-foreground sm:min-h-0"
            >
              FAQ
            </a>
            <Link
              href="/sign-in"
              className="inline-flex min-h-10 items-center text-primary transition-colors hover:text-[#9A6812] sm:min-h-0"
            >
              Sign in
            </Link>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-border pt-5 text-xs text-muted-foreground sm:mt-10 sm:flex-row sm:items-center sm:gap-4 sm:pt-6">
          <p>
            Employee financial wellness prototype using synthetic data only.
          </p>
          <a
            href="#top"
            className="inline-flex min-h-10 items-center gap-1.5 font-medium text-foreground/80 transition-colors hover:text-primary sm:min-h-0"
          >
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
