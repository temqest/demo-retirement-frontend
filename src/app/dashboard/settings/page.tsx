"use client";

import * as React from "react";
import { Check, Lock, RotateCcw, ShieldCheck } from "lucide-react";
import { useEmployeeState } from "@/lib/use-employee-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
  const {
    state,
    displayName,
    userEmail,
    setCoachConsent,
    resetDemoData,
  } = useEmployeeState();
  const [resetDone, setResetDone] = React.useState(false);

  const handleReset = () => {
    resetDemoData();
    setResetDone(true);
    setTimeout(() => setResetDone(false), 2600);
  };

  return (
    <div className="animate-editorial-enter max-w-3xl space-y-8">
      <div>
        <p className="text-sm font-medium text-primary">
          Account & privacy controls
        </p>
        <h1 className="mt-1 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          Privacy & settings
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          You stay in full control of your personal figures and whether anyone
          else can view your readiness summary.
        </p>
      </div>

      {/* Account Summary */}
      <section className="rounded-2xl border border-border bg-white p-6 sm:p-7">
        <h2 className="font-serif text-xl font-medium text-foreground">
          Employee profile
        </h2>
        <dl className="mt-5 grid gap-4 border-t border-border pt-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Display name</dt>
            <dd className="mt-1 font-medium text-foreground">{displayName}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Work email</dt>
            <dd className="mt-1 font-medium text-foreground">{userEmail}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Access role</dt>
            <dd className="mt-1 font-medium text-foreground">Employee (Standard)</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Data visibility</dt>
            <dd className="mt-1 inline-flex items-center gap-1.5 font-medium text-primary">
              <Lock className="size-3.5" />
              Private to your account
            </dd>
          </div>
        </dl>
      </section>

      {/* 1-on-1 Coaching Consent */}
      <section className="rounded-2xl border border-border bg-white p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="max-w-xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-serif text-xl font-medium text-foreground">
                1-on-1 financial coaching consent
              </h2>
              <Badge variant={state.coachConsent ? "teal" : "secondary"}>
                {state.coachConsent ? "Opted in" : "Private (Default)"}
              </Badge>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              When turned on, a designated financial coach can view a masked
              readiness summary during your scheduled 1-on-1 session. Your
              employer and coworkers never see your personal figures.
            </p>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <Switch
              id="coach-consent"
              checked={state.coachConsent}
              onCheckedChange={setCoachConsent}
              aria-label="Allow financial coach to view readiness summary"
              className="data-[state=checked]:bg-primary"
            />
          </div>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-xl border border-border bg-secondary/70 p-4 text-xs leading-relaxed text-muted-foreground">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>
            You can revoke coaching visibility at any time. All changes take
            effect immediately.
          </span>
        </div>
      </section>

      {/* Prototype Demo Reset */}
      <section className="rounded-2xl border border-border bg-white p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-xl font-medium text-foreground">
              Reset demo progress
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Clear your saved readiness check, calculator adjustments, and read
              guides stored locally in this browser.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            className="shrink-0"
          >
            {resetDone ? (
              <>
                <Check className="size-4 text-primary" />
                Demo data cleared
              </>
            ) : (
              <>
                <RotateCcw className="size-4" />
                Reset demo data
              </>
            )}
          </Button>
        </div>
      </section>
    </div>
  );
}
