"use client";

import * as React from "react";
import { Check, RotateCcw } from "lucide-react";
import {
  DEFAULT_CALCULATOR_INPUTS,
  calculateRetirementProjection,
  formatPeso,
  type CalculatorInputs,
} from "@/lib/employee-data";
import { useEmployeeState } from "@/lib/use-employee-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const RETURN_PRESETS = [
  { label: "Conservative", rate: 5, hint: "5% / yr" },
  { label: "Balanced", rate: 7, hint: "7% / yr" },
  { label: "Growth", rate: 9, hint: "9% / yr" },
];

export default function CalculatorPage() {
  const { state, hydrated, saveCalculator } = useEmployeeState();
  const [inputs, setInputs] = React.useState<CalculatorInputs>(
    DEFAULT_CALCULATOR_INPUTS
  );
  const [savedNotice, setSavedNotice] = React.useState(false);

  React.useEffect(() => {
    if (!hydrated) return;
    const frame = requestAnimationFrame(() => {
      setInputs(state.calculator);
    });
    return () => cancelAnimationFrame(frame);
  }, [hydrated, state.calculator]);

  const projection = React.useMemo(
    () => calculateRetirementProjection(inputs),
    [inputs]
  );

  const updateField = <K extends keyof CalculatorInputs>(
    key: K,
    value: CalculatorInputs[K]
  ) => {
    setSavedNotice(false);
    setInputs((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "currentAge" && next.retirementAge <= next.currentAge) {
        next.retirementAge = Math.min(75, next.currentAge + 1);
      }
      if (key === "retirementAge" && next.retirementAge <= next.currentAge) {
        next.currentAge = Math.max(18, next.retirementAge - 1);
      }
      return next;
    });
  };

  const handleSave = () => {
    saveCalculator(inputs);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2600);
  };

  const handleReset = () => {
    setInputs(DEFAULT_CALCULATOR_INPUTS);
    setSavedNotice(false);
  };

  // Build responsive SVG area paths for Principal vs. Total Projected Balance
  const chart = React.useMemo(() => {
    const width = 560;
    const height = 210;
    const padX = 8;
    const padTop = 16;
    const padBottom = 28;
    const innerW = width - padX * 2;
    const innerH = height - padTop - padBottom;

    const pts = projection.points;
    const maxVal = Math.max(1, pts[pts.length - 1]?.totalBalance ?? 1);
    const count = Math.max(1, pts.length - 1);

    const xAt = (i: number) => padX + (i / count) * innerW;
    const yAt = (val: number) => padTop + innerH - (val / maxVal) * innerH;

    const totalLine = pts
      .map((p, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yAt(p.totalBalance).toFixed(1)}`)
      .join(" ");

    const totalArea = `${totalLine} L${xAt(count).toFixed(1)},${(padTop + innerH).toFixed(1)} L${xAt(0).toFixed(1)},${(padTop + innerH).toFixed(1)} Z`;

    const contribLine = pts
      .map((p, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yAt(p.totalContributed).toFixed(1)}`)
      .join(" ");

    const contribArea = `${contribLine} L${xAt(count).toFixed(1)},${(padTop + innerH).toFixed(1)} L${xAt(0).toFixed(1)},${(padTop + innerH).toFixed(1)} Z`;

    const midIndex = Math.floor(pts.length / 2);

    return {
      width,
      height,
      padBottom,
      totalLine,
      totalArea,
      contribLine,
      contribArea,
      startAge: pts[0]?.age ?? inputs.currentAge,
      midAge: pts[midIndex]?.age ?? Math.round((inputs.currentAge + inputs.retirementAge) / 2),
      endAge: pts[pts.length - 1]?.age ?? inputs.retirementAge,
    };
  }, [projection.points, inputs.currentAge, inputs.retirementAge]);

  return (
    <div className="animate-editorial-enter space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">
            Deterministic projection
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Retirement savings calculator
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Adjust your timeline and monthly savings to see how compounding
            shapes your future income over time.
          </p>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleReset}
          className="self-start text-muted-foreground hover:text-foreground sm:self-auto"
        >
          <RotateCcw className="size-3.5" />
          Reset defaults
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Controls */}
        <section className="space-y-6 rounded-2xl border border-border bg-white p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="calc-current-age" className="font-medium text-foreground">
                Current age
              </label>
              <span className="font-semibold tabular-nums text-primary">
                {inputs.currentAge} years old
              </span>
            </div>
            <input
              id="calc-current-age"
              type="range"
              min={20}
              max={64}
              value={inputs.currentAge}
              onChange={(e) => updateField("currentAge", Number(e.target.value))}
              className="mt-2.5 w-full accent-[#0D3B40] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="calc-retire-age" className="font-medium text-foreground">
                Target retirement age
              </label>
              <span className="font-semibold tabular-nums text-primary">
                Age {inputs.retirementAge}
              </span>
            </div>
            <input
              id="calc-retire-age"
              type="range"
              min={Math.min(70, inputs.currentAge + 1)}
              max={70}
              value={inputs.retirementAge}
              onChange={(e) => updateField("retirementAge", Number(e.target.value))}
              className="mt-2.5 w-full accent-[#0D3B40] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="calc-current-savings" className="font-medium text-foreground">
                Current retirement savings
              </label>
              <span className="font-semibold tabular-nums text-primary">
                {formatPeso(inputs.currentSavings)}
              </span>
            </div>
            <input
              id="calc-current-savings"
              type="range"
              min={0}
              max={3000000}
              step={25000}
              value={inputs.currentSavings}
              onChange={(e) => updateField("currentSavings", Number(e.target.value))}
              className="mt-2.5 w-full accent-[#0D3B40] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="calc-monthly-contrib" className="font-medium text-foreground">
                Monthly contribution
              </label>
              <span className="font-semibold tabular-nums text-primary">
                {formatPeso(inputs.monthlyContribution)} / mo
              </span>
            </div>
            <input
              id="calc-monthly-contrib"
              type="range"
              min={500}
              max={50000}
              step={500}
              value={inputs.monthlyContribution}
              onChange={(e) =>
                updateField("monthlyContribution", Number(e.target.value))
              }
              className="mt-2.5 w-full accent-[#0D3B40] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="calc-target-income" className="font-medium text-foreground">
                Target monthly retirement income
              </label>
              <span className="font-semibold tabular-nums text-primary">
                {formatPeso(inputs.targetMonthlyIncome)} / mo
              </span>
            </div>
            <input
              id="calc-target-income"
              type="range"
              min={15000}
              max={150000}
              step={2500}
              value={inputs.targetMonthlyIncome}
              onChange={(e) =>
                updateField("targetMonthlyIncome", Number(e.target.value))
              }
              className="mt-2.5 w-full accent-[#0D3B40] cursor-pointer"
            />
          </div>

          <div className="border-t border-border pt-5">
            <p className="text-sm font-medium text-foreground">
              Expected annual return
            </p>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {RETURN_PRESETS.map((preset) => {
                const active = inputs.annualReturnRate === preset.rate;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => updateField("annualReturnRate", preset.rate)}
                    className={cn(
                      "rounded-lg border px-3 py-2 text-center transition-colors cursor-pointer",
                      active
                        ? "border-[#0D3B40] bg-[#0D3B40] text-white"
                        : "border-border bg-white text-foreground hover:bg-secondary"
                    )}
                  >
                    <p className="text-xs font-semibold">{preset.label}</p>
                    <p
                      className={cn(
                        "mt-0.5 text-[11px]",
                        active ? "text-[#D2E2E4]" : "text-muted-foreground"
                      )}
                    >
                      {preset.hint}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <Button
            type="button"
            size="lg"
            onClick={handleSave}
            className="w-full bg-[#0D3B40] text-white hover:bg-[#0A2F33]"
          >
            {savedNotice ? (
              <>
                <Check className="size-4" />
                Saved to Overview
              </>
            ) : (
              "Save projection to Overview"
            )}
          </Button>
        </section>

        {/* Right: Live Projection & Growth Curve */}
        <div className="space-y-6 lg:col-span-7">
          <section className="rounded-2xl bg-[#0D3B40] p-6 text-white sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium uppercase tracking-wider text-[#F0C97A]">
                Estimated nest egg at age {inputs.retirementAge}
              </p>
              <span className="text-xs text-[#BFD1D3]">
                {projection.yearsToRetirement} years of compounding
              </span>
            </div>

            <p className="mt-2 font-serif text-4xl font-medium tracking-tight tabular-nums sm:text-5xl">
              {formatPeso(projection.projectedNestEgg)}
            </p>

            <div className="mt-6 grid gap-4 border-t border-white/15 pt-5 sm:grid-cols-3">
              <div>
                <p className="text-xs text-[#BFD1D3]">Total contributed</p>
                <p className="mt-1 text-base font-semibold tabular-nums text-white">
                  {formatPeso(projection.totalContributed)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#BFD1D3]">Investment growth</p>
                <p className="mt-1 text-base font-semibold tabular-nums text-[#F0C97A]">
                  +{formatPeso(projection.totalGrowth)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#BFD1D3]">Est. monthly income</p>
                <p className="mt-1 text-base font-semibold tabular-nums text-white">
                  {formatPeso(projection.estimatedMonthlyIncome)} / mo
                </p>
              </div>
            </div>
          </section>

          {/* Surplus / Gap Insight */}
          <section className="rounded-2xl border border-border bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {projection.monthlyGap >= 0
                    ? "On pace to exceed your monthly target"
                    : "Projected monthly income gap"}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {projection.monthlyGap >= 0
                    ? `Estimated ${formatPeso(projection.monthlyGap)}/mo above your ${formatPeso(inputs.targetMonthlyIncome)} target (25-year drawdown).`
                    : `Currently ${formatPeso(Math.abs(projection.monthlyGap))}/mo short of your ${formatPeso(inputs.targetMonthlyIncome)} target. Try adjusting monthly savings or retirement age.`}
                </p>
              </div>
              <Badge variant={projection.monthlyGap >= 0 ? "teal" : "amber"}>
                {projection.fundedRatio}% funded
              </Badge>
            </div>

            {/* Clean Custom SVG Milestone Curve */}
            <div className="mt-6 border-t border-border pt-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">
                  Projected balance over time
                </span>
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-[#0D3B40]" />
                    Total balance
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-[#D4952A]" />
                    Principal contributed
                  </span>
                </div>
              </div>

              <svg
                viewBox={`0 0 ${chart.width} ${chart.height}`}
                className="h-auto w-full overflow-visible"
                role="img"
                aria-label="Projected retirement balance growth curve from current age to target retirement age"
              >
                <defs>
                  <linearGradient id="tealFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0D3B40" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#0D3B40" stopOpacity="0.02" />
                  </linearGradient>
                  <linearGradient id="amberFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D4952A" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#D4952A" stopOpacity="0.03" />
                  </linearGradient>
                </defs>

                <path d={chart.totalArea} fill="url(#tealFill)" />
                <path
                  d={chart.totalLine}
                  fill="none"
                  stroke="#0D3B40"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                <path d={chart.contribArea} fill="url(#amberFill)" />
                <path
                  d={chart.contribLine}
                  fill="none"
                  stroke="#D4952A"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                  strokeLinecap="round"
                />

                <text
                  x="8"
                  y={chart.height - 6}
                  className="fill-[#4E6166] text-[11px]"
                >
                  Age {chart.startAge}
                </text>
                <text
                  x={chart.width / 2}
                  y={chart.height - 6}
                  textAnchor="middle"
                  className="fill-[#4E6166] text-[11px]"
                >
                  Age {chart.midAge}
                </text>
                <text
                  x={chart.width - 8}
                  y={chart.height - 6}
                  textAnchor="end"
                  className="fill-[#4E6166] text-[11px]"
                >
                  Age {chart.endAge}
                </text>
              </svg>

              <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
                Illustrative projection using deterministic monthly compounding
                and a conservative 4% post-retirement yield over 25 years.
                Mandatory SSS pension is excluded so you can view your personal
                savings clearly.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
