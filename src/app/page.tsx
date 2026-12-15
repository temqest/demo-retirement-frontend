import { ArrowDown, Lock, ShieldCheck, Server, FileCheck2 } from "lucide-react";
import { Navbar } from "@/components/landing/navbar";
import { HeroPrivacyInspector } from "@/components/landing/hero-privacy-inspector";
import { EmployeeJourneySection } from "@/components/landing/employee-journey-section";
import { AwsArchitectureSection } from "@/components/landing/aws-architecture-section";
import { ThreatDefenseSection } from "@/components/landing/threat-defense-section";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const ARCHITECTURAL_GUARANTEES = [
  {
    icon: Server,
    label: "Amazon S3 (Private) + CloudFront OAC",
    detail: "Block Public Access enabled; static bundle served over TLS 1.3.",
  },
  {
    icon: Lock,
    label: "AES-256-GCM + AWS KMS rotation",
    detail: "Annual encryption key rotation and Secrets Manager credential rotation.",
  },
  {
    icon: ShieldCheck,
    label: "Zero PII in BI & AI pipelines",
    detail: "Analytics and AI read from cohort-anonymized PostgreSQL views only.",
  },
  {
    icon: FileCheck2,
    label: "RA 10173 & PITR readiness",
    detail: "Data minimization, opt-in coaching consent, RPO < 5m, RTO < 30m.",
  },
];

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main>
        {/* Hero: Asymmetric Editorial Split */}
        <section className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-16 lg:pt-16">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Thesis Column */}
            <div className="lg:col-span-5 lg:pt-4">
              <p className="text-sm font-medium text-primary">
                Emperor City Unit, Oakwood NBO (2027 Internship)
              </p>

              <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.12] tracking-tight text-foreground text-balance sm:text-[2.75rem]">
                Plan retirement with clarity, protected from day one.
              </h1>

              <p className="mt-5 max-w-prose text-base leading-relaxed text-muted-foreground">
                Project Retire helps employees measure retirement readiness,
                explore realistic savings scenarios, and build lasting financial
                habits. Underneath that calm experience sits a three-tier AWS
                architecture designed so sensitive salary and personal records
                stay private, verifiable, and resilient.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button asChild size="lg">
                  <a href="#architecture">
                    AWS architecture
                    <ArrowDown className="size-4" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="#how-it-works">Employee workflow</a>
                </Button>
              </div>

              <div className="mt-8 border-t border-border pt-5">
                <p className="text-xs font-medium text-foreground">
                  Architecture &amp; Security Prototype by Patrick Villamer
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Cloud Infrastructure, Systems Architecture, and Cybersecurity.
                  All employee profiles, salaries, and logs shown here are
                  synthetic data created strictly for competency validation.
                </p>
              </div>
            </div>

            {/* Right Signature Interactive Privacy & RBAC Inspector */}
            <div className="lg:col-span-7">
              <HeroPrivacyInspector />
            </div>
          </div>
        </section>

        {/* Quiet Architectural Guarantee Strip */}
        <section
          aria-label="Core architectural guarantees"
          className="border-t border-border bg-[#EEF3F5]/65 py-8"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ARCHITECTURAL_GUARANTEES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-card text-primary">
                      <Icon className="size-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold leading-snug text-foreground">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <EmployeeJourneySection />
        <AwsArchitectureSection />
        <ThreatDefenseSection />
      </main>

      <footer className="border-t border-border bg-background py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-foreground">
                Project Retire — Technical Competency Prototype
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Prepared by Patrick Villamer for Emperor City Unit – Oakwood NBO
                (2027 Internship Program).
              </p>
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              Static export ready · AWS S3 + CloudFront (OAC)
            </p>
          </div>
          <Separator className="my-5" />
          <p className="text-xs leading-relaxed text-muted-foreground">
            Disclaimer: This interface is an independent architecture and
            security concept prototype. All employee names, emails, salaries,
            projections, and audit records are fictional synthetic data only.
          </p>
        </div>
      </footer>
    </div>
  );
}
