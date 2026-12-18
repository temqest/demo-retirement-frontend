"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Check,
  Lock,
} from "lucide-react";
import {
  ACTION_MILESTONES,
  LEARNING_GUIDES,
  calculateRetirementProjection,
  formatPeso,
  getReadinessTier,
} from "@/lib/employee-data";
import { useEmployeeState } from "@/lib/use-employee-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function DashboardOverviewPage() {
  const { state, publishedGuides, displayName, toggleActionMilestone } =
    useEmployeeState();

  const firstName = displayName.split(" ")[0] || "there";
  const hasScore = state.assessmentScore !== null;
  const tier = hasScore ? getReadinessTier(state.assessmentScore!) : null;
  const projection = React.useMemo(
    () => calculateRetirementProjection(state.calculator),
    [state.calculator]
  );

  const guides = publishedGuides.length > 0 ? publishedGuides : LEARNING_GUIDES;
  const completedCount = state.completedActionIds.length;
  const totalMilestones = ACTION_MILESTONES.length;
  const nextUnreadGuide =
    guides.find((g) => !state.readGuideIds.includes(g.id)) ?? guides[0];

  return (
    <div className="animate-editorial-enter space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">
            Personal readiness workspace
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Welcome back, {firstName}.
          </h1>
        </div>
        <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
          <Lock className="size-3.5 text-primary" />
          <span>Your figures stay private to you</span>
        </div>
      </div>

      {/* Primary Focal Band — Readiness Status */}
      <section className="relative overflow-hidden rounded-2xl bg-[#0D3B40] p-6 text-white sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-medium uppercase tracking-wider text-[#F0C97A]">
                Retirement readiness
              </span>
              {tier && (
                <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white">
                  {tier.label}
                </span>
              )}
            </div>

            {hasScore && tier ? (
              <>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-serif text-5xl font-medium tracking-tight tabular-nums sm:text-6xl">
                    {state.assessmentScore}
                  </span>
                  <span className="text-lg text-[#BFD1D3]">/ 100</span>
                </div>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#D8E6E8] sm:text-base">
                  {tier.summary}
                </p>
                {state.assessmentCompletedAt && (
                  <p className="mt-2 text-xs text-[#A9C2C5]">
                    Last checked on {state.assessmentCompletedAt}
                  </p>
                )}
              </>
            ) : (
              <>
                <h2 className="mt-3 font-serif text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
                  See where your retirement stands in five quiet minutes.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#D8E6E8] sm:text-base">
                  Answer 5 plain-language questions to get your personal
                  readiness score and tailored next steps—no spreadsheets
                  required.
                </p>
              </>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button
                asChild
                size="lg"
                className="group h-11 bg-[#D4952A] px-6 text-sm font-semibold text-[#0D2326] transition-all hover:bg-[#C48620] active:scale-[0.98]"
              >
                <Link href="/dashboard/assessment">
                  {hasScore ? "Retake readiness check" : "Start readiness check"}
                  <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
                </Link>
              </Button>
              <Link
                href="/dashboard/calculator"
                className="text-sm font-medium text-white/90 underline-offset-4 transition-colors hover:text-[#F0C97A] hover:underline"
              >
                Adjust savings projection
              </Link>
            </div>
          </div>

          {/* Right side summary panel inside focal card */}
          <div className="rounded-xl border border-white/12 bg-[#08292D]/70 p-5 lg:col-span-5">
            <p className="text-xs font-medium text-[#BFD1D3]">
              Projected at age {state.calculator.retirementAge}
            </p>
            <p className="mt-1.5 font-serif text-3xl font-medium tabular-nums text-white">
              {formatPeso(projection.projectedNestEgg)}
            </p>
            <div className="mt-4 space-y-2.5 border-t border-white/12 pt-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#BFD1D3]">Estimated monthly income</span>
                <span className="font-medium tabular-nums text-white">
                  {formatPeso(projection.estimatedMonthlyIncome)} / mo
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#BFD1D3]">Target monthly income</span>
                <span className="font-medium tabular-nums text-white">
                  {formatPeso(state.calculator.targetMonthlyIncome)} / mo
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#BFD1D3]">
                  {projection.monthlyGap >= 0 ? "Projected surplus" : "Monthly gap"}
                </span>
                <span
                  className={cn(
                    "font-semibold tabular-nums",
                    projection.monthlyGap >= 0 ? "text-[#7EE0B8]" : "text-[#F0C97A]"
                  )}
                >
                  {projection.monthlyGap >= 0 ? "+" : ""}
                  {formatPeso(projection.monthlyGap)} / mo
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Actionable Next Steps */}
      <section className="rounded-2xl border border-border bg-white p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl font-medium tracking-tight text-foreground">
              Your next steps
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Small, manageable actions to build steady confidence.
            </p>
          </div>
          <Badge variant="teal">
            {completedCount} of {totalMilestones} completed
          </Badge>
        </div>

        <div className="mt-6 divide-y divide-border border-t border-border">
          {ACTION_MILESTONES.map((item) => {
            const done = state.completedActionIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3.5">
                  <button
                    type="button"
                    aria-label={
                      done
                        ? `Mark "${item.title}" as incomplete`
                        : `Mark "${item.title}" as complete`
                    }
                    onClick={() => toggleActionMilestone(item.id)}
                    className={cn(
                      "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer",
                      done
                        ? "border-primary bg-primary text-white"
                        : "border-input bg-white hover:border-primary"
                    )}
                  >
                    {done && <Check className="size-3" />}
                  </button>
                  <div>
                    <p
                      className={cn(
                        "text-sm font-medium",
                        done
                          ? "text-muted-foreground line-through"
                          : "text-foreground"
                      )}
                    >
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
                <Link
                  href={item.href}
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary underline-offset-4 hover:underline sm:pl-4"
                >
                  {item.ctaLabel}
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Two-Column Lower Band — Tools & Learning */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="flex flex-col justify-between rounded-2xl border border-border bg-white p-6 sm:p-7">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-primary">
                <Calculator className="size-4" />
                <span>Savings calculator</span>
              </div>
              <span className="text-xs text-muted-foreground">
                {projection.yearsToRetirement} years to go
              </span>
            </div>
            <h3 className="mt-3 font-serif text-2xl font-medium tracking-tight text-foreground">
              {formatPeso(state.calculator.monthlyContribution)} / month
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              At a {state.calculator.annualReturnRate}% annual return assumption,
              your current savings and monthly contributions cover{" "}
              <span className="font-semibold text-foreground">
                {projection.fundedRatio}%
              </span>{" "}
              of your target retirement income.
            </p>
          </div>
          <div className="mt-6 border-t border-border pt-4">
            <Link
              href="/dashboard/calculator"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
            >
              Explore scenarios in Calculator
              <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
            </Link>
          </div>
        </section>

        <section className="flex flex-col justify-between rounded-2xl border border-border bg-white p-6 sm:p-7">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-primary">
                <BookOpen className="size-4" />
                <span>Financial learning</span>
              </div>
              <span className="text-xs text-muted-foreground">
                {state.readGuideIds.length} of {guides.length} read
              </span>
            </div>
            <p className="mt-3 text-xs font-medium text-[#9A6812]">
              Recommended next · {nextUnreadGuide.readMinutes} min read
            </p>
            <h3 className="mt-1 font-serif text-xl font-medium leading-snug tracking-tight text-foreground">
              {nextUnreadGuide.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {nextUnreadGuide.summary}
            </p>
          </div>
          <div className="mt-6 border-t border-border pt-4">
            <Link
              href="/dashboard/learn"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
            >
              Open Learning Hub
              <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
