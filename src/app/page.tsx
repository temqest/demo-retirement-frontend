"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { FAQ_ITEMS, PROGRAM_PILLARS } from "@/lib/synthetic-data";
import { Navbar } from "@/components/landing/navbar";
import { GetStartedDialog } from "@/components/landing/get-started-dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const [dialogOpen, setDialogOpen] = React.useState(false);

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Navbar onGetStarted={() => setDialogOpen(true)} />

      <main>
        {/* 1. Full-Bleed Real-Photo Hero */}
        <section className="relative overflow-hidden bg-[#0A2225] text-white">
          <Image
            src="/images/hero-couple.jpg"
            alt="A smiling couple enjoying a warm moment outdoors surrounded by tropical greenery"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_22%]"
          />

          {/* Directional editorial scrim for crisp text legibility on left */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A2225]/95 via-[#0A2225]/80 to-[#0A2225]/25 max-lg:bg-gradient-to-b max-lg:from-[#0A2225]/90 max-lg:via-[#0A2225]/75 max-lg:to-[#0A2225]/85"
          />

          <div className="relative z-10 mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24 lg:pb-24 lg:pt-28">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#F0C97A]">
                Oakwood NBO · Employee Financial Wellness
              </p>

              <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-white text-balance sm:text-5xl lg:text-[3.65rem]">
                A calmer way to prepare for life after work.
              </h1>

              <p className="mt-6 text-base leading-relaxed text-[#E3ECEE] sm:text-lg">
                Project Retire helps employees understand where their
                retirement stands today, learn practical financial habits, and
                plan for the years ahead with quiet confidence.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Button
                  type="button"
                  size="lg"
                  onClick={() => setDialogOpen(true)}
                  className="h-12 bg-[#D4952A] px-7 text-sm font-semibold text-[#0D2326] hover:bg-[#C48620]"
                >
                  Start your readiness check
                  <ArrowRight className="size-4" />
                </Button>
                <a
                  href="#about"
                  className="text-sm font-medium text-white underline-offset-4 transition-colors hover:text-[#F0C97A] hover:underline"
                >
                  See how it works
                </a>
              </div>
            </div>
          </div>

          {/* Grounded Trust Strip anchored at bottom of Hero */}
          <div className="relative z-10 border-t border-white/15 bg-[#0A2225]/75 backdrop-blur-md">
            <div className="mx-auto grid max-w-6xl gap-4 px-5 py-4 text-xs sm:grid-cols-3 sm:px-8">
              <div>
                <p className="font-semibold text-white">5-minute readiness check</p>
                <p className="mt-0.5 text-[#C9D8DA]">Plain-language questions, zero spreadsheets</p>
              </div>
              <div>
                <p className="font-semibold text-white">Built for every decade</p>
                <p className="mt-0.5 text-[#C9D8DA]">Guidance from your 20s through your 60s</p>
              </div>
              <div>
                <p className="font-semibold text-white">Private by design</p>
                <p className="mt-0.5 text-[#C9D8DA]">Your personal figures stay strictly yours</p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Why Project Retire — Editorial Photo + Human Story */}
        <section
          id="about"
          className="scroll-mt-24 bg-white py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="order-2 lg:order-1 lg:col-span-6">
                <div className="overflow-hidden rounded-2xl bg-secondary">
                  <Image
                    src="/images/story-morning-table.jpg"
                    alt="An open reflection journal, pen, ceramic vase, and black coffee on a warm oak table"
                    width={1280}
                    height={800}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-6">
                <p className="text-sm font-medium text-primary">
                  Why Project Retire
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium leading-tight tracking-tight text-foreground sm:text-4xl">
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

                <ul className="mt-8 space-y-3.5 border-t border-border pt-6">
                  {[
                    "Plain-language guidance built for everyday employees",
                    "Designed around your career stage, not one-size-fits-all advice",
                    "Completely private—your personal figures stay yours",
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm font-medium text-foreground"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                        <Check className="size-3.5" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 3. What Project Retire Offers — Clean 3-Pillar Showcase */}
        <section
          id="programs"
          className="scroll-mt-24 border-t border-border bg-secondary py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-primary">
                Inside the program
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                Three simple ways to build lasting readiness
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                No cluttered dashboards or overwhelming spreadsheets—just clear
                tools and practical financial education you can use at your own
                pace.
              </p>
            </div>

            <div className="mt-14 grid gap-10 lg:grid-cols-3 lg:gap-12">
              {PROGRAM_PILLARS.map((pillar) => (
                <article
                  key={pillar.title}
                  className="border-t-2 border-primary/25 pt-6"
                >
                  <p className="text-xs font-medium text-[#9A6812]">
                    {pillar.highlight}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Concise Employee FAQ */}
        <section
          id="faq"
          className="scroll-mt-24 border-t border-border bg-white py-20 sm:py-24"
        >
          <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground">
                Common questions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Everything you should know before starting your retirement
                readiness check.
              </p>
            </div>

            <div className="lg:col-span-8">
              <Accordion
                type="single"
                collapsible
                defaultValue={FAQ_ITEMS[0].id}
                className="border-t border-border"
              >
                {FAQ_ITEMS.map((item) => (
                  <AccordionItem key={item.id} value={item.id}>
                    <AccordionTrigger className="py-5 text-base font-medium">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* 5. High-Contrast Closing CTA Band */}
        <section className="bg-[#0D3B40] py-20 text-white sm:py-24">
          <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
            <h2 className="font-serif text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              Take your first step toward a confident retirement.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#D2E2E4]">
              Five quiet minutes today can bring years of clarity. Start your
              private readiness check whenever you’re ready.
            </p>
            <div className="mt-8">
              <Button
                type="button"
                size="lg"
                onClick={() => setDialogOpen(true)}
                className="h-12 bg-[#D4952A] px-8 text-sm font-semibold text-[#0D2326] hover:bg-[#C48620]"
              >
                Start your readiness check
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-white py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-8">
          <p className="font-medium text-foreground">
            Project Retire · Emperor City Unit, Oakwood NBO
          </p>
          <p>
            Employee financial wellness prototype using synthetic data only.
          </p>
        </div>
      </footer>

      <GetStartedDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
