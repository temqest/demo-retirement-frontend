"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import {
  ASSESSMENT_QUESTIONS,
  getReadinessTier,
} from "@/lib/employee-data";
import { useEmployeeState } from "@/lib/use-employee-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ReadinessAssessmentPage() {
  const { state, hydrated, saveAssessment } = useEmployeeState();
  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, number>>({});
  const [showResult, setShowResult] = React.useState(false);

  React.useEffect(() => {
    if (!hydrated) return;
    if (state.assessmentScore !== null && Object.keys(answers).length === 0) {
      const frame = requestAnimationFrame(() => {
        setAnswers(state.assessmentAnswers);
        setShowResult(true);
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [hydrated, state.assessmentScore, state.assessmentAnswers, answers]);

  const currentQuestion = ASSESSMENT_QUESTIONS[step];
  const selectedPoints = currentQuestion ? answers[currentQuestion.id] : undefined;
  const totalQuestions = ASSESSMENT_QUESTIONS.length;

  const handleSelectOption = (points: number) => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: points }));
  };

  const handleNext = () => {
    if (selectedPoints === undefined) return;
    if (step < totalQuestions - 1) {
      setStep((s) => s + 1);
    } else {
      const score = Object.values(answers).reduce((sum, val) => sum + val, 0);
      saveAssessment(answers, score);
      setShowResult(true);
    }
  };

  const handleRetake = () => {
    setAnswers({});
    setStep(0);
    setShowResult(false);
  };

  const finalScore =
    state.assessmentScore ??
    Object.values(answers).reduce((sum, val) => sum + val, 0);
  const tier = getReadinessTier(finalScore);

  if (showResult) {
    return (
      <div className="animate-editorial-enter space-y-8">
        <div>
          <p className="text-sm font-medium text-primary">
            5-minute readiness check
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Your readiness snapshot
          </h1>
        </div>

        <section className="rounded-2xl bg-[#0D3B40] p-6 text-white sm:p-9">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium uppercase tracking-wider text-[#F0C97A]">
              Readiness score
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-xs font-medium">
              {tier.label}
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-serif text-6xl font-medium tabular-nums">
              {finalScore}
            </span>
            <span className="text-lg text-[#BFD1D3]">/ 100</span>
          </div>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#D8E6E8]">
            {tier.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Button
              asChild
              size="lg"
              className="group h-11 bg-[#D4952A] px-6 text-sm font-semibold text-[#0D2326] hover:bg-[#C48620]"
            >
              <Link href="/dashboard/calculator">
                Model your savings in Calculator
                <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleRetake}
              className="text-white/90 hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="size-3.5" />
              Retake check
            </Button>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-white p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-foreground">
            Suggested focus areas
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Practical next steps matched to your answers.
          </p>

          <ul className="mt-6 space-y-4 border-t border-border pt-6">
            {tier.recommendations.map((rec) => (
              <li key={rec} className="flex items-start gap-3 text-sm text-foreground">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Check className="size-3.5" />
                </span>
                <span className="leading-relaxed">{rec}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-border pt-5">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              <ArrowLeft className="size-4" />
              Return to Overview
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="animate-editorial-enter mx-auto max-w-2xl space-y-8">
      <div>
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-medium text-primary">
            5-minute readiness check
          </p>
          <Badge variant="secondary">
            Question {step + 1} of {totalQuestions}
          </Badge>
        </div>

        {/* Clean thin progress bar */}
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-border">
          <div
            className="h-full rounded-full bg-[#0D3B40] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ width: `${((step + 1) / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      <section className="rounded-2xl border border-border bg-white p-6 sm:p-8">
        <h1 className="font-serif text-2xl font-medium leading-snug tracking-tight text-foreground sm:text-3xl">
          {currentQuestion.prompt}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {currentQuestion.subtitle}
        </p>

        <div className="mt-6 space-y-3" role="radiogroup" aria-label={currentQuestion.prompt}>
          {currentQuestion.options.map((opt) => {
            const selected = selectedPoints === opt.points;
            return (
              <button
                key={opt.label}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => handleSelectOption(opt.points)}
                className={cn(
                  "flex w-full items-start justify-between gap-4 rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer",
                  selected
                    ? "border-[#0D3B40] bg-[#EBF5F5]/60 ring-1 ring-[#0D3B40]"
                    : "border-border bg-white hover:border-primary/40 hover:bg-secondary/50"
                )}
              >
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {opt.label}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {opt.helper}
                  </p>
                </div>
                <span
                  className={cn(
                    "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                    selected
                      ? "border-[#0D3B40] bg-[#0D3B40] text-white"
                      : "border-input bg-white"
                  )}
                >
                  {selected && <Check className="size-3" />}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
          <Button
            type="button"
            variant="ghost"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="text-muted-foreground"
          >
            <ArrowLeft className="size-4" />
            Back
          </Button>
          <Button
            type="button"
            size="lg"
            onClick={handleNext}
            disabled={selectedPoints === undefined}
            className="bg-[#0D3B40] px-6 text-white hover:bg-[#0A2F33]"
          >
            {step === totalQuestions - 1 ? "See my readiness score" : "Continue"}
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}
