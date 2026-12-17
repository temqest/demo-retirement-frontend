export type Department =
  | "Operations"
  | "Engineering"
  | "Finance"
  | "Customer Care"
  | "Sales & Marketing";

export type AgeBracket = "20–29" | "30–39" | "40–49" | "50+";

export interface CohortRecord {
  id: string;
  department: Department;
  ageBracket: AgeBracket;
  headcount: number;
  participants: number;
  avgScore: number;
  tiers: {
    strong: number;
    onTrack: number;
    building: number;
    starting: number;
  };
  gaps: {
    emergencyReserve: number; // % needing support
    sssClarity: number;
    healthcarePrep: number;
    savingsHabit: number;
  };
}

export const DEPARTMENTS: Department[] = [
  "Operations",
  "Engineering",
  "Finance",
  "Customer Care",
  "Sales & Marketing",
];

export const AGE_BRACKETS: AgeBracket[] = ["20–29", "30–39", "40–49", "50+"];

/**
 * Strictly anonymized synthetic cohort dataset (all groups n >= 10).
 * Zero raw employee PII or individual salaries.
 */
export const COHORT_RECORDS: CohortRecord[] = [
  {
    id: "ops-20",
    department: "Operations",
    ageBracket: "20–29",
    headcount: 34,
    participants: 24,
    avgScore: 52,
    tiers: { strong: 2, onTrack: 7, building: 9, starting: 6 },
    gaps: { emergencyReserve: 62, sssClarity: 58, healthcarePrep: 48, savingsHabit: 54 },
  },
  {
    id: "ops-30",
    department: "Operations",
    ageBracket: "30–39",
    headcount: 42,
    participants: 33,
    avgScore: 61,
    tiers: { strong: 5, onTrack: 13, building: 11, starting: 4 },
    gaps: { emergencyReserve: 46, sssClarity: 44, healthcarePrep: 56, savingsHabit: 40 },
  },
  {
    id: "ops-40",
    department: "Operations",
    ageBracket: "40–49",
    headcount: 28,
    participants: 23,
    avgScore: 66,
    tiers: { strong: 5, onTrack: 10, building: 6, starting: 2 },
    gaps: { emergencyReserve: 34, sssClarity: 32, healthcarePrep: 64, savingsHabit: 30 },
  },
  {
    id: "ops-50",
    department: "Operations",
    ageBracket: "50+",
    headcount: 16,
    participants: 14,
    avgScore: 73,
    tiers: { strong: 5, onTrack: 6, building: 2, starting: 1 },
    gaps: { emergencyReserve: 22, sssClarity: 20, healthcarePrep: 58, savingsHabit: 24 },
  },
  {
    id: "eng-20",
    department: "Engineering",
    ageBracket: "20–29",
    headcount: 32,
    participants: 26,
    avgScore: 58,
    tiers: { strong: 4, onTrack: 9, building: 9, starting: 4 },
    gaps: { emergencyReserve: 44, sssClarity: 60, healthcarePrep: 50, savingsHabit: 38 },
  },
  {
    id: "eng-30",
    department: "Engineering",
    ageBracket: "30–39",
    headcount: 36,
    participants: 30,
    avgScore: 69,
    tiers: { strong: 8, onTrack: 14, building: 6, starting: 2 },
    gaps: { emergencyReserve: 30, sssClarity: 42, healthcarePrep: 52, savingsHabit: 26 },
  },
  {
    id: "eng-40",
    department: "Engineering",
    ageBracket: "40–49",
    headcount: 18,
    participants: 15,
    avgScore: 74,
    tiers: { strong: 6, onTrack: 6, building: 2, starting: 1 },
    gaps: { emergencyReserve: 20, sssClarity: 28, healthcarePrep: 56, savingsHabit: 22 },
  },
  {
    id: "fin-20",
    department: "Finance",
    ageBracket: "20–29",
    headcount: 16,
    participants: 14,
    avgScore: 65,
    tiers: { strong: 3, onTrack: 6, building: 4, starting: 1 },
    gaps: { emergencyReserve: 32, sssClarity: 36, healthcarePrep: 42, savingsHabit: 28 },
  },
  {
    id: "fin-30",
    department: "Finance",
    ageBracket: "30–39",
    headcount: 24,
    participants: 21,
    avgScore: 74,
    tiers: { strong: 7, onTrack: 10, building: 3, starting: 1 },
    gaps: { emergencyReserve: 22, sssClarity: 24, healthcarePrep: 46, savingsHabit: 18 },
  },
  {
    id: "fin-40",
    department: "Finance",
    ageBracket: "40–49",
    headcount: 18,
    participants: 16,
    avgScore: 78,
    tiers: { strong: 7, onTrack: 6, building: 2, starting: 1 },
    gaps: { emergencyReserve: 16, sssClarity: 18, healthcarePrep: 48, savingsHabit: 15 },
  },
  {
    id: "care-20",
    department: "Customer Care",
    ageBracket: "20–29",
    headcount: 38,
    participants: 27,
    avgScore: 49,
    tiers: { strong: 1, onTrack: 6, building: 12, starting: 8 },
    gaps: { emergencyReserve: 68, sssClarity: 64, healthcarePrep: 54, savingsHabit: 62 },
  },
  {
    id: "care-30",
    department: "Customer Care",
    ageBracket: "30–39",
    headcount: 30,
    participants: 23,
    avgScore: 58,
    tiers: { strong: 3, onTrack: 8, building: 8, starting: 4 },
    gaps: { emergencyReserve: 52, sssClarity: 50, healthcarePrep: 60, savingsHabit: 46 },
  },
  {
    id: "care-40",
    department: "Customer Care",
    ageBracket: "40–49",
    headcount: 14,
    participants: 11,
    avgScore: 63,
    tiers: { strong: 2, onTrack: 5, building: 3, starting: 1 },
    gaps: { emergencyReserve: 38, sssClarity: 36, healthcarePrep: 66, savingsHabit: 34 },
  },
  {
    id: "sales-20",
    department: "Sales & Marketing",
    ageBracket: "20–29",
    headcount: 22,
    participants: 16,
    avgScore: 55,
    tiers: { strong: 2, onTrack: 5, building: 6, starting: 3 },
    gaps: { emergencyReserve: 56, sssClarity: 58, healthcarePrep: 46, savingsHabit: 48 },
  },
  {
    id: "sales-30",
    department: "Sales & Marketing",
    ageBracket: "30–39",
    headcount: 24,
    participants: 19,
    avgScore: 64,
    tiers: { strong: 4, onTrack: 8, building: 5, starting: 2 },
    gaps: { emergencyReserve: 40, sssClarity: 42, healthcarePrep: 54, savingsHabit: 36 },
  },
  {
    id: "sales-50",
    department: "Sales & Marketing",
    ageBracket: "50+",
    headcount: 12,
    participants: 10,
    avgScore: 71,
    tiers: { strong: 3, onTrack: 4, building: 2, starting: 1 },
    gaps: { emergencyReserve: 26, sssClarity: 24, healthcarePrep: 62, savingsHabit: 24 },
  },
];

export interface AggregatedCohortStats {
  headcount: number;
  participants: number;
  participationRate: number;
  avgScore: number;
  tiers: {
    strong: number;
    onTrack: number;
    building: number;
    starting: number;
  };
  gaps: {
    emergencyReserve: number;
    sssClarity: number;
    healthcarePrep: number;
    savingsHabit: number;
  };
}

export function aggregateCohorts(records: CohortRecord[]): AggregatedCohortStats {
  if (records.length === 0) {
    return {
      headcount: 0,
      participants: 0,
      participationRate: 0,
      avgScore: 0,
      tiers: { strong: 0, onTrack: 0, building: 0, starting: 0 },
      gaps: { emergencyReserve: 0, sssClarity: 0, healthcarePrep: 0, savingsHabit: 0 },
    };
  }

  let headcount = 0;
  let participants = 0;
  let weightedScore = 0;
  let emergencySum = 0;
  let sssSum = 0;
  let healthSum = 0;
  let savingsSum = 0;
  const tiers = { strong: 0, onTrack: 0, building: 0, starting: 0 };

  for (const r of records) {
    headcount += r.headcount;
    participants += r.participants;
    weightedScore += r.avgScore * r.participants;
    emergencySum += r.gaps.emergencyReserve * r.participants;
    sssSum += r.gaps.sssClarity * r.participants;
    healthSum += r.gaps.healthcarePrep * r.participants;
    savingsSum += r.gaps.savingsHabit * r.participants;
    tiers.strong += r.tiers.strong;
    tiers.onTrack += r.tiers.onTrack;
    tiers.building += r.tiers.building;
    tiers.starting += r.tiers.starting;
  }

  const denom = Math.max(1, participants);
  return {
    headcount,
    participants,
    participationRate: headcount > 0 ? Math.round((participants / headcount) * 100) : 0,
    avgScore: Math.round(weightedScore / denom),
    tiers,
    gaps: {
      emergencyReserve: Math.round(emergencySum / denom),
      sssClarity: Math.round(sssSum / denom),
      healthcarePrep: Math.round(healthSum / denom),
      savingsHabit: Math.round(savingsSum / denom),
    },
  };
}

export function buildAnonymizedCsv(records: CohortRecord[]): string {
  const header = [
    "Department",
    "Age Bracket",
    "Headcount",
    "Participants",
    "Participation %",
    "Avg Readiness Score",
    "Emergency Reserve Gap %",
    "SSS & Benefits Gap %",
    "Healthcare Prep Gap %",
    "Savings Habit Gap %",
  ];
  const rows = records.map((r) => [
    `"${r.department}"`,
    `"${r.ageBracket}"`,
    r.headcount,
    r.participants,
    Math.round((r.participants / Math.max(1, r.headcount)) * 100),
    r.avgScore,
    r.gaps.emergencyReserve,
    r.gaps.sssClarity,
    r.gaps.healthcarePrep,
    r.gaps.savingsHabit,
  ]);
  return [header.join(","), ...rows.map((row) => row.join(","))].join("\n");
}

export type CoachingStatus = "Pending" | "Scheduled" | "Completed";

export interface CoachingRequest {
  id: string;
  maskedCode: string;
  department: Department;
  ageBracket: AgeBracket;
  readinessScore: number;
  readinessTier: string;
  primaryTopic: string;
  requestedAt: string;
  status: CoachingStatus;
  talkingPoints: string[];
  isLiveEmployeeSync?: boolean;
}

export const INITIAL_COACHING_REQUESTS: CoachingRequest[] = [
  {
    id: "req-1",
    maskedCode: "EMP-4821",
    department: "Operations",
    ageBracket: "40–49",
    readinessScore: 62,
    readinessTier: "On Track",
    primaryTopic: "Healthcare planning before age 60",
    requestedAt: "2 days ago",
    status: "Pending",
    talkingPoints: [
      "Review transition options when employer HMO ends at retirement.",
      "Discuss allocating a separate long-term health reserve alongside MP2.",
      "No raw salary or account numbers are visible in this brief.",
    ],
  },
  {
    id: "req-2",
    maskedCode: "EMP-3109",
    department: "Customer Care",
    ageBracket: "20–29",
    readinessScore: 44,
    readinessTier: "Building Momentum",
    primaryTopic: "Starter emergency fund & payday automation",
    requestedAt: "3 days ago",
    status: "Pending",
    talkingPoints: [
      "Focus on reaching a 1-month essential cushion before investment risk.",
      "Walk through automated 5% payday transfers.",
      "Share the Foundations emergency reserve reading guide.",
    ],
  },
  {
    id: "req-3",
    maskedCode: "EMP-5914",
    department: "Engineering",
    ageBracket: "30–39",
    readinessScore: 71,
    readinessTier: "On Track",
    primaryTopic: "Voluntary MP2 vs. diversified long-term funds",
    requestedAt: "5 days ago",
    status: "Scheduled",
    talkingPoints: [
      "Compare 5-year MP2 horizons with long-term balanced growth options.",
      "Stress-test target retirement age under a 5% conservative return.",
    ],
  },
  {
    id: "req-4",
    maskedCode: "EMP-1208",
    department: "Sales & Marketing",
    ageBracket: "50+",
    readinessScore: 76,
    readinessTier: "On Track",
    primaryTopic: "Final-decade drawdown & SSS timeline check",
    requestedAt: "1 week ago",
    status: "Completed",
    talkingPoints: [
      "Verify My.SSS posted contributions and 120-month pension eligibility.",
      "Review gradual shift toward capital preservation in the final 5 years.",
    ],
  },
];

export type CampaignStatus = "Active" | "Scheduled" | "Draft";

export interface WellnessCampaign {
  id: string;
  title: string;
  targetCohort: string;
  format: string;
  status: CampaignStatus;
  enrolled: number;
  summary: string;
}

export const INITIAL_CAMPAIGNS: WellnessCampaign[] = [
  {
    id: "camp-1",
    title: "Mid-Career Healthcare Planning Workshop",
    targetCohort: "Ages 40–49 · All Departments",
    format: "45-min virtual session",
    status: "Active",
    enrolled: 68,
    summary:
      "Addresses the #1 readiness gap for employees in their 40s: preparing for medical costs after employer HMO coverage ends.",
  },
  {
    id: "camp-2",
    title: "SSS & Voluntary MP2 Benefits Refresher",
    targetCohort: "Ages 20–39 · Operations & Customer Care",
    format: "Interactive Q&A + guide pack",
    status: "Active",
    enrolled: 94,
    summary:
      "Plain-language walkthrough of checking My.SSS contributions and layering small voluntary savings early.",
  },
  {
    id: "camp-3",
    title: "Pre-Retirement 50+ Transition Series",
    targetCohort: "Ages 50+ · All Departments",
    format: "3-part small-group clinic",
    status: "Scheduled",
    enrolled: 31,
    summary:
      "Focused guidance on debt-free transition, drawdown pacing, and scheduling optional 1-on-1 coaching sessions.",
  },
  {
    id: "camp-4",
    title: "New Hire Financial Foundations Nudge",
    targetCohort: "Tenure < 1 year · All Departments",
    format: "Automated onboarding email",
    status: "Draft",
    enrolled: 0,
    summary:
      "Invites new employees to complete the 5-minute readiness check during their first 90 days.",
  },
];
