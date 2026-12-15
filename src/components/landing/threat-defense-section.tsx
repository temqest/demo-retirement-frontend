"use client";

import * as React from "react";
import { RotateCcw, ShieldAlert, ShieldCheck, Terminal } from "lucide-react";
import {
  INITIAL_AUDIT_LOGS,
  THREAT_SCENARIOS,
  type AuditLogEntry,
  type ThreatScenario,
} from "@/lib/synthetic-data";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

export function ThreatDefenseSection() {
  const [logs, setLogs] = React.useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [lastScenario, setLastScenario] = React.useState<ThreatScenario | null>(
    null
  );
  const nextEventIdRef = React.useRef(1004);

  const triggerScenario = (scenario: ThreatScenario) => {
    const now = new Date().toLocaleTimeString("en-PH", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    const eventId = nextEventIdRef.current;
    nextEventIdRef.current += 1;

    const newEntry: AuditLogEntry = {
      id: `aud-${eventId}`,
      timestamp: now,
      actor: scenario.actor,
      endpoint: scenario.endpoint,
      rule: scenario.ruleTriggered,
      status: scenario.status,
      outcome: "BLOCKED",
      summary: scenario.responseSummary,
    };

    setLastScenario(scenario);
    setLogs((prev) => [newEntry, ...prev]);
  };

  const blockedCount = logs.filter((entry) => entry.outcome === "BLOCKED").length;

  return (
    <section
      id="threat-defense"
      className="scroll-mt-20 border-t border-border bg-card py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Guardrails and tamper-evident audit logging
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Test how edge rate-limiting, input validation, and row-level RBAC
            intercept common threats and write immutable events to the DynamoDB
            audit stream.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Left: Threat Triggers */}
          <Card className="bg-[#F8FAFB] lg:col-span-5">
            <CardHeader>
              <CardTitle className="text-base">
                Simulate security events
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Fire a synthetic attack payload against the defense layers below.
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              {THREAT_SCENARIOS.map((scenario) => {
                const isSelected = lastScenario?.id === scenario.id;
                return (
                  <div
                    key={scenario.id}
                    className={`rounded-md border p-3.5 transition-colors ${
                      isSelected
                        ? "border-destructive/50 bg-card"
                        : "border-border bg-card"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-foreground">
                        {scenario.attackType}
                      </span>
                      <Badge variant="destructive" className="font-mono text-[11px]">
                        HTTP {scenario.status}
                      </Badge>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                      {scenario.endpoint}
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => triggerScenario(scenario)}
                      className="mt-3 w-full justify-between"
                    >
                      <span>{scenario.label}</span>
                      <ShieldAlert className="size-3.5 text-destructive" />
                    </Button>
                  </div>
                );
              })}

              {lastScenario && (
                <Alert variant="destructive" className="mt-4">
                  <Terminal className="mt-0.5 size-4 shrink-0" />
                  <div className="min-w-0">
                    <AlertTitle>
                      Intercepted by {lastScenario.ruleTriggered}
                    </AlertTitle>
                    <AlertDescription className="mt-1">
                      <code className="block break-words rounded-xs bg-white/80 px-2 py-1 font-mono text-[11px] text-destructive">
                        {lastScenario.samplePayload}
                      </code>
                      <span className="mt-1.5 block">
                        {lastScenario.responseSummary}
                      </span>
                    </AlertDescription>
                  </div>
                </Alert>
              )}
            </CardContent>
          </Card>

          {/* Right: Append-Only Audit Log */}
          <Card className="lg:col-span-7">
            <CardHeader className="border-b border-border bg-[#F4F7F9]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-primary" />
                  <CardTitle className="text-base">
                    Append-only audit stream
                  </CardTitle>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="font-mono text-[11px]">
                    {logs.length} events · {blockedCount} blocked
                  </Badge>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setLogs(INITIAL_AUDIT_LOGS);
                      setLastScenario(null);
                    }}
                    className="h-8 px-2.5 text-xs"
                  >
                    <RotateCcw className="size-3.5" />
                    Reset
                  </Button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                IAM policy grants <code className="font-mono">dynamodb:PutItem</code>{" "}
                only—<code className="font-mono">UpdateItem</code> and{" "}
                <code className="font-mono">DeleteItem</code> are explicitly denied
                for non-repudiation.
              </p>
            </CardHeader>

            <CardContent className="p-0">
              <ScrollArea className="h-[390px]">
                <div className="divide-y divide-border">
                  {logs.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex flex-col gap-1.5 px-5 py-3.5 text-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={
                              entry.outcome === "BLOCKED"
                                ? "destructive"
                                : "teal"
                            }
                            className="font-mono text-[11px]"
                          >
                            {entry.status} {entry.outcome}
                          </Badge>
                          <span className="font-mono text-xs font-medium text-foreground">
                            {entry.rule}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-muted-foreground">
                          {entry.timestamp}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
                        <span>actor={entry.actor}</span>
                        <span>{entry.endpoint}</span>
                      </div>

                      <p className="text-xs leading-relaxed text-foreground/90">
                        {entry.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
