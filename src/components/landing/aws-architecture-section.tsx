"use client";

import * as React from "react";
import {
  Database,
  Globe,
  Layers,
  Server,
  Shield,
  Users,
} from "lucide-react";
import {
  ARCHITECTURE_TIERS,
  type ArchitectureTier,
} from "@/lib/synthetic-data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const TIER_ICONS: Record<ArchitectureTier["id"], React.ReactNode> = {
  "tier-1": <Globe className="size-4" />,
  "tier-2": <Server className="size-4" />,
  "tier-3": <Database className="size-4" />,
};

export function AwsArchitectureSection() {
  const [selectedTierId, setSelectedTierId] =
    React.useState<ArchitectureTier["id"]>("tier-1");

  const activeTier =
    ARCHITECTURE_TIERS.find((t) => t.id === selectedTierId) ??
    ARCHITECTURE_TIERS[0];

  return (
    <section
      id="architecture"
      className="scroll-mt-20 border-t border-border bg-background py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Three-tier AWS architecture built for an eight-intern team
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Every intern owns a clean lane inside a language-agnostic,
              cost-controlled AWS foundation—with strict network isolation
              between the browser, application logic, and employee data.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="font-mono text-xs">
              Prototype: ~$0–$1/mo
            </Badge>
            <Badge variant="teal" className="font-mono text-xs">
              Pilot: ~$4–$8/mo
            </Badge>
          </div>
        </div>

        {/* Interactive 3-Tier Topology Selector */}
        <div
          className="mt-8 grid gap-3 md:grid-cols-3"
          role="tablist"
          aria-label="AWS architecture tiers"
        >
          {ARCHITECTURE_TIERS.map((tier) => {
            const isSelected = tier.id === activeTier.id;
            return (
              <button
                key={tier.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedTierId(tier.id)}
                className={`flex flex-col items-start rounded-lg border p-4 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                  isSelected
                    ? "border-primary bg-card ring-1 ring-primary"
                    : "border-border bg-card/70 hover:bg-card"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold ${
                      isSelected ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {TIER_ICONS[tier.id]}
                    {tier.shortLabel}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {tier.pilotCost.split(" ")[0]}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-foreground">
                  {tier.name}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {tier.trustBoundary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Tier Detail Board */}
        <Card className="mt-5">
          <CardHeader className="border-b border-border bg-[#F4F7F9]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs font-medium text-primary">
                  {activeTier.shortLabel}
                </p>
                <CardTitle className="mt-1 text-lg">{activeTier.name}</CardTitle>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeTier.awsServices.map((service) => (
                  <Badge
                    key={service}
                    variant="outline"
                    className="font-mono text-[11px]"
                  >
                    {service}
                  </Badge>
                ))}
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-6">
            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {activeTier.purpose}
            </p>

            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              {/* CIA Triad Mapping */}
              <div className="space-y-3 lg:col-span-7">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Shield className="size-4 text-primary" />
                  CIA Triad controls in this tier
                </div>
                <div className="divide-y divide-border rounded-md border border-border bg-[#F8FAFB]">
                  {activeTier.ciaControls.map((item) => (
                    <div key={item.pillar} className="p-3.5">
                      <span className="text-xs font-semibold text-foreground">
                        {item.pillar}
                      </span>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {item.control}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Team Ownership & Cost */}
              <div className="space-y-5 lg:col-span-5">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Users className="size-4 text-primary" />
                    Team roles enabled here
                  </div>
                  <ul className="mt-3 space-y-2">
                    {activeTier.teamOwners.map((member) => (
                      <li
                        key={member.name}
                        className="rounded-md border border-border bg-card px-3.5 py-2.5"
                      >
                        <p className="text-sm font-medium text-foreground">
                          {member.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {member.role}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-md border border-[#E9CFA0] bg-accent/55 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-accent-foreground">
                    <Layers className="size-3.5" />
                    Cost & architectural rationale
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2 font-mono text-xs">
                    <div>
                      <span className="text-muted-foreground">Demo:</span>
                      <p className="font-semibold text-foreground">
                        {activeTier.prototypeCost}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Pilot:</span>
                      <p className="font-semibold text-foreground">
                        {activeTier.pilotCost}
                      </p>
                    </div>
                  </div>
                  <Separator className="my-3 bg-[#E9CFA0]/70" />
                  <p className="text-xs leading-relaxed text-foreground/90">
                    {activeTier.rationale}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Architectural Decisions Accordion */}
        <div className="mt-8 rounded-lg border border-border bg-card px-6 py-2">
          <Accordion type="single" collapsible defaultValue="app-runner">
            <AccordionItem value="app-runner">
              <AccordionTrigger>
                Why AWS App Runner for the team build instead of Lambda for everything?
              </AccordionTrigger>
              <AccordionContent>
                AWS Lambda is great for a $0 stateless demo or scheduled tasks,
                but it enforces a 29-second API Gateway timeout, a 250 MB
                package limit that restricts Python AI libraries, cold starts,
                and PostgreSQL connection exhaustion (which requires a ~$15/mo
                RDS Proxy). AWS App Runner runs standard Docker containers for
                ~$3.50–$7/month ($0 when paused) so Hannz, Ardy, Karl, and Mark
                ship faster without serverless rewrites.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="private-rds">
              <AccordionTrigger>
                Why Amazon RDS PostgreSQL in a private VPC instead of Supabase or MongoDB?
              </AccordionTrigger>
              <AccordionContent>
                Retirement calculations and BI reporting require relational ACID
                integrity and SQL aggregations (plus JSONB for flexible
                assessments). Hosting RDS PostgreSQL inside Oakwood’s private
                AWS VPC keeps 100% of sensitive employee financial data inside
                the organization’s security boundary—avoiding third-party vendor
                exposure over the public internet and free-tier inactivity
                pauses.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="resilience-timeline">
              <AccordionTrigger>
                How do key rotation, database backups, and the 486-hour OJT timeline align?
              </AccordionTrigger>
              <AccordionContent>
                AWS KMS rotates encryption keys annually, Secrets Manager
                rotates database credentials every 30–90 days, and RDS Point-in-Time
                Recovery provides an RPO under 5 minutes and RTO under 30
                minutes alongside a $5–$10 AWS Budget alert. Because cloud
                infrastructure and security are front-loaded, all foundation,
                hardening, and handover runbooks fit cleanly within a 12-week
                (486-hour) OJT window so the team can run smoothly through Months
                4–5.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
}
