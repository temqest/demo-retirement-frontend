import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/landing/navbar";
import { RetirementEstimator } from "@/components/landing/retirement-estimator";
import { LifeStagesSection } from "@/components/landing/life-stages-section";
import { EducationPreview } from "@/components/landing/education-preview";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main>
        {/* Editorial Hero */}
        <section className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:pb-24 lg:pt-20">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-primary">
              Employee Financial Wellness · Oakwood NBO
            </p>
            <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-foreground text-balance sm:text-5xl lg:text-[3.5rem]">
              Know where your retirement stands—long before you need it.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Project Retire gives employees a calm, private place to estimate
              future income, understand retirement gaps in plain language, and
              build steady financial habits at their own pace.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Button asChild size="lg" className="px-6">
                <a href="#estimator">
                  Try the readiness estimator
                  <ArrowRight className="size-4" />
                </a>
              </Button>
              <a
                href="#guides"
                className="text-sm font-medium text-foreground underline-offset-4 hover:text-primary hover:underline"
              >
                Browse financial guides
              </a>
            </div>
          </div>

          {/* Quiet Editorial Horizon Illustration (Vector — zero external assets) */}
          <div className="mt-14 border-t border-border pt-8 sm:mt-16">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <p className="text-xs font-medium text-muted-foreground">
                Illustrative compounding horizon — steady monthly savings from age 30 to 60
              </p>
              <p className="text-xs text-muted-foreground">
                Figures in Philippine Pesos (₱)
              </p>
            </div>

            <div className="mt-4 overflow-hidden">
              <svg
                viewBox="0 0 1120 190"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="A calm upward compounding horizon curve illustrating steady retirement savings growth from age 30 to age 60"
                className="h-auto w-full"
              >
                <defs>
                  <linearGradient id="horizonFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0F5C5C" stopOpacity="0.11" />
                    <stop offset="100%" stopColor="#0F5C5C" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Subtle horizontal baseline rules */}
                <line x1="0" y1="180" x2="1120" y2="180" stroke="#E4E9E8" strokeWidth="1" />
                <line x1="0" y1="120" x2="1120" y2="120" stroke="#EEF2F1" strokeWidth="1" strokeDasharray="4 6" />
                <line x1="0" y1="60" x2="1120" y2="60" stroke="#EEF2F1" strokeWidth="1" strokeDasharray="4 6" />

                {/* Contributions baseline (gentle linear slope) */}
                <path
                  d="M0 176 L373 152 L746 124 L1120 94"
                  stroke="#94A8AC"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />

                {/* Compounded growth area & primary curve */}
                <path
                  d="M0 176 C 240 168, 480 144, 746 98 C 910 70, 1020 44, 1120 22 L1120 180 L0 180 Z"
                  fill="url(#horizonFill)"
                />
                <path
                  d="M0 176 C 240 168, 480 144, 746 98 C 910 70, 1020 44, 1120 22"
                  stroke="#0F5C5C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* Decade milestone markers */}
                <circle cx="4" cy="176" r="4" fill="#0F5C5C" />
                <circle cx="373" cy="148" r="4.5" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2" />
                <circle cx="746" cy="98" r="4.5" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="2" />
                <circle cx="1114" cy="24" r="5.5" fill="#C88A1E" stroke="#FFFFFF" strokeWidth="2" />
              </svg>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-muted-foreground sm:grid-cols-4">
                <span>Age 30 · Starting habit</span>
                <span className="sm:text-center">Age 40 · Building momentum</span>
                <span className="sm:text-center">Age 50 · Compounding grows</span>
                <span className="font-semibold text-foreground sm:text-right">
                  Age 60 · Retirement horizon
                </span>
              </div>
            </div>
          </div>
        </section>

        <RetirementEstimator />
        <LifeStagesSection />
        <EducationPreview />

        {/* Quiet Peace-of-Mind Closing Band */}
        <section className="border-t border-border bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-xl">
              <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                Built for your peace of mind
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Planning for retirement involves personal numbers. Every part of
                Project Retire is built around quiet trust.
              </p>
            </div>

            <div className="mt-12 grid gap-10 border-t border-border pt-10 md:grid-cols-3">
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  Private to you
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Your salary, savings, and personal estimates stay strictly
                  yours—never shared with your manager, coworkers, or outside
                  marketers.
                </p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  Clear math, no pressure
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Explore scenarios honestly without surprise sales calls. When
                  you want one-on-one guidance, you choose when to ask.
                </p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  Made for real workdays
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Check your estimate in five minutes on your laptop or phone
                  and revisit once a year as your career grows.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-secondary py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-8">
          <p className="font-medium text-foreground">
            Project Retire · Emperor City Unit, Oakwood NBO
          </p>
          <p>
            Design concept prototype using synthetic figures for illustrative
            purposes only.
          </p>
        </div>
      </footer>
    </div>
  );
}
