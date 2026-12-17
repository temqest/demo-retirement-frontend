"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  DatabaseBackup,
  ShieldCheck,
} from "lucide-react";
import { SERVICE_HEALTH_ITEMS } from "@/lib/admin-data";
import { useAdminState } from "@/lib/use-admin-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function AdminOverviewPage() {
  const { lastBackupAt, auditEvents, triggerBackupSnapshot } = useAdminState();
  const [snapshotCreated, setSnapshotCreated] = React.useState(false);

  const blockedEvents = auditEvents.filter(
    (e) => e.outcome === "Blocked"
  ).length;

  const handleSnapshot = () => {
    triggerBackupSnapshot();
    setSnapshotCreated(true);
    setTimeout(() => setSnapshotCreated(false), 2600);
  };

  return (
    <div className="animate-editorial-enter space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">
            Cloud infrastructure &amp; operations
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            System health overview
          </h1>
        </div>
        <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="size-4 text-primary" />
          <span>MFA-verified admin session</span>
        </div>
      </div>

      {/* Primary Executive Ops Banner */}
      <section className="rounded-2xl bg-[#0D3B40] p-6 text-white sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#7EE0B8]">
                <span className="size-2 rounded-full bg-[#7EE0B8]" />
                All 3 tiers operational
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white">
                99.98% 30-day uptime
              </span>
            </div>

            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              Zero critical incidents across edge, API, and private database.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#D8E6E8] sm:text-base">
              {blockedEvents} unauthorized or malformed requests blocked at the
              edge and RBAC boundary. Automated encrypted snapshots and PITR
              recovery remain healthy.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button
                asChild
                size="lg"
                className="group h-11 bg-[#D4952A] px-6 text-sm font-semibold text-[#0D2326] transition-all hover:bg-[#C48620] active:scale-[0.98]"
              >
                <Link href="/admin/security">
                  Review security &amp; keys
                  <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
                </Link>
              </Button>
              <Link
                href="/admin/audit"
                className="text-sm font-medium text-white/90 underline-offset-4 transition-colors hover:text-[#F0C97A] hover:underline"
              >
                Inspect audit ledger
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-white/12 bg-[#08292D]/70 p-5 lg:col-span-5">
            <p className="text-xs font-medium text-[#BFD1D3]">
              Recovery &amp; cost guardrails
            </p>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-[#BFD1D3]">Recovery Point (RPO)</span>
                <span className="font-mono text-xs font-semibold text-[#7EE0B8]">
                  &lt; 5 minutes (PITR)
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-[#BFD1D3]">Recovery Time (RTO)</span>
                <span className="font-mono text-xs font-semibold text-white">
                  &lt; 30 minutes
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#BFD1D3]">Monthly AWS budget</span>
                  <span className="font-mono font-semibold text-white">
                    $4.20 / $10.00
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                  <div className="h-full w-[42%] rounded-full bg-[#F0C97A]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Tier Service Health */}
      <section className="rounded-2xl border border-border bg-white p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl font-medium tracking-tight text-foreground">
              3-tier architecture status
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Live synthetic telemetry across presentation, application, and
              private data tiers.
            </p>
          </div>
          <Badge variant="teal">5 / 5 services healthy</Badge>
        </div>

        <div className="mt-6 divide-y divide-border border-t border-border">
          {SERVICE_HEALTH_ITEMS.map((svc) => (
            <div
              key={svc.id}
              className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {svc.tier}
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    {svc.name}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {svc.detail}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {svc.latencyMs}ms · {svc.encryption}
                </span>
                <Badge variant="teal">{svc.status}</Badge>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Backup & Snapshot Control */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-white p-6 sm:flex-row sm:items-center sm:p-7">
        <div>
          <h2 className="font-serif text-xl font-medium text-foreground">
            Automated RDS PostgreSQL backups
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Daily KMS-encrypted snapshots with 14-day retention and deletion
            protection enabled.
          </p>
          <p className="mt-2 font-mono text-xs text-primary">
            Latest snapshot: {lastBackupAt}
          </p>
        </div>

        <Button
          type="button"
          onClick={handleSnapshot}
          className="shrink-0 bg-[#0D3B40] text-white hover:bg-[#0A2F33]"
        >
          {snapshotCreated ? (
            <>
              <Check className="size-4" />
              Snapshot logged
            </>
          ) : (
            <>
              <DatabaseBackup className="size-4" />
              Run manual snapshot
            </>
          )}
        </Button>
      </section>
    </div>
  );
}
