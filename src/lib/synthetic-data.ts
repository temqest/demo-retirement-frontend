export interface ProgramPillar {
  step: string;
  title: string;
  description: string;
  highlight: string;
  outcomes: string[];
}

export const PROGRAM_PILLARS: ProgramPillar[] = [
  {
    step: "01",
    title: "Readiness check",
    description:
      "Answer a few plain-language questions about your age, savings habits, and obligations to see an honest baseline of where you stand today.",
    highlight: "Takes about 5 minutes",
    outcomes: [
      "Personal readiness score & band",
      "Clear breakdown of strengths and gaps",
      "No financial statements required",
    ],
  },
  {
    step: "02",
    title: "Guided planning",
    description:
      "Turn your baseline into practical next steps shaped around your career stage—without overwhelming spreadsheets or generic rules of thumb.",
    highlight: "Tailored to your decade",
    outcomes: [
      "Prioritized monthly action steps",
      "Target milestones for your age group",
      "Revisit and adjust as income grows",
    ],
  },
  {
    step: "03",
    title: "Financial learning",
    description:
      "Read short, jargon-free guides covering SSS pension basics, Pag-IBIG MP2, emergency reserves, healthcare preparation, and steady long-term saving.",
    highlight: "Self-paced, zero sales pitch",
    outcomes: [
      "3-to-5 minute plain-language reads",
      "Philippine workplace & SSS context",
      "Optional coaching only when you ask",
    ],
  },
];

export interface CareerStageFocus {
  label: string;
  detail: string;
}

export interface CareerStage {
  id: string;
  decade: string;
  label: string;
  headline: string;
  summary: string;
  reassurance: string;
  priorities: CareerStageFocus[];
}

export const CAREER_STAGES: CareerStage[] = [
  {
    id: "early",
    decade: "20s – 30s",
    label: "Early career",
    headline: "Build steady habits before the pressure arrives.",
    summary:
      "You don’t need a large salary to get ahead—what matters most now is protecting yourself from surprises and letting small, consistent contributions compound quietly.",
    reassurance: "Best time to start: even modest monthly habits create decades of breathing room.",
    priorities: [
      {
        label: "Starter emergency cushion",
        detail:
          "Build 3 to 6 months of essential living costs so unexpected bills never derail your long-term savings.",
      },
      {
        label: "Know your mandatory benefits",
        detail:
          "Understand how your SSS contributions, PhilHealth, and Pag-IBIG work together as your baseline floor.",
      },
      {
        label: "Automate small contributions",
        detail:
          "Set aside a manageable percentage every payday into voluntary long-term vehicles like Pag-IBIG MP2 or low-cost funds.",
      },
    ],
  },
  {
    id: "mid",
    decade: "40s",
    label: "Mid-career",
    headline: "Balance family responsibilities with your own future.",
    summary:
      "This is often the busiest decade—supporting children or aging parents while peak earning years unfold. A clear plan helps you protect your retirement without feeling guilty.",
    reassurance: "You are not behind: your 40s still offer 15 to 20 years of meaningful compounding.",
    priorities: [
      {
        label: "Measure your real retirement gap",
        detail:
          "See how much your projected SSS pension covers and estimate the monthly reserve you’ll want beside it.",
      },
      {
        label: "Protect against health shocks",
        detail:
          "Review HMO coverage, family medical buffers, and insurance so one hospital stay doesn’t wipe out years of saving.",
      },
      {
        label: "Capture salary growth calmly",
        detail:
          "Direct a portion of bonuses or annual raises toward long-term reserves before lifestyle costs expand.",
      },
    ],
  },
  {
    id: "pre",
    decade: "50s – 60s",
    label: "Pre-retirement",
    headline: "Shift from accumulating to living well after work.",
    summary:
      "With retirement within sight, clarity matters more than chasing high returns. Map out your expected monthly income, healthcare reserve, and the pace at which you want to step back.",
    reassurance: "Clarity replaces anxiety: knowing your exact numbers makes the transition feel grounded.",
    priorities: [
      {
        label: "Verify SSS & workplace retirement benefits",
        detail:
          "Check your contribution history, expected pension timing, and any company retirement lump sum.",
      },
      {
        label: "Ring-fence healthcare & liquidity",
        detail:
          "Keep near-term living and medical funds in stable, accessible reserves insulated from market swings.",
      },
      {
        label: "Design your monthly paycheck",
        detail:
          "Plan how pension income, savings withdrawals, and optional part-time work will cover everyday life.",
      },
    ],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "who",
    question: "Who is Project Retire built for?",
    answer:
      "Project Retire is an employee financial education and retirement readiness initiative designed for working professionals at every stage of their career—from first-time savers in their 20s to employees planning their final decade before retirement.",
  },
  {
    id: "privacy",
    question: "Will my employer or coworkers see my personal financial information?",
    answer:
      "No. Your personal salary, savings, and readiness answers remain strictly private to you. Any workplace wellness insights are aggregated anonymously and never tied to an individual employee.",
  },
  {
    id: "time",
    question: "How long does the readiness check take, and do I need documents ready?",
    answer:
      "About five minutes. You only need rough estimates of your monthly savings habit, emergency cushion, and current reserves—no payslips, bank logins, or spreadsheets required.",
  },
  {
    id: "behind",
    question: "What if I feel behind or am only starting in my 40s or 50s?",
    answer:
      "You’re in good company—most working professionals start later than they wish they had. Project Retire meets you where you are today with practical, judgment-free steps tailored to your remaining working years.",
  },
  {
    id: "cost",
    question: "Do I have to purchase a financial product to use Project Retire?",
    answer:
      "No. Project Retire is focused on education and clarity first. You can use the readiness tools and reading guides freely, and only speak with a financial coach if and when you choose to.",
  },
];
