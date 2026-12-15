"use client";

import * as React from "react";
import {
  CheckCircle2,
  EyeOff,
  KeyRound,
  Lock,
  RefreshCw,
  ShieldAlert,
  UserCheck,
} from "lucide-react";
import {
  SYNTHETIC_EMPLOYEES,
  formatPhp,
  maskEmail,
  maskName,
  type SyntheticEmployee,
} from "@/lib/synthetic-data";
import {
  encryptSyntheticPayload,
  type EncryptedRecordView,
} from "@/lib/crypto";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type ViewerRole = "employee" | "coach" | "analytics" | "storage";

export function HeroPrivacyInspector() {
  const [selectedId, setSelectedId] = React.useState<string>(
    SYNTHETIC_EMPLOYEES[0].id
  );
  const [activeRole, setActiveRole] = React.useState<ViewerRole>("employee");
  const [simulateUnauthorized, setSimulateUnauthorized] = React.useState(false);
  const [encryptedView, setEncryptedView] =
    React.useState<EncryptedRecordView | null>(null);
  const [isEncrypting, setIsEncrypting] = React.useState(false);

  const employee: SyntheticEmployee =
    SYNTHETIC_EMPLOYEES.find((e) => e.id === selectedId) ??
    SYNTHETIC_EMPLOYEES[0];

  const runEncryption = React.useCallback(async (record: SyntheticEmployee) => {
    if (typeof window === "undefined" || !window.crypto?.subtle) return;
    setIsEncrypting(true);
    try {
      const result = await encryptSyntheticPayload({
        employeeCode: record.employeeCode,
        fullName: record.fullName,
        email: record.email,
        monthlySalaryPhp: record.monthlySalaryPhp,
        currentSavingsPhp: record.currentSavingsPhp,
        readinessScore: record.readinessScore,
      });
      setEncryptedView(result);
    } finally {
      setIsEncrypting(false);
    }
  }, []);

  const handleSelectEmployee = (nextEmployee: SyntheticEmployee) => {
    setSelectedId(nextEmployee.id);
    if (activeRole === "storage") {
      void runEncryption(nextEmployee);
    }
  };

  const handleRoleChange = (nextRole: string) => {
    const role = nextRole as ViewerRole;
    setActiveRole(role);
    if (role === "storage") {
      void runEncryption(employee);
    }
  };

  return (
    <Card
      id="privacy-sandbox"
      className="scroll-mt-24 overflow-hidden border-[#CFD9DF] bg-card"
    >
      <CardHeader className="border-b border-border bg-[#F4F7F9] pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-muted-foreground">
              Interactive privacy & RBAC inspector
            </p>
            <h2 className="mt-0.5 text-base font-semibold text-foreground">
              One employee record, four security boundaries
            </h2>
          </div>
          <Badge variant="teal" className="font-mono text-[11px]">
            {simulateUnauthorized ? "HTTP 403" : "TLS 1.3 · RBAC"}
          </Badge>
        </div>

        {/* Synthetic employee selector */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">
            Synthetic profile:
          </span>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select synthetic employee">
            {SYNTHETIC_EMPLOYEES.map((item) => {
              const active = item.id === employee.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectEmployee(item)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:bg-secondary"
                  }`}
                >
                  {item.fullName}
                </button>
              );
            })}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-5">
        <Tabs
          value={activeRole}
          onValueChange={handleRoleChange}
        >
          <TabsList className="grid w-full grid-cols-2 gap-1 sm:grid-cols-4">
            <TabsTrigger value="employee" className="text-xs sm:text-sm">
              Employee
            </TabsTrigger>
            <TabsTrigger value="coach" className="text-xs sm:text-sm">
              Coach
            </TabsTrigger>
            <TabsTrigger value="analytics" className="text-xs sm:text-sm">
              BI / AI
            </TabsTrigger>
            <TabsTrigger value="storage" className="text-xs sm:text-sm">
              At rest
            </TabsTrigger>
          </TabsList>

          {simulateUnauthorized ? (
            <div className="mt-3 space-y-4">
              <Alert variant="destructive">
                <ShieldAlert className="mt-0.5 size-4 shrink-0" />
                <div>
                  <AlertTitle>Access denied (403 Forbidden)</AlertTitle>
                  <AlertDescription className="mt-1">
                    Requester JWT <code className="font-mono text-xs">sub=emp-syn-99</code>{" "}
                    does not match record owner{" "}
                    <code className="font-mono text-xs">{employee.id}</code>. Blocked by
                    Tier 2 RBAC middleware and PostgreSQL Row-Level Security before any
                    salary or PII left the database.
                  </AlertDescription>
                </div>
              </Alert>

              <div className="rounded-md border border-border bg-[#F8FAFB] p-3.5 font-mono text-xs text-muted-foreground">
                <div className="flex items-center justify-between text-foreground">
                  <span>policy_decision</span>
                  <span className="font-semibold text-destructive">DENY_CROSS_TENANT</span>
                </div>
                <div className="mt-1.5 flex items-center justify-between">
                  <span>audit_destination</span>
                  <span>DynamoDB (append-only) + CloudWatch</span>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* 1. EMPLOYEE OWNER VIEW */}
              <TabsContent value="employee" className="mt-3 space-y-4">
                <div className="rounded-md border border-border bg-[#F8FAFB] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <UserCheck className="size-4 text-primary" />
                      <span className="text-sm font-semibold text-foreground">
                        {employee.fullName}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {employee.employeeCode}
                      </span>
                    </div>
                    <Badge
                      variant={
                        employee.readinessScore >= 75
                          ? "teal"
                          : employee.readinessScore >= 60
                            ? "amber"
                            : "destructive"
                      }
                    >
                      {employee.readinessScore}% {employee.readinessBand}
                    </Badge>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {employee.email} — {employee.department}, Age {employee.age}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div className="rounded-md border border-border p-3">
                    <p className="text-xs text-muted-foreground">Monthly salary</p>
                    <p className="mt-1 text-base font-semibold tabular-nums text-foreground">
                      {formatPhp(employee.monthlySalaryPhp)}
                    </p>
                  </div>
                  <div className="rounded-md border border-border p-3">
                    <p className="text-xs text-muted-foreground">Current savings</p>
                    <p className="mt-1 text-base font-semibold tabular-nums text-foreground">
                      {formatPhp(employee.currentSavingsPhp)}
                    </p>
                  </div>
                  <div className="col-span-2 rounded-md border border-[#E9CFA0] bg-accent/60 p-3 sm:col-span-1">
                    <p className="text-xs text-accent-foreground">Projected at {employee.targetRetirementAge}</p>
                    <p className="mt-1 text-base font-semibold tabular-nums text-foreground">
                      {formatPhp(employee.projectedFundAt60Php)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-md border border-[#B9D8DA] bg-[#EBF5F5]/70 px-3.5 py-2.5 text-xs text-foreground">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    <strong>Owner scope verified:</strong> Cognito JWT matches{" "}
                    <code className="font-mono">{employee.id}</code>. Recommended next
                    lesson: <em>{employee.recommendedModule}</em>.
                  </span>
                </div>
              </TabsContent>

              {/* 2. FINANCIAL COACH VIEW */}
              <TabsContent value="coach" className="mt-3 space-y-4">
                {!employee.coachConsent ? (
                  <Alert variant="amber">
                    <EyeOff className="mt-0.5 size-4 shrink-0 text-accent-foreground" />
                    <div>
                      <AlertTitle>Employee opt-in required</AlertTitle>
                      <AlertDescription className="mt-1">
                        {maskName(employee.fullName)} has not opted in for 1-on-1 financial
                        coaching. Under RA 10173 purpose-limitation controls, advisory staff
                        cannot inspect this profile until explicit consent is granted.
                      </AlertDescription>
                    </div>
                  </Alert>
                ) : (
                  <>
                    <div className="rounded-md border border-border bg-[#F8FAFB] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            {maskName(employee.fullName)}{" "}
                            <span className="font-mono text-xs font-normal text-muted-foreground">
                              ({maskEmail(employee.email)})
                            </span>
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Identifiers masked · Opt-in coaching consent active
                          </p>
                        </div>
                        <Badge variant="amber">Scoped Advisory View</Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-md border border-border p-3">
                        <p className="text-xs text-muted-foreground">Readiness band</p>
                        <p className="mt-1 text-sm font-semibold text-foreground">
                          {employee.readinessScore}% ({employee.readinessBand})
                        </p>
                      </div>
                      <div className="rounded-md border border-border p-3">
                        <p className="text-xs text-muted-foreground">Monthly contribution</p>
                        <p className="mt-1 text-sm font-semibold tabular-nums text-foreground">
                          {formatPhp(employee.monthlyContributionPhp)} / mo
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Exact salary and raw employee code remain redacted. Coach receives
                      only the readiness gap and recommended module:{" "}
                      <span className="font-medium text-foreground">
                        {employee.recommendedModule}
                      </span>
                      .
                    </p>
                  </>
                )}
              </TabsContent>

              {/* 3. BI & AI ANONYMIZED PIPELINE VIEW */}
              <TabsContent value="analytics" className="mt-3 space-y-3.5">
                <div className="rounded-md border border-border bg-[#F8FAFB] p-4">
                  <div className="flex items-center justify-between gap-2 pb-2.5">
                    <span className="text-xs font-semibold text-foreground">
                      PostgreSQL Read-Only Anonymized View
                    </span>
                    <Badge variant="teal">0 PII columns</Badge>
                  </div>
                  <pre className="overflow-x-auto rounded-sm border border-border bg-card p-3 font-mono text-xs leading-relaxed text-foreground">
{JSON.stringify(
  {
    cohort_hash: employee.cohortHash,
    department: employee.department,
    age_bracket: employee.ageBracket,
    tenure_bracket: employee.tenureBracket,
    readiness_score: employee.readinessScore,
    readiness_band: employee.readinessBand,
    recommended_topic: employee.recommendedModule,
  },
  null,
  2
)}
                  </pre>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Melcrist’s BI dashboards and Mark’s AI coaching engine query this
                  k-anonymized view only. Names, emails, employee IDs, and exact salaries
                  never leave the core database tier.
                </p>
              </TabsContent>

              {/* 4. AT REST (REAL WEB CRYPTO AES-256-GCM) */}
              <TabsContent value="storage" className="mt-3 space-y-3.5">
                <div className="rounded-md border border-border bg-[#F8FAFB] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Lock className="size-4 text-primary" />
                      <span className="text-xs font-semibold text-foreground">
                        Live Web Crypto API · AES-256-GCM
                      </span>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={isEncrypting}
                      onClick={() => void runEncryption(employee)}
                      className="h-7 px-2.5 text-xs"
                    >
                      <RefreshCw
                        className={`size-3.5 ${isEncrypting ? "animate-spin" : ""}`}
                      />
                      Rotate IV & re-encrypt
                    </Button>
                  </div>

                  {encryptedView ? (
                    <div className="mt-3 space-y-2.5 font-mono text-xs">
                      <div className="rounded-sm border border-border bg-card p-3">
                        <div className="flex flex-wrap justify-between gap-2 text-[11px] text-muted-foreground">
                          <span>kms_key_arn (365-day auto rotation)</span>
                          <span>{encryptedView.durationMs} ms</span>
                        </div>
                        <p className="mt-1 break-all text-foreground">
                          {encryptedView.keyArn}
                        </p>
                      </div>

                      <div className="grid gap-2.5 sm:grid-cols-2">
                        <div className="rounded-sm border border-border bg-card p-2.5">
                          <span className="text-[11px] text-muted-foreground">
                            96-bit random IV (hex)
                          </span>
                          <p className="mt-1 break-all text-foreground">
                            {encryptedView.ivHex}
                          </p>
                        </div>
                        <div className="rounded-sm border border-border bg-card p-2.5">
                          <span className="text-[11px] text-muted-foreground">
                            payload_bytes · timestamp
                          </span>
                          <p className="mt-1 text-foreground">
                            {encryptedView.fullCiphertextLength} bytes ·{" "}
                            {encryptedView.encryptedAt}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-sm border border-border bg-card p-3">
                        <span className="text-[11px] text-muted-foreground">
                          ciphertext (base64 preview — computed live in your browser)
                        </span>
                        <p className="mt-1 break-all text-primary">
                          {encryptedView.ciphertextPreview}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-3 text-xs text-muted-foreground">
                      Generating 256-bit key and encrypting synthetic record...
                    </p>
                  )}
                </div>
              </TabsContent>
            </>
          )}
        </Tabs>

        <Separator className="my-4" />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <KeyRound className="size-3.5 text-primary" />
            <label htmlFor="simulate-unauth" className="cursor-pointer font-medium text-foreground">
              Simulate unauthorized cross-tenant request
            </label>
          </div>
          <Switch
            id="simulate-unauth"
            checked={simulateUnauthorized}
            onCheckedChange={setSimulateUnauthorized}
            aria-label="Simulate unauthorized cross-tenant request"
          />
        </div>
      </CardContent>
    </Card>
  );
}
