export interface EstimatorInputs {
  currentAge: number;
  retirementAge: number;
  currentSavingsPhp: number;
  monthlySavingsPhp: number;
}

export interface EstimatorPreset {
  id: string;
  label: string;
  note: string;
  values: EstimatorInputs;
}

export const ESTIMATOR_PRESETS: EstimatorPreset[] = [
  {
    id: "early",
    label: "Starting out (28)",
    note: "Time is your biggest advantage—steady monthly habits compound quietly.",
    values: {
      currentAge: 28,
      retirementAge: 60,
      currentSavingsPhp: 120000,
      monthlySavingsPhp: 5000,
    },
  },
  {
    id: "mid",
    label: "Mid-career (40)",
    note: "Peak earning years are the clearest window to close your retirement gap.",
    values: {
      currentAge: 40,
      retirementAge: 60,
      currentSavingsPhp: 850000,
      monthlySavingsPhp: 10000,
    },
  },
  {
    id: "pre",
    label: "Nearing 60 (52)",
    note: "Focus shifts toward protecting capital and planning healthcare reserves.",
    values: {
      currentAge: 52,
      retirementAge: 62,
      currentSavingsPhp: 2100000,
      monthlySavingsPhp: 15000,
    },
  },
];

export interface RetirementEstimate {
  yearsToGrow: number;
  totalContributedPhp: number;
  estimatedGrowthPhp: number;
  projectedFundPhp: number;
  estimatedMonthlyIncomePhp: number;
  contributionSharePercent: number;
  guidance: string;
}

/**
 * Deterministic compound-growth projection assuming a modest 6% illustrative
 * annual return compounded monthly, drawn down evenly across 20 retirement years.
 */
export function calculateRetirementEstimate(
  inputs: EstimatorInputs,
  annualReturnRate = 0.06
): RetirementEstimate {
  const yearsToGrow = Math.max(1, inputs.retirementAge - inputs.currentAge);
  const months = yearsToGrow * 12;
  const monthlyRate = annualReturnRate / 12;

  const futureCurrentSavings =
    inputs.currentSavingsPhp * Math.pow(1 + monthlyRate, months);
  const futureMonthlySeries =
    monthlyRate > 0
      ? inputs.monthlySavingsPhp *
        ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate)
      : inputs.monthlySavingsPhp * months;

  const projectedFundPhp = Math.round(futureCurrentSavings + futureMonthlySeries);
  const totalContributedPhp = Math.round(
    inputs.currentSavingsPhp + inputs.monthlySavingsPhp * months
  );
  const estimatedGrowthPhp = Math.max(0, projectedFundPhp - totalContributedPhp);
  const estimatedMonthlyIncomePhp = Math.round(projectedFundPhp / (20 * 12));
  const contributionSharePercent =
    projectedFundPhp > 0
      ? Math.min(100, Math.max(8, Math.round((totalContributedPhp / projectedFundPhp) * 100)))
      : 100;

  let guidance =
    "You have a steady foundation. Reviewing your monthly contribution once a year after salary adjustments helps keep pace with inflation.";
  if (estimatedMonthlyIncomePhp < 20000) {
    guidance =
      "Adding even ₱2,000 more per month—or extending your target age by two years—can meaningfully lift your monthly retirement income.";
  } else if (estimatedMonthlyIncomePhp >= 45000) {
    guidance =
      "Your projected monthly cushion is strong. Consider pairing this with a dedicated healthcare reserve so medical costs never erode your savings.";
  }

  return {
    yearsToGrow,
    totalContributedPhp,
    estimatedGrowthPhp,
    projectedFundPhp,
    estimatedMonthlyIncomePhp,
    contributionSharePercent,
    guidance,
  };
}

export function formatPhp(amount: number): string {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(amount);
}

export interface LifeStageGuide {
  stage: string;
  headline: string;
  summary: string;
  priorities: string[];
}

export const LIFE_STAGE_GUIDES: LifeStageGuide[] = [
  {
    stage: "In your 20s and 30s",
    headline: "Build the habit before the numbers feel big",
    summary:
      "Early career salaries rarely feel spacious, yet every peso saved in your 20s and 30s has decades to compound.",
    priorities: [
      "Set aside three to six months of essential living costs first.",
      "Automate a modest monthly retirement transfer on payday.",
      "Learn how SSS benefits work—and why they rarely cover full living expenses alone.",
    ],
  },
  {
    stage: "In your 40s",
    headline: "Turn peak earning years into lasting momentum",
    summary:
      "With family commitments and mortgage or tuition costs competing for attention, clarity matters more than perfection.",
    priorities: [
      "Redirect a share of every annual raise straight into retirement savings.",
      "Audit high-interest debt so interest stops competing with your future income.",
      "Check whether your life and health coverage still fits your dependents.",
    ],
  },
  {
    stage: "Approaching your 50s and 60s",
    headline: "Shift from pure growth to reliable income",
    summary:
      "The final decade before retirement is about protecting what you built and mapping out real monthly cash flow.",
    priorities: [
      "Separate your next five years of retirement spending from volatile assets.",
      "Plan explicitly for post-employment healthcare and HMO transitions.",
      "Practice living on your projected retirement budget a year before stepping back.",
    ],
  },
];

export type GuideCategory = "All" | "Retirement" | "Savings" | "Protection";

export interface EducationGuide {
  id: string;
  category: Exclude<GuideCategory, "All">;
  title: string;
  readTime: string;
  summary: string;
  keyTakeaways: string[];
}

export const EDUCATION_GUIDES: EducationGuide[] = [
  {
    id: "sss-gap",
    category: "Retirement",
    title: "Closing the gap between SSS pension and real monthly living costs",
    readTime: "4 min read",
    summary:
      "Understand what statutory pensions typically replace—and how to calculate the personal fund you need alongside them.",
    keyTakeaways: [
      "Estimate your essential monthly expenses in retirement (housing, food, utilities, medicine) before picking a target fund.",
      "Treat SSS or company retirement benefits as your floor, not your entire plan.",
      "Review your contribution history early so there are no surprises at age 60.",
    ],
  },
  {
    id: "emergency-reserve",
    category: "Savings",
    title: "Why a 6-month emergency cushion protects your retirement fund",
    readTime: "3 min read",
    summary:
      "The biggest threat to long-term retirement savings is having to withdraw them early during an unexpected family expense.",
    keyTakeaways: [
      "Keep emergency funds liquid and separate from long-term retirement accounts.",
      "Start with a one-month milestone if six months feels daunting—consistency beats speed.",
      "Replenish the reserve immediately after any withdrawal before resuming extra investments.",
    ],
  },
  {
    id: "small-increases",
    category: "Savings",
    title: "What an extra ₱2,000 a month quietly does over fifteen years",
    readTime: "3 min read",
    summary:
      "A clear look at why small, sustainable step-ups beat waiting for a windfall to start preparing.",
    keyTakeaways: [
      "At an illustrative 6% annual return, ₱2,000/month adds roughly ₱580,000 over 15 years—more than ₱220,000 from growth alone.",
      "Tying increases to annual raises keeps your day-to-day lifestyle unchanged.",
      "Automated transfers remove willpower from the equation.",
    ],
  },
  {
    id: "healthcare-50s",
    category: "Protection",
    title: "Planning for healthcare after employer HMO coverage ends",
    readTime: "5 min read",
    summary:
      "Medical inflation outpaces general prices. Preparing a dedicated health buffer keeps retirement income intact.",
    keyTakeaways: [
      "Check when your company HMO expires upon retirement and what senior plans cost independently.",
      "Consider earmarking a dedicated medical fund separate from everyday living cash flow.",
      "Preventive checkups in your 40s and 50s are one of the highest-return financial decisions.",
    ],
  },
  {
    id: "inflation-reality",
    category: "Retirement",
    title: "Thinking about inflation in plain terms, not spreadsheets",
    readTime: "4 min read",
    summary:
      "Why ₱30,000 today will not buy the same groceries in 2045—and how to adjust your target calmly.",
    keyTakeaways: [
      "Everyday costs roughly double every 18 to 20 years at 3.5–4% inflation.",
      "Leaving long-term retirement money purely in near-zero savings accounts quietly loses purchasing power.",
      "Re-running your readiness estimate once a year keeps your plan grounded in current prices.",
    ],
  },
  {
    id: "family-protection",
    category: "Protection",
    title: "Protecting dependents while you are still building your nest egg",
    readTime: "4 min read",
    summary:
      "How to match protection coverage to the years your family actually depends on your income.",
    keyTakeaways: [
      "Prioritize income replacement for dependents before complex financial products.",
      "Review beneficiaries whenever major life milestones happen.",
      "Keep protection and retirement goals clearly separated so you know what each peso is doing.",
    ],
  },
];
