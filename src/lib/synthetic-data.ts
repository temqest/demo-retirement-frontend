export interface SyntheticEmployee {
  id: string;
  employeeCode: string;
  cohortHash: string;
  fullName: string;
  email: string;
  department: string;
  age: number;
  ageBracket: string;
  tenureYears: number;
  tenureBracket: string;
  monthlySalaryPhp: number;
  currentSavingsPhp: number;
  monthlyContributionPhp: number;
  targetRetirementAge: number;
  projectedFundAt60Php: number;
  readinessScore: number;
  readinessBand: "On Track" | "Building Momentum" | "Needs Attention";
  recommendedModule: string;
  coachConsent: boolean;
}

export const SYNTHETIC_EMPLOYEES: SyntheticEmployee[] = [
  {
    id: "emp-syn-01",
    employeeCode: "SYN-2027-0412",
    cohortHash: "sha256:9f4b...c81e",
    fullName: "Marco Santos",
    email: "m.santos@synthetic-oakwood.example",
    department: "Client Operations",
    age: 44,
    ageBracket: "40–49",
    tenureYears: 11,
    tenureBracket: "10–15 yrs",
    monthlySalaryPhp: 68500,
    currentSavingsPhp: 1420000,
    monthlyContributionPhp: 9500,
    targetRetirementAge: 60,
    projectedFundAt60Php: 6850000,
    readinessScore: 68,
    readinessBand: "Building Momentum",
    recommendedModule: "Mid-Career Catch-Up & Inflation Cushioning",
    coachConsent: true,
  },
  {
    id: "emp-syn-02",
    employeeCode: "SYN-2027-0789",
    cohortHash: "sha256:3a2d...71f0",
    fullName: "Elena Reyes",
    email: "e.reyes@synthetic-oakwood.example",
    department: "Policy Administration",
    age: 31,
    ageBracket: "30–39",
    tenureYears: 4,
    tenureBracket: "3–5 yrs",
    monthlySalaryPhp: 46000,
    currentSavingsPhp: 310000,
    monthlyContributionPhp: 4800,
    targetRetirementAge: 60,
    projectedFundAt60Php: 5420000,
    readinessScore: 76,
    readinessBand: "On Track",
    recommendedModule: "Compounding Early & Emergency Reserve Sizing",
    coachConsent: true,
  },
  {
    id: "emp-syn-03",
    employeeCode: "SYN-2027-1104",
    cohortHash: "sha256:7e1c...44a9",
    fullName: "David Cruz",
    email: "d.cruz@synthetic-oakwood.example",
    department: "Branch Support",
    age: 52,
    ageBracket: "50–59",
    tenureYears: 18,
    tenureBracket: "15+ yrs",
    monthlySalaryPhp: 82000,
    currentSavingsPhp: 1890000,
    monthlyContributionPhp: 12000,
    targetRetirementAge: 60,
    projectedFundAt60Php: 4380000,
    readinessScore: 49,
    readinessBand: "Needs Attention",
    recommendedModule: "Pre-Retirement Healthcare & Capital Preservation",
    coachConsent: false,
  },
];

export function formatPhp(amount: number): string {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function maskName(fullName: string): string {
  return fullName
    .split(" ")
    .map((part) => (part.length > 1 ? `${part[0]}${"•".repeat(Math.min(part.length - 1, 4))}` : part))
    .join(" ");
}

export function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!domain) return "••••@••••";
  return `${local[0] ?? "•"}•••@${domain}`;
}

export interface EmployeeJourney {
  id: string;
  label: string;
  title: string;
  employeeSummary: string;
  employeeOutcome: string;
  awsFlowSteps: {
    tier: string;
    owner: string;
    detail: string;
  }[];
  securityNote: string;
}

export const EMPLOYEE_JOURNEYS: EmployeeJourney[] = [
  {
    id: "assessment",
    label: "Readiness Assessment",
    title: "Baseline your retirement picture in five minutes",
    employeeSummary:
      "Employees answer plain-language questions covering savings habits, target retirement age, dependents, and financial confidence—without uploading bank statements or sensitive account numbers.",
    employeeOutcome:
      "Generates a personal readiness score, highlights immediate gaps, and unlocks a tailored learning track.",
    awsFlowSteps: [
      {
        tier: "Tier 1 · Edge",
        owner: "Russell (Frontend) & Patrick (Cloud/WAF)",
        detail: "Static Next.js app served from private S3 via CloudFront OAC over TLS 1.3.",
      },
      {
        tier: "Tier 2 · Logic",
        owner: "Ardy (Assessment Engine) & Patrick (RBAC)",
        detail: "Cognito JWT verified; strict schema validation rejects malformed or injected payloads.",
      },
      {
        tier: "Tier 3 · Data",
        owner: "Hannz (DB) & Patrick (KMS)",
        detail: "Structured answers saved in RDS PostgreSQL (JSONB + relational tables) encrypted with KMS.",
      },
    ],
    securityNote:
      "Data minimization by design: only fields directly required for retirement readiness are collected, aligned with RA 10173.",
  },
  {
    id: "calculator",
    label: "Retirement Calculator",
    title: "Test monthly savings scenarios with deterministic math",
    employeeSummary:
      "Adjust retirement age, monthly savings, and expected living expenses to see how small contribution changes compound over 10 to 30 years.",
    employeeOutcome:
      "Produces transparent, repeatable financial projections employees can trust before speaking with a coach.",
    awsFlowSteps: [
      {
        tier: "Tier 2 · Deterministic Math",
        owner: "Karl (Financial Calculators & QA)",
        detail: "Exact compound-growth and pension formulas run inside isolated, unit-tested calculator modules—never guessed by AI.",
      },
      {
        tier: "Tier 2 · AI Explanation",
        owner: "Mark (AI & Process Automation)",
        detail: "Optional AI coaching receives anonymized scenario totals only—zero names, emails, or employee IDs.",
      },
      {
        tier: "Tier 3 · Audit",
        owner: "Patrick (Security) & Carl (IT Ops)",
        detail: "Every calculation event logs asynchronously to append-only DynamoDB audit storage and CloudWatch.",
      },
    ],
    securityNote:
      "Clear separation of responsibility: deterministic code handles every peso; AI only explains financial concepts in plain English.",
  },
  {
    id: "education",
    label: "Financial Education",
    title: "Turn readiness gaps into practical, self-paced lessons",
    employeeSummary:
      "Employees receive bite-sized modules matched to their life stage—from building an emergency cushion in their 30s to healthcare and capital preservation in their 50s.",
    employeeOutcome:
      "Tracks completion privately while giving Oakwood NBO anonymized cohort trends to plan wellness workshops.",
    awsFlowSteps: [
      {
        tier: "Tier 1 · Global Delivery",
        owner: "Russell (UI/UX) & Patrick (CDN)",
        detail: "Educational assets cached at CloudFront edge locations for < 2s load on office laptops and phones.",
      },
      {
        tier: "Tier 3 · Anonymized BI View",
        owner: "Melcrist (BI & Research)",
        detail: "Analytics queries read from a PII-stripped PostgreSQL view grouped by age bracket and department.",
      },
      {
        tier: "Operations · Continuity",
        owner: "Carl (IT Ops) & Patrick (DR)",
        detail: "Daily KMS-encrypted RDS snapshots with Point-in-Time Recovery (RPO < 5 min, RTO < 30 min).",
      },
    ],
    securityNote:
      "Even if a BI export or presentation deck is shared internally, no individual employee can ever be re-identified.",
  },
];

export interface ArchitectureTier {
  id: "tier-1" | "tier-2" | "tier-3";
  shortLabel: string;
  name: string;
  awsServices: string[];
  trustBoundary: string;
  purpose: string;
  ciaControls: {
    pillar: "Confidentiality" | "Integrity" | "Availability";
    control: string;
  }[];
  teamOwners: { name: string; role: string }[];
  prototypeCost: string;
  pilotCost: string;
  rationale: string;
}

export const ARCHITECTURE_TIERS: ArchitectureTier[] = [
  {
    id: "tier-1",
    shortLabel: "Tier 1 · Presentation",
    name: "Private S3 + CloudFront (OAC) + AWS WAF",
    awsServices: ["Amazon S3 (Private)", "Amazon CloudFront (OAC)", "AWS ACM (TLS 1.3)", "AWS WAF"],
    trustBoundary: "Public Edge Only — Never communicates directly with databases",
    purpose:
      "Delivers the compiled static Next.js frontend globally over HTTPS while blocking bots, SQLi/XSS payloads, and API floods before traffic reaches compute.",
    ciaControls: [
      { pillar: "Confidentiality", control: "S3 Block Public Access ON; only CloudFront OAC reads objects over TLS 1.3." },
      { pillar: "Integrity", control: "Strict CSP headers + AWS WAF managed rules block tampered payloads at edge." },
      { pillar: "Availability", control: "CloudFront edge caching absorbs traffic spikes and shields backend compute." },
    ],
    teamOwners: [
      { name: "Patrick Villamer", role: "OAC policy, WAF rules, HTTPS/ACM & CDN security" },
      { name: "Russell Estocado", role: "Responsive UI/UX & Next.js static frontend" },
    ],
    prototypeCost: "~$0 – $1 / mo (Free Tier)",
    pilotCost: "~$0 – $1 / mo",
    rationale:
      "Keeping the S3 bucket completely private and gating access strictly through CloudFront Origin Access Control prevents the most common cloud storage misconfiguration.",
  },
  {
    id: "tier-2",
    shortLabel: "Tier 2 · Application",
    name: "AWS App Runner (Modular Monolith) + Amazon Cognito",
    awsServices: [
      "AWS App Runner (Pilot)",
      "API Gateway + Lambda (Demo)",
      "Amazon Cognito (JWT/MFA)",
      "AWS Secrets Manager",
    ],
    trustBoundary: "Authenticated Logic Layer — Stateless JWT verification & RBAC guard on every route",
    purpose:
      "Runs containerized business logic (assessments, financial calculators, AI adapter) without managing raw EC2 servers or paying $73/mo for Kubernetes.",
    ciaControls: [
      { pillar: "Confidentiality", control: "Cognito short-lived JWTs + refresh token rotation; secrets rotated every 30–90 days." },
      { pillar: "Integrity", control: "Parameterized ORM queries + strict server-side input validation + isolated calculator QA." },
      { pillar: "Availability", control: "Auto-scaling containers with /health checks and zero 29-second Lambda API timeouts." },
    ],
    teamOwners: [
      { name: "Hannz Bruzo", role: "Core API, DB integration & workflow automation" },
      { name: "Ardy Jalina", role: "Full-stack features & assessment systems" },
      { name: "Karl Jaraba", role: "Deterministic financial calculators & QA" },
      { name: "Mark Marbella", role: "AI coaching adapter & process automation" },
    ],
    prototypeCost: "$0 / mo (Lambda Free Tier)",
    pilotCost: "~$3.50 – $7 / mo (0.25 vCPU, $0 when paused)",
    rationale:
      "Lambda is ideal for a $0 stateless demo, while App Runner gives our 8-intern team standard Docker APIs, clean PostgreSQL pooling, and room for Python AI libraries.",
  },
  {
    id: "tier-3",
    shortLabel: "Tier 3 · Data & Audit",
    name: "Amazon RDS PostgreSQL (Private VPC) + DynamoDB Audit",
    awsServices: [
      "Amazon RDS PostgreSQL",
      "Amazon VPC (Private Subnet)",
      "AWS KMS (Annual Key Rotation)",
      "Amazon DynamoDB (Audit Logs)",
    ],
    trustBoundary: "Zero Public Internet Access — Reachable only from Tier 2 Security Group",
    purpose:
      "Stores relational employee financial profiles with ACID integrity in PostgreSQL, separates anonymized BI views, and records tamper-evident audit logs in DynamoDB.",
    ciaControls: [
      { pillar: "Confidentiality", control: "Private VPC subnet, KMS AES-256 encryption with 365-day rotation, and PostgreSQL RLS." },
      { pillar: "Integrity", control: "ACID transactions for financial math; DynamoDB IAM allows PutItem only (append-only)." },
      { pillar: "Availability", control: "Daily encrypted RDS snapshots, Deletion Protection ON, and PITR (RPO < 5m, RTO < 30m)." },
    ],
    teamOwners: [
      { name: "Patrick Villamer", role: "VPC isolation, KMS rotation, PITR backups & IAM" },
      { name: "Melcrist Alvarez", role: "Anonymized cohort BI views & research analytics" },
      { name: "Carl Terry", role: "CloudWatch monitoring, operational runbooks & recovery" },
    ],
    prototypeCost: "$0 / mo (DynamoDB Always Free)",
    pilotCost: "$0 / mo first 12 mos (RDS t4g.micro Free Tier)",
    rationale:
      "Keeping PostgreSQL inside Oakwood's private AWS VPC avoids sending employee financial data over the public internet to external third-party databases.",
  },
];

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  endpoint: string;
  rule: string;
  status: number;
  outcome: "ALLOWED" | "BLOCKED";
  summary: string;
}

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: "aud-1003",
    timestamp: "09:14:22",
    actor: "bi-pipeline (service)",
    endpoint: "GET /v1/analytics/cohorts",
    rule: "PII-Anonymized View",
    status: 200,
    outcome: "ALLOWED",
    summary: "Returned 3 cohort aggregates; 0 PII columns exposed.",
  },
  {
    id: "aud-1002",
    timestamp: "09:11:08",
    actor: "emp-syn-01 (Employee)",
    endpoint: "POST /v1/calculators/projection",
    rule: "Cognito JWT + Owner Check",
    status: 200,
    outcome: "ALLOWED",
    summary: "Computed retirement projection for self (sub === owner_id).",
  },
  {
    id: "aud-1001",
    timestamp: "09:05:41",
    actor: "aws-kms (system)",
    endpoint: "SYSTEM /kms/key-status",
    rule: "Annual Key Rotation",
    status: 200,
    outcome: "ALLOWED",
    summary: "Verified active KMS CMK policy and RDS encryption state.",
  },
];

export interface ThreatScenario {
  id: string;
  label: string;
  attackType: string;
  actor: string;
  endpoint: string;
  samplePayload: string;
  ruleTriggered: string;
  status: number;
  responseSummary: string;
}

export const THREAT_SCENARIOS: ThreatScenario[] = [
  {
    id: "rate-limit",
    label: "Simulate Brute-Force Flood",
    attackType: "Credential Stuffing / API Flood",
    actor: "unauthenticated (203.0.113.42)",
    endpoint: "POST /v1/auth/login (124 req / 10s)",
    samplePayload: "{ email: 'm.santos@synthetic-oakwood.example', attempt: 124 }",
    ruleTriggered: "AWS WAF Rate-Based Rule",
    status: 429,
    responseSummary: "Blocked at CloudFront edge before reaching Cognito or App Runner.",
  },
  {
    id: "sqli",
    label: "Simulate SQLi / XSS Payload",
    attackType: "Injection in Assessment Field",
    actor: "emp-syn-02 (Employee)",
    endpoint: "POST /v1/assessments/submit",
    samplePayload: "{ notes: \"'; DROP TABLE employee_profiles; --\" }",
    ruleTriggered: "WAF SQLi Rule + Schema Validator",
    status: 400,
    responseSummary: "Rejected malicious input; parameterized ORM prevented query execution.",
  },
  {
    id: "idor",
    label: "Simulate Cross-Tenant Access",
    attackType: "Privilege Escalation / IDOR",
    actor: "emp-syn-02 (Employee)",
    endpoint: "GET /v1/employees/emp-syn-03/salary",
    samplePayload: "JWT sub=emp-syn-02 requested record owner=emp-syn-03",
    ruleTriggered: "RBAC Guard + PostgreSQL RLS",
    status: 403,
    responseSummary: "Denied cross-tenant read; owner mismatch logged to DynamoDB audit stream.",
  },
];
