"use client";

import * as React from "react";
import { Check, KeyRound, RefreshCw, ShieldCheck } from "lucide-react";
import { SECURITY_GUARDRAILS } from "@/lib/admin-data";
import { useAdminState } from "@/lib/use-admin-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function AdminSecurityPage() {
  const { keys, rotateKey } = useAdminState();
  const [recentlyRotatedId, setRecentlyRotatedId] = React.useState<
    string | null
  >(null);

  const handleRotate = (id: string) => {
    rotateKey(id);
    setRecentlyRotatedId(id);
    setTimeout(() => {
      setRecentlyRotatedId((prev) => (prev === id ? null : prev));
    }, 2400);
  };

  return (
    <div className="animate-editorial-enter space-y-8">
      <div>
        <p className="text-sm font-medium text-primary">
          Zero-trust cryptography &amp; hardening
        </p>
        <h1 className="mt-1 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          Security &amp; key rotation
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Manage revolving encryption keys and verify enforced security
          guardrails. Every manual rotation appends an immutable event to the
          Audit Ledger.
        </p>
      </div>

      {/* Rotating Keys & Secrets */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-medium text-foreground">
            Managed keys &amp; secrets
          </h2>
          <Badge variant="teal">Zero hardcoded secrets</Badge>
        </div>

        <div className="grid gap-4">
          {keys.map((item) => {
            const justRotated = recentlyRotatedId === item.id;
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-white p-6 sm:flex-row sm:items-center"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <KeyRound className="size-4 text-primary" />
                    <h3 className="text-base font-semibold text-foreground">
                      {item.name}
                    </h3>
                    <Badge variant="secondary">{item.service}</Badge>
                    <span className="font-mono text-xs font-semibold text-primary">
                      v{item.version}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.purpose}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Schedule: {item.schedule} · Last rotated:{" "}
                    <span className="font-medium text-foreground">
                      {item.lastRotated}
                    </span>
                  </p>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleRotate(item.id)}
                  className="shrink-0 self-start sm:self-center"
                >
                  {justRotated ? (
                    <>
                      <Check className="size-3.5 text-primary" />
                      Rotated (v{item.version})
                    </>
                  ) : (
                    <>
                      <RefreshCw className="size-3.5" />
                      Rotate now
                    </>
                  )}
                </Button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Enforced Guardrails */}
      <section className="rounded-2xl border border-border bg-white p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl font-medium text-foreground">
              Enforced security guardrails
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Infrastructure-level controls aligned with Data Privacy Act (RA
              10173) principles.
            </p>
          </div>
          <ShieldCheck className="size-5 text-primary" />
        </div>

        <div className="mt-6 divide-y divide-border border-t border-border">
          {SECURITY_GUARDRAILS.map((guard) => (
            <div
              key={guard.id}
              className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {guard.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  {guard.description}
                </p>
              </div>
              <Badge variant="teal" className="self-start sm:self-center">
                {guard.status}
              </Badge>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
