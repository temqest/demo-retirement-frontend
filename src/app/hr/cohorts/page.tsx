"use client";

import * as React from "react";
import { Download, RotateCcw, ShieldCheck, SlidersHorizontal } from "lucide-react";
import {
  AGE_BRACKETS,
  COHORT_RECORDS,
  DEPARTMENTS,
  aggregateCohorts,
  buildAnonymizedCsv,
  type AgeBracket,
  type Department,
} from "@/lib/hr-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function HrCohortsPage() {
  const [selectedDept, setSelectedDept] = React.useState<"All" | Department>(
    "All"
  );
  const [selectedAge, setSelectedAge] = React.useState<"All" | AgeBracket>(
    "All"
  );
  const [exported, setExported] = React.useState(false);

  const filteredRecords = React.useMemo(
    () =>
      COHORT_RECORDS.filter(
        (r) =>
          (selectedDept === "All" || r.department === selectedDept) &&
          (selectedAge === "All" || r.ageBracket === selectedAge)
      ),
    [selectedDept, selectedAge]
  );

  const stats = React.useMemo(
    () => aggregateCohorts(filteredRecords),
    [filteredRecords]
  );

  const handleExportCsv = () => {
    const csv = buildAnonymizedCsv(filteredRecords);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `project-retire-anonymized-cohorts.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 2500);
  };

  const totalTiers = Math.max(
    1,
    stats.tiers.strong +
      stats.tiers.onTrack +
      stats.tiers.building +
      stats.tiers.starting
  );

  const gapItems = [
    { label: "Post-retirement healthcare prep", pct: stats.gaps.healthcarePrep },
    { label: "SSS & workplace benefits clarity", pct: stats.gaps.sssClarity },
    { label: "3–6 month emergency reserve", pct: stats.gaps.emergencyReserve },
    { label: "Consistent monthly savings habit", pct: stats.gaps.savingsHabit },
  ].sort((a, b) => b.pct - a.pct);

  return (
    <div className="animate-editorial-enter space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">
            PII-stripped workforce insights
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Anonymized cohort analytics
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Filter by department and age bracket to identify financial literacy
            gaps without exposing individual employee records.
          </p>
        </div>

        <Button
          type="button"
          onClick={handleExportCsv}
          disabled={filteredRecords.length === 0}
          className="self-start bg-[#0D3B40] text-white hover:bg-[#0A2F33] sm:self-auto"
        >
          <Download className="size-4" />
          {exported ? "CSV exported" : "Export anonymized CSV"}
        </Button>
      </div>

      {/* Compact Single-Row Filter Bar */}
      <section
        aria-label="Cohort filters"
        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-white px-4 py-3"
      >
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <div className="hidden items-center gap-1.5 text-xs font-medium text-muted-foreground sm:inline-flex">
            <SlidersHorizontal className="size-3.5 text-primary" />
            <span>Filter</span>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="cohort-dept-filter"
              className="text-xs font-medium text-muted-foreground"
            >
              Department
            </label>
            <select
              id="cohort-dept-filter"
              value={selectedDept}
              onChange={(e) =>
                setSelectedDept(e.target.value as "All" | Department)
              }
              className="h-9 rounded-lg border border-input bg-secondary/50 px-3 text-xs font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
            >
              <option value="All">All departments</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <span
            aria-hidden="true"
            className="hidden h-5 w-px bg-border sm:inline-block"
          />

          <div className="flex items-center gap-2">
            <label
              htmlFor="cohort-age-filter"
              className="text-xs font-medium text-muted-foreground"
            >
              Age
            </label>
            <select
              id="cohort-age-filter"
              value={selectedAge}
              onChange={(e) =>
                setSelectedAge(e.target.value as "All" | AgeBracket)
              }
              className="h-9 rounded-lg border border-input bg-secondary/50 px-3 text-xs font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
            >
              <option value="All">All ages</option>
              {AGE_BRACKETS.map((age) => (
                <option key={age} value={age}>
                  {age}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {(selectedDept !== "All" || selectedAge !== "All") && (
            <button
              type="button"
              onClick={() => {
                setSelectedDept("All");
                setSelectedAge("All");
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-primary underline-offset-4 hover:underline cursor-pointer"
            >
              <RotateCcw className="size-3" />
              Reset
            </button>
          )}
          <span className="text-xs text-muted-foreground tabular-nums">
            {filteredRecords.length}{" "}
            {filteredRecords.length === 1 ? "cohort" : "cohorts"}
          </span>
        </div>
      </section>

      {filteredRecords.length === 0 ? (
        <section className="rounded-2xl border border-border bg-white p-8 text-center">
          <ShieldCheck className="mx-auto size-6 text-primary" />
          <h2 className="mt-3 font-serif text-xl font-medium text-foreground">
            Cohort suppressed for privacy
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-muted-foreground">
            This combination has fewer than 10 participating employees. Broaden
            your department or age filter to view anonymized aggregates.
          </p>
        </section>
      ) : (
        <>
          {/* Summary Strip */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-border bg-white p-5">
              <p className="text-xs text-muted-foreground">Cohort size</p>
              <p className="mt-1.5 font-serif text-3xl font-medium tabular-nums text-foreground">
                {stats.participants}
                <span className="ml-1.5 text-sm font-sans text-muted-foreground">
                  of {stats.headcount}
                </span>
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5">
              <p className="text-xs text-muted-foreground">Avg readiness score</p>
              <p className="mt-1.5 font-serif text-3xl font-medium tabular-nums text-primary">
                {stats.avgScore}
                <span className="ml-1 text-sm font-sans text-muted-foreground">
                  / 100
                </span>
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5">
              <p className="text-xs text-muted-foreground">Participation rate</p>
              <p className="mt-1.5 font-serif text-3xl font-medium tabular-nums text-foreground">
                {stats.participationRate}%
              </p>
            </div>
          </div>

          {/* Tier Distribution & Literacy Gaps */}
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border border-border bg-white p-6">
              <h2 className="font-serif text-xl font-medium text-foreground">
                Readiness tier distribution
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Share of participating employees in each readiness tier.
              </p>

              {/* Stacked horizontal bar */}
              <div className="mt-5 flex h-4 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  style={{ width: `${(stats.tiers.strong / totalTiers) * 100}%` }}
                  className="bg-[#0D3B40]"
                  title="Strong Foundation"
                />
                <div
                  style={{ width: `${(stats.tiers.onTrack / totalTiers) * 100}%` }}
                  className="bg-[#2B6E74]"
                  title="On Track"
                />
                <div
                  style={{ width: `${(stats.tiers.building / totalTiers) * 100}%` }}
                  className="bg-[#D4952A]"
                  title="Building Momentum"
                />
                <div
                  style={{ width: `${(stats.tiers.starting / totalTiers) * 100}%` }}
                  className="bg-[#E8C584]"
                  title="Getting Started"
                />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center justify-between rounded-lg bg-secondary/70 px-3 py-2">
                  <span className="inline-flex items-center gap-2 text-foreground">
                    <span className="size-2.5 rounded-full bg-[#0D3B40]" />
                    Strong Foundation
                  </span>
                  <span className="font-semibold tabular-nums">
                    {stats.tiers.strong}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-secondary/70 px-3 py-2">
                  <span className="inline-flex items-center gap-2 text-foreground">
                    <span className="size-2.5 rounded-full bg-[#2B6E74]" />
                    On Track
                  </span>
                  <span className="font-semibold tabular-nums">
                    {stats.tiers.onTrack}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-secondary/70 px-3 py-2">
                  <span className="inline-flex items-center gap-2 text-foreground">
                    <span className="size-2.5 rounded-full bg-[#D4952A]" />
                    Building Momentum
                  </span>
                  <span className="font-semibold tabular-nums">
                    {stats.tiers.building}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-secondary/70 px-3 py-2">
                  <span className="inline-flex items-center gap-2 text-foreground">
                    <span className="size-2.5 rounded-full bg-[#E8C584]" />
                    Getting Started
                  </span>
                  <span className="font-semibold tabular-nums">
                    {stats.tiers.starting}
                  </span>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-border bg-white p-6">
              <h2 className="font-serif text-xl font-medium text-foreground">
                Top financial literacy gaps
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Percentage of cohort reporting room to strengthen each area.
              </p>

              <div className="mt-5 space-y-4">
                {gapItems.map((gap) => (
                  <div key={gap.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-foreground">
                        {gap.label}
                      </span>
                      <span className="font-semibold tabular-nums text-[#9A6812]">
                        {gap.pct}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-[#D4952A]"
                        style={{ width: `${gap.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </>
      )}

      {/* Privacy Guardrail Callout */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-white px-5 py-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="size-4 shrink-0 text-primary" />
          <span>
            Privacy guardrail active: groups smaller than 10 employees are
            automatically suppressed and raw PII is excluded from exports.
          </span>
        </div>
        <Badge variant="teal">Zero raw PII</Badge>
      </div>
    </div>
  );
}
