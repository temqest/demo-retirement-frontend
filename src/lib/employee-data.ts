export interface AssessmentOption {
  label: string;
  helper: string;
  points: number;
}

export interface AssessmentQuestion {
  id: string;
  prompt: string;
  subtitle: string;
  options: AssessmentOption[];
}

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: "savings_habit",
    prompt: "How consistently are you able to set money aside each month?",
    subtitle: "Think about your typical pay periods over the last 6 months.",
    options: [
      {
        label: "Not saving yet",
        helper: "Most income goes to current obligations",
        points: 4,
      },
      {
        label: "Occasionally when there’s extra",
        helper: "Some months yes, some months no",
        points: 10,
      },
      {
        label: "Regularly, around 5%–10% of pay",
        helper: "A steady monthly habit is forming",
        points: 15,
      },
      {
        label: "Automatically, 15% or more",
        helper: "Dedicated savings or investment contributions",
        points: 20,
      },
    ],
  },
  {
    id: "emergency_buffer",
    prompt: "How many months of essential expenses does your emergency fund cover?",
    subtitle: "Includes housing, food, utilities, and family support.",
    options: [
      {
        label: "Less than 1 month",
        helper: "An unexpected expense would feel tight",
        points: 4,
      },
      {
        label: "1 to 2 months",
        helper: "A starter cushion is in place",
        points: 10,
      },
      {
        label: "3 to 5 months",
        helper: "Covers most short-term surprises",
        points: 16,
      },
      {
        label: "6 months or more",
        helper: "Strong liquid buffer separate from retirement",
        points: 20,
      },
    ],
  },
  {
    id: "retirement_balance",
    prompt: "Roughly how much have you set aside specifically for long-term retirement?",
    subtitle: "Include voluntary funds (e.g. Pag-IBIG MP2, UITFs, index funds, personal savings).",
    options: [
      {
        label: "Just starting out (under ₱50,000)",
        helper: "Building the foundation",
        points: 5,
      },
      {
        label: "₱50,000 – ₱250,000",
        helper: "Early momentum",
        points: 11,
      },
      {
        label: "₱250,000 – ₱1,000,000",
        helper: "Meaningful compounding base",
        points: 16,
      },
      {
        label: "Over ₱1,000,000",
        helper: "Well-established long-term reserve",
        points: 20,
      },
    ],
  },
  {
    id: "benefits_clarity",
    prompt: "How clear are you on your SSS pension and workplace retirement benefits?",
    subtitle: "Knowing your baseline helps you plan the remaining gap calmly.",
    options: [
      {
        label: "Not sure what I’m entitled to",
        helper: "Haven’t checked contributions or benefit rules",
        points: 5,
      },
      {
        label: "Have a rough idea",
        helper: "Know contributions exist, not the estimated payout",
        points: 11,
      },
      {
        label: "Checked within the last year",
        helper: "Aware of active contributions and basic rules",
        points: 16,
      },
      {
        label: "Clear estimate factored into my plan",
        helper: "Verified online records and retirement timeline",
        points: 20,
      },
    ],
  },
  {
    id: "healthcare_prep",
    prompt: "How prepared do you feel for healthcare costs after you stop working?",
    subtitle: "Employer HMOs typically end at retirement, making early awareness valuable.",
    options: [
      {
        label: "Haven’t thought about it yet",
        helper: "Relying only on current employer HMO",
        points: 4,
      },
      {
        label: "Aware it’s important, no plan yet",
        helper: "Want to learn practical options",
        points: 10,
      },
      {
        label: "Building a dedicated health reserve",
        helper: "Setting aside funds or reviewing coverage",
        points: 16,
      },
      {
        label: "Covered by long-term health plan & reserve",
        helper: "Protected beyond active employment",
        points: 20,
      },
    ],
  },
];

export interface ReadinessTier {
  label: string;
  tone: "amber" | "teal";
  summary: string;
  recommendations: string[];
}

export function getReadinessTier(score: number): ReadinessTier {
  if (score >= 80) {
    return {
      label: "Strong Foundation",
      tone: "teal",
      summary:
        "Your habits, buffer, and long-term awareness put you in a steady position. Focus on protecting purchasing power and reviewing healthcare coverage.",
      recommendations: [
        "Stress-test your target retirement age under a 5% conservative return in the Calculator.",
        "Review your post-employment healthcare reserve to ensure inflation resilience.",
        "Revisit your readiness check once a year or after major career milestones.",
      ],
    };
  }
  if (score >= 60) {
    return {
      label: "On Track",
      tone: "teal",
      summary:
        "You have meaningful momentum in place. Small, consistent increases to your monthly contribution and clarity on benefits will widen your safety margin.",
      recommendations: [
        "Use the Retirement Calculator to see how adding ₱1,500–₱2,500/month shifts your nest egg.",
        "Verify your SSS contribution count and explore voluntary MP2 savings.",
        "Aim to keep 6 months of essentials in a liquid emergency reserve.",
      ],
    };
  }
  if (score >= 40) {
    return {
      label: "Building Momentum",
      tone: "amber",
      summary:
        "You’ve started thinking ahead—which is the hardest step. Automating even a modest monthly transfer and securing a 3-month buffer will create quick clarity.",
      recommendations: [
        "Start with an automatic payday transfer—even 5% builds lasting momentum.",
        "Read the 4-minute guide on building a 6-month emergency reserve.",
        "Run a baseline projection in the Calculator to pick a realistic monthly target.",
      ],
    };
  }
  return {
    label: "Getting Started",
    tone: "amber",
    summary:
      "Every strong retirement plan starts with a calm look at today. Focus on one manageable habit at a time rather than trying to solve everything at once.",
    recommendations: [
      "Build a starter 1-month emergency cushion before taking on investment risk.",
      "Read the Foundations guide to map your current expenses and SSS baseline.",
      "Use the Calculator to see how time and small monthly amounts work together.",
    ],
  };
}

export interface CalculatorInputs {
  currentAge: number;
  retirementAge: number;
  currentSavings: number;
  monthlyContribution: number;
  annualReturnRate: number; // percentage e.g. 7
  targetMonthlyIncome: number;
}

export const DEFAULT_CALCULATOR_INPUTS: CalculatorInputs = {
  currentAge: 32,
  retirementAge: 60,
  currentSavings: 250000,
  monthlyContribution: 8000,
  annualReturnRate: 7,
  targetMonthlyIncome: 45000,
};

export interface ProjectionPoint {
  age: number;
  totalBalance: number;
  totalContributed: number;
  totalGrowth: number;
}

export interface RetirementProjection {
  yearsToRetirement: number;
  projectedNestEgg: number;
  totalContributed: number;
  totalGrowth: number;
  estimatedMonthlyIncome: number;
  monthlyGap: number; // positive = surplus, negative = shortfall
  fundedRatio: number; // 0 to 100+
  points: ProjectionPoint[];
}

/**
 * Deterministic monthly-compounding retirement projection.
 * Draws down estimated monthly income over a 25-year retirement horizon (300 months)
 * assuming a conservative 4% annual post-retirement yield.
 */
export function calculateRetirementProjection(
  inputs: CalculatorInputs
): RetirementProjection {
  const safeCurrentAge = Math.max(18, Math.min(70, inputs.currentAge));
  const safeRetirementAge = Math.max(
    safeCurrentAge + 1,
    Math.min(75, inputs.retirementAge)
  );
  const years = safeRetirementAge - safeCurrentAge;
  const monthlyRate = inputs.annualReturnRate / 100 / 12;

  let balance = Math.max(0, inputs.currentSavings);
  let contributed = Math.max(0, inputs.currentSavings);

  const points: ProjectionPoint[] = [
    {
      age: safeCurrentAge,
      totalBalance: Math.round(balance),
      totalContributed: Math.round(contributed),
      totalGrowth: 0,
    },
  ];

  for (let year = 1; year <= years; year++) {
    for (let m = 0; m < 12; m++) {
      balance = balance * (1 + monthlyRate) + Math.max(0, inputs.monthlyContribution);
      contributed += Math.max(0, inputs.monthlyContribution);
    }
    points.push({
      age: safeCurrentAge + year,
      totalBalance: Math.round(balance),
      totalContributed: Math.round(contributed),
      totalGrowth: Math.max(0, Math.round(balance - contributed)),
    });
  }

  // 25-year drawdown at conservative 4% annual yield
  const drawdownMonths = 25 * 12;
  const rPost = 0.04 / 12;
  const annuityFactor =
    (rPost * Math.pow(1 + rPost, drawdownMonths)) /
    (Math.pow(1 + rPost, drawdownMonths) - 1);
  const estimatedMonthlyIncome = Math.round(balance * annuityFactor);
  const target = Math.max(1, inputs.targetMonthlyIncome);
  const monthlyGap = estimatedMonthlyIncome - target;
  const fundedRatio = Math.round((estimatedMonthlyIncome / target) * 100);

  return {
    yearsToRetirement: years,
    projectedNestEgg: Math.round(balance),
    totalContributed: Math.round(contributed),
    totalGrowth: Math.max(0, Math.round(balance - contributed)),
    estimatedMonthlyIncome,
    monthlyGap,
    fundedRatio,
    points,
  };
}

export type GuideCategory =
  | "Foundations"
  | "SSS & Benefits"
  | "Healthcare"
  | "Investing Basics";

export interface LearningGuide {
  id: string;
  title: string;
  category: GuideCategory;
  readMinutes: number;
  summary: string;
  takeaways: string[];
  sections: { heading: string; body: string }[];
}

export const LEARNING_GUIDES: LearningGuide[] = [
  {
    id: "emergency-reserve",
    title: "Building a 6-month emergency reserve without feeling stretched",
    category: "Foundations",
    readMinutes: 4,
    summary:
      "Why a separate liquid cushion protects your long-term retirement savings from unexpected detours.",
    takeaways: [
      "Target 3 to 6 months of essential living expenses, not your full gross salary.",
      "Keep emergency funds in a separate, liquid high-yield account so they stay untouched.",
      "Start with a 1-month milestone first—momentum matters more than perfection.",
    ],
    sections: [
      {
        heading: "Why emergency reserves come first",
        body: "When an unexpected medical bill or family need arrives, employees without a cash cushion often pause retirement contributions or withdraw long-term savings early. A modest liquid buffer acts as a shock absorber so your retirement money can keep compounding undisturbed.",
      },
      {
        heading: "How to size your cushion",
        body: "List only your core monthly essentials: housing, utilities, groceries, transportation, and recurring family support. Multiply that number by 3 for a starter goal, and 6 for a full reserve.",
      },
    ],
  },
  {
    id: "sss-and-mp2",
    title: "Understanding SSS pension estimates and voluntary MP2 savings",
    category: "SSS & Benefits",
    readMinutes: 5,
    summary:
      "A plain-language look at how mandatory contributions form your baseline—and how voluntary savings fill the rest.",
    takeaways: [
      "At least 120 monthly SSS contributions are needed to qualify for a lifetime monthly pension.",
      "SSS is designed as a floor, not a full income replacement—most employees need a personal top-up.",
      "Pag-IBIG MP2 offers tax-free, government-backed compounding over 5-year horizons.",
    ],
    sections: [
      {
        heading: "Checking your SSS baseline",
        body: "Log into your My.SSS account once a year to confirm your posted contributions and credited years of service. Knowing your approximate floor removes guesswork and makes planning the gap straightforward.",
      },
      {
        heading: "Layering voluntary savings",
        body: "Pairing your mandatory benefits with a low-friction voluntary vehicle like Pag-IBIG MP2 or a broad equity/balanced fund lets you build a second income stream that stays completely under your control.",
      },
    ],
  },
  {
    id: "healthcare-before-60",
    title: "Planning for healthcare after employer HMO coverage ends",
    category: "Healthcare",
    readMinutes: 4,
    summary:
      "How to anticipate medical inflation and build a calm healthcare buffer before your final decade at work.",
    takeaways: [
      "Company HMO coverage typically ends on your retirement date.",
      "Medical costs tend to rise faster than general consumer inflation.",
      "A dedicated health reserve plus PhilHealth and optional senior coverage creates peace of mind.",
    ],
    sections: [
      {
        heading: "The transition gap at retirement",
        body: "Many working professionals rely entirely on their employer HMO throughout their career and are surprised by individual plan premiums after age 60. Preparing in your 40s or early 50s keeps options affordable.",
      },
      {
        heading: "Practical ways to prepare",
        body: "Earmark a portion of your long-term savings specifically for healthcare, keep annual preventive checkups consistent, and review portable coverage options well before your target retirement year.",
      },
    ],
  },
  {
    id: "decade-playbook",
    title: "Starting in your 20s vs. catching up in your 40s and 50s",
    category: "Foundations",
    readMinutes: 5,
    summary:
      "What actually matters most in each career decade—without guilt or one-size-fits-all rules.",
    takeaways: [
      "In your 20s–30s, time is your strongest lever—consistency beats large amounts.",
      "In your 40s, directing half of every salary raise into savings accelerates progress painlessly.",
      "In your 50s, clarity on expenses, debt payoff, and drawdown sequence takes center stage.",
    ],
    sections: [
      {
        heading: "Different decades, different priorities",
        body: "Early in your career, automating small monthly contributions builds both the habit and decades of compounding. Mid-career employees often juggle family expenses—using salary increases to step up savings avoids lifestyle squeeze.",
      },
      {
        heading: "Preparing for the final stretch",
        body: "Within 10 years of retirement, shift focus toward eliminating high-interest debt, stress-testing your monthly budget, and gradually balancing growth with capital preservation.",
      },
    ],
  },
  {
    id: "inflation-purchasing-power",
    title: "Why inflation matters over a 20-year retirement horizon",
    category: "Investing Basics",
    readMinutes: 4,
    summary:
      "How gentle compounding keeps your future lifestyle comfortable even as everyday prices rise.",
    takeaways: [
      "Cash sitting in low-interest accounts gradually loses purchasing power over decades.",
      "Modest, diversified long-term returns (5%–8%) help outpace inflation steadily.",
      "You don’t need risky speculation—time and diversification do the heavy lifting.",
    ],
    sections: [
      {
        heading: "The quiet effect of rising prices",
        body: "At 3%–4% annual inflation, everyday expenses roughly double every 18 to 24 years. That doesn’t mean you need to chase risky returns—it simply means long-term money deserves to work harder than a standard checking account.",
      },
      {
        heading: "Keeping growth calm and diversified",
        body: "Match your asset mix to your timeline: keep near-term cash safe and liquid, while letting money you won’t touch for 10+ years grow in diversified, low-fee vehicles.",
      },
    ],
  },
  {
    id: "common-pitfalls",
    title: "Five quiet mistakes that delay retirement readiness",
    category: "Investing Basics",
    readMinutes: 3,
    summary:
      "Simple, avoidable habits—from waiting for the 'perfect' time to start, to mixing insurance with savings.",
    takeaways: [
      "Waiting until you earn more costs more in lost compounding than starting small today.",
      "Separate pure protection (term insurance) from long-term savings so fees stay transparent.",
      "Reviewing your plan once a year beats checking market headlines every day.",
    ],
    sections: [
      {
        heading: "Progress over perfection",
        body: "The most common barrier isn’t lack of math skill—it’s waiting until everything feels settled before starting. A calm, repeatable 5-minute check each year outperforms complex spreadsheets abandoned after a week.",
      },
    ],
  },
];

export interface ActionMilestone {
  id: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
}

export const ACTION_MILESTONES: ActionMilestone[] = [
  {
    id: "complete_assessment",
    title: "Complete your 5-minute readiness check",
    description: "Answer 5 plain-language questions to establish your personal baseline.",
    href: "/dashboard/assessment",
    ctaLabel: "Open check",
  },
  {
    id: "run_calculator",
    title: "Model your monthly savings target",
    description: "Adjust your retirement age and monthly contribution to see your projected nest egg.",
    href: "/dashboard/calculator",
    ctaLabel: "Open calculator",
  },
  {
    id: "read_first_guide",
    title: "Read one financial guide",
    description: "Pick a 4-minute plain-language article tailored to your current stage.",
    href: "/dashboard/learn",
    ctaLabel: "Browse guides",
  },
];

export function formatPeso(amount: number): string {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(amount);
}
