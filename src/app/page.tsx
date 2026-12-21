"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight, Clock, Compass, Lock } from "lucide-react";
import { Navbar } from "@/components/landing/navbar";
import { LandingFooter, LowerSections } from "@/components/landing/lower-sections";
import { GetStartedDialog } from "@/components/landing/get-started-dialog";
import { Button } from "@/components/ui/button";

const HERO_TRUST_POINTS = [
  {
    icon: Clock,
    title: "5-minute readiness check",
    shortTitle: "5-min check",
    detail: "Plain-language questions, zero spreadsheets",
  },
  {
    icon: Compass,
    title: "Built for every decade",
    shortTitle: "Every decade",
    detail: "Guidance from your 20s through your 60s",
  },
  {
    icon: Lock,
    title: "Private by design",
    shortTitle: "Strictly private",
    detail: "Your personal figures stay strictly yours",
  },
];

export default function HomePage() {
  const [dialogOpen, setDialogOpen] = React.useState(false);

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Navbar onGetStarted={() => setDialogOpen(true)} />

      <main>
        {/* 1. Full-Bleed Real-Photo Hero */}
        <section className="relative flex min-h-[92svh] flex-col justify-between overflow-hidden bg-[#0A2225] text-white sm:min-h-[100svh]">
          <Image
            src="/images/hero-couple.jpg"
            alt="A smiling couple enjoying a warm moment outdoors surrounded by tropical greenery"
            fill
            priority
            sizes="100vw"
            className="animate-hero-settle object-cover object-[64%_16%] lg:object-[72%_22%]"
          />

          {/* Directional editorial scrim: bottom-weighted on mobile so subjects breathe at top, left-weighted on desktop */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#071A1D] via-[#0A2225]/82 via-50% to-[#0A2225]/25 lg:bg-gradient-to-r lg:from-[#0A2225]/95 lg:via-[#0A2225]/80 lg:to-[#0A2225]/25"
          />

          {/* Subtle top scrim for transparent navbar legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0A2225]/65 to-transparent sm:h-32"
          />

          <div className="relative z-10 flex flex-1 items-end lg:items-center">
            <div className="mx-auto w-full max-w-6xl px-5 pb-6 pt-44 sm:px-8 sm:pb-14 sm:pt-36 lg:pb-20 lg:pt-36">
              <div className="max-w-xl">
                <p
                  style={{ animationDelay: "60ms" }}
                  className="animate-editorial-enter text-xs font-semibold uppercase tracking-[0.14em] text-[#F0C97A] sm:text-sm sm:normal-case sm:tracking-normal sm:font-medium"
                >
                  Employee Financial Wellness
                </p>

                <h1
                  style={{ animationDelay: "140ms" }}
                  className="animate-editorial-enter mt-3 font-serif text-[2.2rem] font-medium leading-[1.08] tracking-tight text-white text-balance sm:mt-4 sm:text-5xl lg:text-[3.65rem]"
                >
                  A calmer way to prepare for life after work.
                </h1>

                <p
                  style={{ animationDelay: "220ms" }}
                  className="animate-editorial-enter mt-4 text-[15px] leading-relaxed text-[#E3ECEE] sm:mt-6 sm:text-lg"
                >
                  Project Retire helps employees understand where their
                  retirement stands today, learn practical financial habits, and
                  plan for the years ahead with quiet confidence.
                </p>

                <div
                  style={{ animationDelay: "300ms" }}
                  className="animate-editorial-enter mt-7 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6"
                >
                  <Button
                    type="button"
                    size="lg"
                    onClick={() => setDialogOpen(true)}
                    className="group h-12 w-full justify-center bg-[#D4952A] px-7 text-sm font-semibold text-[#0D2326] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#C48620] active:scale-[0.98] sm:w-auto"
                  >
                    Start your readiness check
                    <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
                  </Button>
                  <a
                    href="#about"
                    className="relative inline-flex min-h-11 items-center justify-center py-1 text-sm font-medium text-white/90 transition-colors duration-200 hover:text-[#F0C97A] sm:min-h-0 sm:justify-start after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#F0C97A] after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] sm:hover:after:scale-x-100"
                  >
                    See how it works
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Grounded editorial trust strip: compact scannable bar on mobile, 3-column divided strip on sm+ */}
          <div
            style={{ animationDelay: "380ms" }}
            className="animate-editorial-enter relative z-10 bg-gradient-to-t from-[#071A1D] via-[#0A2225]/92 to-transparent pb-6 pt-5 sm:pb-9 sm:pt-14"
          >
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              {/* Mobile compact horizontal proof pills */}
              <div className="border-t border-white/15 pt-4 sm:hidden">
                <div className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5">
                  {HERO_TRUST_POINTS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 backdrop-blur-xs"
                      >
                        <Icon
                          className="size-3.5 shrink-0 text-[#F0C97A]"
                          aria-hidden="true"
                        />
                        <span className="text-xs font-medium text-white/95">
                          {item.shortTitle}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tablet & Desktop 3-column editorial trust strip */}
              <div className="hidden border-t border-white/15 pt-6 sm:grid sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/12">
                {HERO_TRUST_POINTS.map((item, idx) => (
                  <div
                    key={item.title}
                    className={
                      idx === 0
                        ? "sm:pr-8"
                        : idx === 1
                          ? "sm:px-8"
                          : "sm:pl-8"
                    }
                  >
                    <p className="text-sm font-medium tracking-tight text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-[#BFD1D3]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <LowerSections onGetStarted={() => setDialogOpen(true)} />
      </main>

      <LandingFooter />

      <GetStartedDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
