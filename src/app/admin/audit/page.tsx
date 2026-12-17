"use client";

import * as React from "react";
import { Download, Lock, RotateCcw, SlidersHorizontal } from "lucide-react";
import type { AuditOutcome, AuditSeverity } from "@/lib/admin-data";
import { useAdminState } from "@/lib/use-admin-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function AdminAuditPage() {
  const { auditEvents } = useAdminState();
  const [outcome, setOutcome] = React.useState<"All" | AuditOutcome>("All");
  const [severity, setSeverity] = React.useState<"All" | AuditSeverity>("All");
  const [exported, setExported] = React.useState(false);

  const filteredEvents = React.useMemo(
    () =>
      auditEvents.filter(
        (e) =>
          (outcome === "All" || e.outcome === outcome) &&
          (severity === "All" || e.severity === severity)
      ),
    [auditEvents, outcome, severity]
  );

  const handleExportJson = () => {
    const json = JSON.stringify(filteredEvents, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "project-retire-audit-logs.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 2400);
  };

  return (
    <div className="animate-editorial-enter space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">
            Tamper-evident ledger
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Append-only audit logs
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Every key rotation, backup snapshot, content update, and blocked
            access attempt is recorded here. Update and delete operations are
            denied at the IAM layer.
          </p>
        </div>

        <Button
          type="button"
          onClick={handleExportJson}
          disabled={filteredEvents.length === 0}
          className="self-start bg-[#0D3B40] text-white hover:bg-[#0A2F33] sm:self-auto"
        >
          <Download className="size-4" />
          {exported ? "JSON exported" : "Export audit JSON"}
        </Button>
      </div>

      {/* Compact Single-Row Filter Bar */}
      <section
        aria-label="Audit log filters"
        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-white px-4 py-3"
      >
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <div className="hidden items-center gap-1.5 text-xs font-medium text-muted-foreground sm:inline-flex">
            <SlidersHorizontal className="size-3.5 text-primary" />
            <span>Filter</span>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="audit-outcome-filter"
              className="text-xs font-medium text-muted-foreground"
            >
              Outcome
            </label>
            <select
              id="audit-outcome-filter"
              value={outcome}
              onChange={(e) =>
                setOutcome(e.target.value as "All" | AuditOutcome)
              }
              className="h-9 rounded-lg border border-input bg-secondary/50 px-3 text-xs font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
            >
              <option value="All">All outcomes</option>
              <option value="Allowed">Allowed</option>
              <option value="Blocked">Blocked</option>
            </select>
          </div>

          <span
            aria-hidden="true"
            className="hidden h-5 w-px bg-border sm:inline-block"
          />

          <div className="flex items-center gap-2">
            <label
              htmlFor="audit-severity-filter"
              className="text-xs font-medium text-muted-foreground"
            >
              Severity
            </label>
            <select
              id="audit-severity-filter"
              value={severity}
              onChange={(e) =>
                setSeverity(e.target.value as "All" | AuditSeverity)
              }
              className="h-9 rounded-lg border border-input bg-secondary/50 px-3 text-xs font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
            >
              <option value="All">All severities</option>
              <option value="Info">Info</option>
              <option value="Warning">Warning</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {(outcome !== "All" || severity !== "All") && (
            <button
              type="button"
              onClick={() => {
                setOutcome("All");
                setSeverity("All");
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-primary underline-offset-4 hover:underline cursor-pointer"
            >
              <RotateCcw className="size-3" />
              Reset
            </button>
          )}
          <span className="text-xs text-muted-foreground tabular-nums">
            {filteredEvents.length}{" "}
            {filteredEvents.length === 1 ? "event" : "events"}
          </span>
        </div>
      </section>

      {/* Audit Ledger Table */}
      <section className="overflow-hidden rounded-2xl border border-border bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border bg-secondary/60 text-muted-foreground">
                <th className="px-5 py-3.5 font-medium">Timestamp</th>
                <th className="px-4 py-3.5 font-medium">Actor</th>
                <th className="px-4 py-3.5 font-medium">Action &amp; Resource</th>
                <th className="px-4 py-3.5 font-medium">Severity</th>
                <th className="px-5 py-3.5 text-right font-medium">Outcome</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredEvents.map((ev) => (
                <tr key={ev.id} className="hover:bg-secondary/30">
                  <td className="whitespace-nowrap px-5 py-3.5 font-mono text-muted-foreground">
                    {ev.timestamp}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-medium text-foreground">
                    {ev.actor}
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-mono font-semibold text-foreground">
                      {ev.action}
                    </p>
                    <p className="mt-0.5 text-muted-foreground">{ev.resource}</p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <Badge
                      variant={
                        ev.severity === "Critical"
                          ? "destructive"
                          : ev.severity === "Warning"
                            ? "amber"
                            : "secondary"
                      }
                    >
                      {ev.severity}
                    </Badge>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right">
                    <Badge
                      variant={
                        ev.outcome === "Blocked" ? "destructive" : "teal"
                      }
                    >
                      {ev.outcome}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center gap-2 border-t border-border bg-secondary/40 px-5 py-3 text-[11px] text-muted-foreground">
          <Lock className="size-3.5 text-primary" />
          <span>
            Immutable DynamoDB ledger · PutItem allowed, UpdateItem &amp;
            DeleteItem denied by IAM.
          </span>
        </div>
      </section>
    </div>
  );
}
