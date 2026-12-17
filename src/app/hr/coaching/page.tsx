"use client";

import * as React from "react";
import { CalendarCheck2, Check, Eye, Lock } from "lucide-react";
import type { CoachingRequest, CoachingStatus } from "@/lib/hr-data";
import { useHrState } from "@/lib/use-hr-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const STATUS_FILTERS: ("All" | CoachingStatus)[] = [
  "All",
  "Pending",
  "Scheduled",
  "Completed",
];

export default function HrCoachingPage() {
  const { coachingRequests, hasLiveEmployeeConsent, updateCoachingStatus } =
    useHrState();
  const [filter, setFilter] = React.useState<"All" | CoachingStatus>("All");
  const [activeBrief, setActiveBrief] = React.useState<CoachingRequest | null>(
    null
  );

  const visibleRequests = React.useMemo(() => {
    if (filter === "All") return coachingRequests;
    return coachingRequests.filter((r) => r.status === filter);
  }, [coachingRequests, filter]);

  return (
    <div className="animate-editorial-enter space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">
            Consent-gated 1-on-1 support
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Opt-in coaching queue
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Only employees who explicitly opted in to 1-on-1 financial coaching
            appear here. Personal salary figures and exact balances stay masked.
          </p>
        </div>

        <Badge variant={hasLiveEmployeeConsent ? "teal" : "secondary"}>
          {hasLiveEmployeeConsent
            ? "Live employee opt-in active"
            : "Opt-in consent required"}
        </Badge>
      </div>

      {/* Status Filter */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Coaching status">
        {STATUS_FILTERS.map((status) => {
          const active = filter === status;
          return (
            <button
              key={status}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(status)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                active
                  ? "border-[#0D3B40] bg-[#0D3B40] text-white"
                  : "border-border bg-white text-muted-foreground hover:border-primary/40 hover:text-foreground"
              )}
            >
              {status}
            </button>
          );
        })}
      </div>

      {/* Queue List */}
      <div className="space-y-4">
        {visibleRequests.map((req) => (
          <article
            key={req.id}
            className="flex flex-col justify-between gap-5 rounded-2xl border border-border bg-white p-6 sm:flex-row sm:items-center"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-sm font-semibold text-foreground">
                  {req.maskedCode}
                </span>
                <Badge
                  variant={
                    req.status === "Completed"
                      ? "teal"
                      : req.status === "Scheduled"
                        ? "secondary"
                        : "amber"
                  }
                >
                  {req.status}
                </Badge>
                {req.isLiveEmployeeSync && (
                  <Badge variant="teal">Synced from Employee Settings</Badge>
                )}
              </div>

              <p className="text-base font-medium text-foreground">
                {req.primaryTopic}
              </p>

              <p className="text-xs text-muted-foreground">
                {req.department} · Age {req.ageBracket} · Readiness{" "}
                <span className="font-semibold text-foreground">
                  {req.readinessScore}/100 ({req.readinessTier})
                </span>{" "}
                · Requested {req.requestedAt}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setActiveBrief(req)}
              >
                <Eye className="size-3.5" />
                Masked brief
              </Button>

              {req.status === "Pending" && (
                <Button
                  type="button"
                  size="sm"
                  onClick={() => updateCoachingStatus(req.id, "Scheduled")}
                  className="bg-[#0D3B40] text-white hover:bg-[#0A2F33]"
                >
                  <CalendarCheck2 className="size-3.5" />
                  Mark scheduled
                </Button>
              )}

              {req.status === "Scheduled" && (
                <Button
                  type="button"
                  size="sm"
                  onClick={() => updateCoachingStatus(req.id, "Completed")}
                  className="bg-[#0D3B40] text-white hover:bg-[#0A2F33]"
                >
                  <Check className="size-3.5" />
                  Mark completed
                </Button>
              )}
            </div>
          </article>
        ))}

        {visibleRequests.length === 0 && (
          <div className="rounded-2xl border border-border bg-white p-8 text-center text-sm text-muted-foreground">
            No coaching requests match this status filter.
          </div>
        )}
      </div>

      {/* Masked Session Prep Brief Modal */}
      <Dialog
        open={Boolean(activeBrief)}
        onOpenChange={(open) => {
          if (!open) setActiveBrief(null);
        }}
      >
        <DialogContent className="sm:max-w-lg">
          {activeBrief && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 text-xs font-medium text-primary">
                  <Lock className="size-3.5" />
                  <span>Masked 1-on-1 Coaching Brief</span>
                </div>
                <DialogTitle className="mt-1 font-serif text-2xl">
                  {activeBrief.maskedCode} · {activeBrief.readinessTier}
                </DialogTitle>
                <DialogDescription>
                  {activeBrief.department} · Age bracket {activeBrief.ageBracket}{" "}
                  · Readiness score {activeBrief.readinessScore}/100
                </DialogDescription>
              </DialogHeader>

              <div className="mt-3 space-y-4">
                <div className="rounded-xl border border-border bg-secondary/70 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Suggested coaching talking points
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {activeBrief.talkingPoints.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-foreground"
                      >
                        <span className="mt-1 flex size-4 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                          <Check className="size-2.5" />
                        </span>
                        <span className="leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  Privacy notice: Raw salary, exact savings balance, and
                  personal contact details are masked by default in accordance
                  with employee consent settings.
                </p>

                <div className="flex justify-end border-t border-border pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setActiveBrief(null)}
                  >
                    Close brief
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
