"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CalendarHeart, ShieldCheck, Users } from "lucide-react";
import {
  AGE_BRACKETS,
  COHORT_RECORDS,
  DEPARTMENTS,
  aggregateCohorts,
} from "@/lib/hr-data";
import { useHrState } from "@/lib/use-hr-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function HrOverviewPage() {
  const { coachingRequests, campaigns } = useHrState();

  const orgStats = React.useMemo(() => aggregateCohorts(COHORT_RECORDS), []);

  const ageBreakdown = React.useMemo(
    () =>
      AGE_BRACKETS.map((bracket) => ({
        bracket,
        stats: aggregateCohorts(
          COHORT_RECORDS.filter((r) => r.ageBracket === bracket)
        ),
      })),
    []
  );

  const deptBreakdown = React.useMemo(
    () =>
      DEPARTMENTS.map((dept) => ({
        department: dept,
        stats: aggregateCohorts(
          COHORT_RECORDS.filter((r) => r.department === dept)
        ),
      })).sort((a, b) => b.stats.avgScore - a.stats.avgScore),
    []
  );

  const pendingCoaching = coachingRequests.filter(
    (r) => r.status === "Pending"
  ).length;
  const activeCampaigns = campaigns.filter((c) => c.status === "Active").length;

  return (
    <div className="animate-editorial-enter space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">
            Workforce wellness pulse
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Organization readiness overview
          </h1>
        </div>
        <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="size-4 text-primary" />
          <span>Anonymized cohort view · Zero raw PII</span>
        </div>
      </div>

      {/* Primary Executive Focal Band */}
      <section className="rounded-2xl bg-[#0D3B40] p-6 text-white sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-medium uppercase tracking-wider text-[#F0C97A]">
                Organization average
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white">
                {orgStats.participationRate}% participation
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-serif text-5xl font-medium tracking-tight tabular-nums sm:text-6xl">
                {orgStats.avgScore}
              </span>
              <span className="text-lg text-[#BFD1D3]">/ 100</span>
            </div>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#D8E6E8] sm:text-base">
              Aggregated across {orgStats.participants} participating employees
              out of {orgStats.headcount} total staff. Healthcare preparation
              ({orgStats.gaps.healthcarePrep}%) and emergency reserves (
              {orgStats.gaps.emergencyReserve}%) are the highest-leverage
              workshop topics this quarter.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button
                asChild
                size="lg"
                className="group h-11 bg-[#D4952A] px-6 text-sm font-semibold text-[#0D2326] transition-all hover:bg-[#C48620] active:scale-[0.98]"
              >
                <Link href="/hr/cohorts">
                  Explore cohort analytics
                  <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
                </Link>
              </Button>
              <Link
                href="/hr/coaching"
                className="text-sm font-medium text-white/90 underline-offset-4 transition-colors hover:text-[#F0C97A] hover:underline"
              >
                View opt-in coaching queue ({pendingCoaching} pending)
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-white/12 bg-[#08292D]/70 p-5 lg:col-span-5">
            <p className="text-xs font-medium text-[#BFD1D3]">
              Program snapshot
            </p>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-[#BFD1D3]">Participating employees</span>
                <span className="font-semibold tabular-nums text-white">
                  {orgStats.participants} / {orgStats.headcount}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-[#BFD1D3]">Opt-in coaching requests</span>
                <span className="font-semibold tabular-nums text-[#F0C97A]">
                  {pendingCoaching} pending
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#BFD1D3]">Active wellness programs</span>
                <span className="font-semibold tabular-nums text-white">
                  {activeCampaigns} running
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Age-Bracket Readiness Bars */}
      <section className="rounded-2xl border border-border bg-white p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl font-medium tracking-tight text-foreground">
              Readiness by career decade
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Average readiness score and participation across anonymized age
              brackets.
            </p>
          </div>
          <Badge variant="secondary">Minimum cohort size: n ≥ 10</Badge>
        </div>

        <div className="mt-6 space-y-5 border-t border-border pt-6">
          {ageBreakdown.map(({ bracket, stats }) => (
            <div key={bracket} className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <div className="flex items-center gap-3">
                  <span className="w-16 font-semibold text-foreground">
                    {bracket}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {stats.participants} participants ({stats.participationRate}
                    %)
                  </span>
                </div>
                <span className="font-semibold tabular-nums text-primary">
                  {stats.avgScore} / 100
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-[#0D3B40] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ width: `${stats.avgScore}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lower 2-Column Band */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Department Table */}
        <section className="rounded-2xl border border-border bg-white p-6 sm:p-7 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif text-2xl font-medium tracking-tight text-foreground">
              Department summary
            </h2>
            <Users className="size-4 text-primary" />
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Aggregate participation and readiness by team.
          </p>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs font-medium text-muted-foreground">
                  <th className="pb-3 pr-4">Department</th>
                  <th className="pb-3 px-3 text-right">Participation</th>
                  <th className="pb-3 pl-3 text-right">Avg score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {deptBreakdown.map(({ department, stats }) => (
                  <tr key={department}>
                    <td className="py-3.5 pr-4 font-medium text-foreground">
                      {department}
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums text-muted-foreground">
                      {stats.participationRate}% ({stats.participants})
                    </td>
                    <td className="py-3.5 pl-3 text-right font-semibold tabular-nums text-primary">
                      {stats.avgScore}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Priority Actions */}
        <section className="flex flex-col justify-between rounded-2xl border border-border bg-white p-6 sm:p-7 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-foreground">
                Priority actions
              </h2>
              <CalendarHeart className="size-4 text-primary" />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Where HR &amp; coaches can make the clearest impact next.
            </p>

            <ul className="mt-5 space-y-4 border-t border-border pt-5 text-sm">
              <li className="rounded-xl border border-border bg-secondary/60 p-4">
                <p className="font-semibold text-foreground">
                  {pendingCoaching} opt-in coaching requests awaiting scheduling
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Masked summaries are ready for 1-on-1 advisor prep.
                </p>
                <Link
                  href="/hr/coaching"
                  className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline underline-offset-4"
                >
                  Review queue <ArrowRight className="size-3.5" />
                </Link>
              </li>

              <li className="rounded-xl border border-border bg-secondary/60 p-4">
                <p className="font-semibold text-foreground">
                  Healthcare prep is the top gap in ages 40–49
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Keep the Mid-Career Healthcare Workshop open for enrollment.
                </p>
                <Link
                  href="/hr/programs"
                  className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline underline-offset-4"
                >
                  Manage programs <ArrowRight className="size-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
