"use client";

import * as React from "react";
import {
  ESTIMATOR_PRESETS,
  calculateRetirementEstimate,
  formatPhp,
  type EstimatorInputs,
} from "@/lib/synthetic-data";
import { Slider } from "@/components/ui/slider";

export function RetirementEstimator() {
  const [activePresetId, setActivePresetId] = React.useState<string>("mid");
  const [inputs, setInputs] = React.useState<EstimatorInputs>(
    ESTIMATOR_PRESETS[1].values
  );

  const estimate = calculateRetirementEstimate(inputs);

  const applyPreset = (presetId: string) => {
    const found = ESTIMATOR_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setActivePresetId(found.id);
    setInputs(found.values);
  };

  const updateField = <K extends keyof EstimatorInputs>(
    key: K,
    value: EstimatorInputs[K]
  ) => {
    setActivePresetId("custom");
    setInputs((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "currentAge" && next.retirementAge <= next.currentAge + 2) {
        next.retirementAge = Math.min(70, next.currentAge + 3);
      }
      if (key === "retirementAge" && next.retirementAge <= next.currentAge + 2) {
        next.currentAge = Math.max(20, next.retirementAge - 3);
      }
      return next;
    });
  };

  return (
    <section
      id="estimator"
      className="scroll-mt-20 border-t border-border bg-secondary py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            See what your monthly habit could grow into
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Move the sliders below to explore a realistic retirement estimate.
            Start with one of the sample profiles or enter numbers close to your
            own.
          </p>
        </div>

        {/* Clean Preset Selector */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Sample starting profiles"
        >
          {ESTIMATOR_PRESETS.map((preset) => {
            const active = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-white text-foreground hover:border-foreground/30"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Clean Slider Controls */}
          <div className="space-y-8 lg:col-span-6">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <label
                  htmlFor="slider-current-age"
                  className="text-sm font-medium text-foreground"
                >
                  Current age
                </label>
                <span className="text-lg font-semibold tabular-nums text-foreground">
                  {inputs.currentAge} years old
                </span>
              </div>
              <Slider
                id="slider-current-age"
                aria-label="Current age"
                min={22}
                max={60}
                step={1}
                value={[inputs.currentAge]}
                onValueChange={([v]) => updateField("currentAge", v)}
                className="mt-3.5"
              />
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <label
                  htmlFor="slider-retire-age"
                  className="text-sm font-medium text-foreground"
                >
                  Target retirement age
                </label>
                <span className="text-lg font-semibold tabular-nums text-foreground">
                  Age {inputs.retirementAge}{" "}
                  <span className="text-sm font-normal text-muted-foreground">
                    ({estimate.yearsToGrow} yrs to grow)
                  </span>
                </span>
              </div>
              <Slider
                id="slider-retire-age"
                aria-label="Target retirement age"
                min={50}
                max={70}
                step={1}
                value={[inputs.retirementAge]}
                onValueChange={([v]) => updateField("retirementAge", v)}
                className="mt-3.5"
              />
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <label
                  htmlFor="slider-current-savings"
                  className="text-sm font-medium text-foreground"
                >
                  Current retirement savings
                </label>
                <span className="text-lg font-semibold tabular-nums text-foreground">
                  {formatPhp(inputs.currentSavingsPhp)}
                </span>
              </div>
              <Slider
                id="slider-current-savings"
                aria-label="Current retirement savings"
                min={0}
                max={5000000}
                step={50000}
                value={[inputs.currentSavingsPhp]}
                onValueChange={([v]) => updateField("currentSavingsPhp", v)}
                className="mt-3.5"
              />
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <label
                  htmlFor="slider-monthly-savings"
                  className="text-sm font-medium text-foreground"
                >
                  Monthly savings set aside
                </label>
                <span className="text-lg font-semibold tabular-nums text-foreground">
                  {formatPhp(inputs.monthlySavingsPhp)} / mo
                </span>
              </div>
              <Slider
                id="slider-monthly-savings"
                aria-label="Monthly savings set aside"
                min={1000}
                max={50000}
                step={500}
                value={[inputs.monthlySavingsPhp]}
                onValueChange={([v]) => updateField("monthlySavingsPhp", v)}
                className="mt-3.5"
              />
            </div>
          </div>

          {/* Right: Calm Editorial Projection Readout */}
          <div className="border-t border-border pt-8 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="text-sm text-muted-foreground">
              Estimated retirement fund at age {inputs.retirementAge}
            </p>
            <p className="mt-2 font-serif text-5xl font-medium tracking-tight tabular-nums text-foreground sm:text-6xl">
              {formatPhp(estimate.projectedFundPhp)}
            </p>

            <p className="mt-4 text-base text-foreground">
              Roughly{" "}
              <span className="font-semibold tabular-nums text-primary">
                {formatPhp(estimate.estimatedMonthlyIncomePhp)} per month
              </span>{" "}
              spread across 20 years of retirement.
            </p>

            {/* Clean Composition Bar */}
            <div className="mt-8">
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#DCE4E3]">
                <div
                  className="bg-primary transition-all duration-300"
                  style={{ width: `${estimate.contributionSharePercent}%` }}
                />
                <div
                  className="bg-amber transition-all duration-300"
                  style={{
                    width: `${100 - estimate.contributionSharePercent}%`,
                  }}
                />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="size-2.5 rounded-full bg-primary" />
                    Your contributions
                  </div>
                  <p className="mt-1 text-base font-semibold tabular-nums text-foreground">
                    {formatPhp(estimate.totalContributedPhp)}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="size-2.5 rounded-full bg-amber" />
                    Estimated growth (6% p.a.)
                  </div>
                  <p className="mt-1 text-base font-semibold tabular-nums text-foreground">
                    {formatPhp(estimate.estimatedGrowthPhp)}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-l-2 border-amber pl-4">
              <p className="text-sm leading-relaxed text-foreground">
                {estimate.guidance}
              </p>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
              Illustrative estimate only, assuming a steady 6% annual return
              before inflation and taxes. Actual results vary based on your
              chosen savings or investment vehicles.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
