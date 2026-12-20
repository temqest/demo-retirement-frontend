"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/landing/navbar";
import { LandingFooter, LowerSections } from "@/components/landing/lower-sections";
import { GetStartedDialog } from "@/components/landing/get-started-dialog";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const [dialogOpen, setDialogOpen] = React.useState(false);

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Navbar onGetStarted={() => setDialogOpen(true)} />

      <main>
        {/* 1. Full-Bleed Real-Photo Hero */}
        <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0A2225] text-white">
          <Image
            src="/images/hero-couple.jpg"
            alt="A smiling couple enjoying a warm moment outdoors surrounded by tropical greenery"
            fill
            priority
            sizes="100vw"
            className="animate-hero-settle object-cover object-[72%_22%]"
          />

          {/* Directional editorial scrim for crisp text legibility on left */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A2225]/95 via-[#0A2225]/80 to-[#0A2225]/25 max-lg:bg-gradient-to-b max-lg:from-[#0A2225]/90 max-lg:via-[#0A2225]/75 max-lg:to-[#0A2225]/85"
          />

          {/* Subtle top scrim for transparent navbar legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0A2225]/65 to-transparent"
          />

          <div className="relative z-10 flex flex-1 items-center">
            <div className="mx-auto w-full max-w-6xl px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-36">
              <div className="max-w-xl">
                <p
                  style={{ animationDelay: "60ms" }}
                  className="animate-editorial-enter text-sm font-medium text-[#F0C97A]"
                >
                  Employee Financial Wellness
                </p>

                <h1
                  style={{ animationDelay: "140ms" }}
                  className="animate-editorial-enter mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-white text-balance sm:text-5xl lg:text-[3.65rem]"
                >
                  A calmer way to prepare for life after work.
                </h1>

                <p
                  style={{ animationDelay: "220ms" }}
                  className="animate-editorial-enter mt-6 text-base leading-relaxed text-[#E3ECEE] sm:text-lg"
                >
                  Project Retire helps employees understand where their
                  retirement stands today, learn practical financial habits, and
                  plan for the years ahead with quiet confidence.
                </p>

                <div
                  style={{ animationDelay: "300ms" }}
                  className="animate-editorial-enter mt-9 flex flex-wrap items-center gap-6"
                >
                  <Button
                    type="button"
                    size="lg"
                    onClick={() => setDialogOpen(true)}
                    className="group h-12 bg-[#D4952A] px-7 text-sm font-semibold text-[#0D2326] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#C48620] active:scale-[0.98]"
                  >
                    Start your readiness check
                    <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
                  </Button>
                  <a
                    href="#about"
                    className="relative py-1 text-sm font-medium text-white/90 transition-colors duration-200 hover:text-[#F0C97A] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#F0C97A] after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:after:scale-x-100"
                  >
                    See how it works
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Grounded editorial trust strip with seamless bottom fade */}
          <div
            style={{ animationDelay: "380ms" }}
            className="animate-editorial-enter relative z-10 bg-gradient-to-t from-[#071A1D] via-[#0A2225]/90 to-transparent pt-12 pb-7 sm:pt-16 sm:pb-9"
          >
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <div className="grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/12">
                <div className="sm:pr-8">
                  <p className="text-sm font-medium tracking-tight text-white">
                    5-minute readiness check
                  </p>
                  <p className="mt-1 text-[13px] leading-snug text-[#BFD1D3]">
                    Plain-language questions, zero spreadsheets
                  </p>
                </div>
                <div className="sm:px-8">
                  <p className="text-sm font-medium tracking-tight text-white">
                    Built for every decade
                  </p>
                  <p className="mt-1 text-[13px] leading-snug text-[#BFD1D3]">
                    Guidance from your 20s through your 60s
                  </p>
                </div>
                <div className="sm:pl-8">
                  <p className="text-sm font-medium tracking-tight text-white">
                    Private by design
                  </p>
                  <p className="mt-1 text-[13px] leading-snug text-[#BFD1D3]">
                    Your personal figures stay strictly yours
                  </p>
                </div>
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
