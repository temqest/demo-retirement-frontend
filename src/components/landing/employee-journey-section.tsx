"use client";

import { ArrowRight, ShieldCheck } from "lucide-react";
import { EMPLOYEE_JOURNEYS } from "@/lib/synthetic-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function EmployeeJourneySection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-t border-border bg-card py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            How employees prepare—and how the platform protects every step
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Project Retire pairs plain-language financial guidance with strict
            cloud boundaries so employees can explore retirement readiness
            without wondering who can see their salary.
          </p>
        </div>

        <Tabs defaultValue={EMPLOYEE_JOURNEYS[0].id} className="mt-8">
          <TabsList className="h-auto w-full flex-wrap justify-start gap-1 sm:w-fit">
            {EMPLOYEE_JOURNEYS.map((journey) => (
              <TabsTrigger key={journey.id} value={journey.id}>
                {journey.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {EMPLOYEE_JOURNEYS.map((journey) => (
            <TabsContent key={journey.id} value={journey.id} className="mt-5">
              <div className="grid gap-6 lg:grid-cols-12">
                {/* Employee-facing narrative */}
                <Card className="bg-[#F8FAFB] lg:col-span-5">
                  <CardContent className="flex h-full flex-col justify-between p-6">
                    <div>
                      <Badge variant="amber">Employee experience</Badge>
                      <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-foreground">
                        {journey.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {journey.employeeSummary}
                      </p>
                    </div>

                    <div className="mt-6 rounded-md border border-border bg-card p-4">
                      <p className="text-xs font-semibold text-foreground">
                        What the employee gets
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {journey.employeeOutcome}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Underlying 3-tier execution */}
                <Card className="lg:col-span-7">
                  <CardContent className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground">
                        Under the hood · 3-tier AWS execution
                      </p>
                      <Badge variant="teal">Zero-Trust Flow</Badge>
                    </div>

                    <ol className="mt-5 space-y-4">
                      {journey.awsFlowSteps.map((step, index) => (
                        <li
                          key={step.tier}
                          className="flex items-start gap-3.5 rounded-md border border-border bg-[#F8FAFB] p-4"
                        >
                          <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 font-mono text-xs font-semibold text-primary">
                            {index + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-mono text-xs font-semibold text-foreground">
                                {step.tier}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {step.owner}
                              </span>
                            </div>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                              {step.detail}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>

                    <div className="mt-5 flex items-start gap-2.5 rounded-md border border-[#B9D8DA] bg-[#EBF5F5]/70 p-3.5 text-sm text-foreground">
                      <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{journey.securityNote}</span>
                    </div>

                    <div className="mt-4 flex justify-end">
                      <a
                        href="#architecture"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                      >
                        Inspect full 3-tier AWS topology
                        <ArrowRight className="size-3.5" />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
