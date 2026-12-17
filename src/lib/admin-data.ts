export interface ServiceHealth {
  id: string;
  tier: "Presentation" | "Application" | "Data & Audit" | "Edge & Auth";
  name: string;
  detail: string;
  status: "Operational" | "Degraded";
  latencyMs: number;
  encryption: string;
}

export const SERVICE_HEALTH_ITEMS: ServiceHealth[] = [
  {
    id: "cdn",
    tier: "Presentation",
    name: "CloudFront CDN + Private S3 (OAC)",
    detail: "Static web assets served over HTTPS with S3 Block Public Access ON",
    status: "Operational",
    latencyMs: 38,
    encryption: "TLS 1.3",
  },
  {
    id: "waf",
    tier: "Edge & Auth",
    name: "AWS WAF + Cognito Auth",
    detail: "Rate limiting, SQLi/XSS rules, JWT validation & Admin MFA",
    status: "Operational",
    latencyMs: 24,
    encryption: "RS256 JWT",
  },
  {
    id: "api",
    tier: "Application",
    name: "Core API (App Runner)",
    detail: "Assessment engine, deterministic calculators, and RBAC guard",
    status: "Operational",
    latencyMs: 112,
    encryption: "TLS 1.3",
  },
  {
    id: "rds",
    tier: "Data & Audit",
    name: "RDS PostgreSQL (Private VPC)",
    detail: "Isolated subnet, Row-Level Security (RLS), automated PITR backups",
    status: "Operational",
    latencyMs: 14,
    encryption: "AES-256 / KMS",
  },
  {
    id: "ddb",
    tier: "Data & Audit",
    name: "DynamoDB Audit Ledger",
    detail: "Append-only IAM policy (PutItem only; Update/Delete denied)",
    status: "Operational",
    latencyMs: 9,
    encryption: "AES-256 / KMS",
  },
];

export interface ManagedKey {
  id: string;
  name: string;
  service: string;
  version: number;
  schedule: string;
  lastRotated: string;
  purpose: string;
}

export const INITIAL_MANAGED_KEYS: ManagedKey[] = [
  {
    id: "kms-rds",
    name: "Primary Data-at-Rest CMK",
    service: "AWS KMS",
    version: 3,
    schedule: "Automatic every 365 days",
    lastRotated: "Nov 14, 2026",
    purpose: "Encrypts RDS PostgreSQL storage, snapshots, and DynamoDB audit tables.",
  },
  {
    id: "sm-db",
    name: "PostgreSQL Application Credentials",
    service: "AWS Secrets Manager",
    version: 12,
    schedule: "Automatic every 30 days",
    lastRotated: "Dec 01, 2026",
    purpose: "Zero-downtime credential rotation between App Runner and private RDS.",
  },
  {
    id: "cognito-jwt",
    name: "Access & Refresh Token Signing Key",
    service: "Amazon Cognito",
    version: 5,
    schedule: "Short-lived 30m JWTs + Refresh rotation",
    lastRotated: "Dec 10, 2026",
    purpose: "Signs stateless employee, HR, and MFA-verified admin session tokens.",
  },
];

export interface SecurityGuardrail {
  id: string;
  title: string;
  description: string;
  status: string;
}

export const SECURITY_GUARDRAILS: SecurityGuardrail[] = [
  {
    id: "s3-bpa",
    title: "S3 Block Public Access & OAC",
    description: "Frontend bucket is strictly private; only CloudFront OAC can fetch objects.",
    status: "Enforced",
  },
  {
    id: "vpc-rds",
    title: "Private VPC Database Isolation",
    description: "RDS PostgreSQL has zero public IP and accepts traffic solely from App Runner SG.",
    status: "Enforced",
  },
  {
    id: "rds-del",
    title: "RDS Deletion Protection & PITR",
    description: "Accidental database deletion blocked; continuous 5-minute RPO recovery enabled.",
    status: "Enforced",
  },
  {
    id: "admin-mfa",
    title: "MFA-Protected Admin Access",
    description: "System Admin and IT Ops sessions require hardware or authenticator MFA verification.",
    status: "Enforced",
  },
  {
    id: "audit-immutable",
    title: "Append-Only Audit Trail IAM Policy",
    description: "Application role permits PutItem only; UpdateItem and DeleteItem are explicitly denied.",
    status: "Enforced",
  },
];

export type AuditSeverity = "Info" | "Warning" | "Critical";
export type AuditOutcome = "Allowed" | "Blocked";

export interface AuditEvent {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  resource: string;
  severity: AuditSeverity;
  outcome: AuditOutcome;
}

export const INITIAL_AUDIT_EVENTS: AuditEvent[] = [
  {
    id: "aud-106",
    timestamp: "2026-12-17 14:42 UTC",
    actor: "hr.wellness@company.com",
    action: "EXPORT_ANONYMIZED_COHORTS",
    resource: "bi_view.cohort_readiness (n >= 10)",
    severity: "Info",
    outcome: "Allowed",
  },
  {
    id: "aud-105",
    timestamp: "2026-12-17 13:18 UTC",
    actor: "external_probe (203.0.113.42)",
    action: "WAF_SQLI_PATTERN_DETECTED",
    resource: "/api/v1/assessments",
    severity: "Critical",
    outcome: "Blocked",
  },
  {
    id: "aud-104",
    timestamp: "2026-12-17 11:05 UTC",
    actor: "hr.wellness@company.com",
    action: "READ_RAW_EMPLOYEE_SALARY",
    resource: "rds.employee_profiles (RBAC Guard)",
    severity: "Warning",
    outcome: "Blocked",
  },
  {
    id: "aud-103",
    timestamp: "2026-12-17 09:00 UTC",
    actor: "aws-rds-backup-service",
    action: "AUTOMATED_SNAPSHOT_COMPLETE",
    resource: "rds-prod-retire (AES-256 KMS)",
    severity: "Info",
    outcome: "Allowed",
  },
  {
    id: "aud-102",
    timestamp: "2026-12-16 21:30 UTC",
    actor: "patrick.admin@company.com",
    action: "MFA_SESSION_VERIFIED",
    resource: "cognito.admin_pool",
    severity: "Info",
    outcome: "Allowed",
  },
  {
    id: "aud-101",
    timestamp: "2026-12-16 18:12 UTC",
    actor: "app-runner-service-role",
    action: "DELETE_AUDIT_RECORD_TEST",
    resource: "dynamodb.audit_logs (IAM Deny)",
    severity: "Warning",
    outcome: "Blocked",
  },
];

export interface RbacPolicyRow {
  role: string;
  scope: string;
  piiAccess: string;
  authRequirement: string;
}

export const RBAC_POLICY_MATRIX: RbacPolicyRow[] = [
  {
    role: "Employee",
    scope: "Own assessments, calculator projections, and learning progress only",
    piiAccess: "Self only (user_id === jwt.sub)",
    authRequirement: "Email + Password / SSO",
  },
  {
    role: "HR & Wellness / Coach",
    scope: "Anonymized cohort analytics (n ≥ 10) & opt-in coaching summaries",
    piiAccess: "Masked summary with explicit consent",
    authRequirement: "SSO + Role Claim",
  },
  {
    role: "BI & AI Services",
    scope: "Cohort trends and educational recommendation context",
    piiAccess: "Zero raw PII (anonymized view only)",
    authRequirement: "Scoped IAM Service Role",
  },
  {
    role: "System Admin / IT Ops",
    scope: "Health monitoring, key rotation, backups, audit logs, content status",
    piiAccess: "Metadata & logs only (no raw financial figures)",
    authRequirement: "MFA-Enforced Admin Pool",
  },
];
