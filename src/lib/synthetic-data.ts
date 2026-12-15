export interface ProgramPillar {
  title: string;
  description: string;
  highlight: string;
}

export const PROGRAM_PILLARS: ProgramPillar[] = [
  {
    title: "Readiness check",
    description:
      "Answer a few plain-language questions about your age, goals, and current habits to see a clear picture of where you stand today.",
    highlight: "Takes about five minutes",
  },
  {
    title: "Guided planning",
    description:
      "Get practical next steps shaped around your life stage—whether you are starting out in your 20s, balancing family needs in your 40s, or preparing to step back.",
    highlight: "Tailored to your decade",
  },
  {
    title: "Financial learning",
    description:
      "Read short, jargon-free guides covering SSS benefits, emergency reserves, healthcare preparation, and steady long-term saving.",
    highlight: "Self-paced, zero sales pressure",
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
      "Project Retire is an employee financial education and retirement readiness initiative designed for working professionals at every stage of their career—from first-time savers to employees planning their final decade before retirement.",
  },
  {
    id: "privacy",
    question: "Will my employer or coworkers see my personal financial information?",
    answer:
      "No. Your personal salary, savings, and readiness answers remain private to you. Any workplace wellness insights are kept strictly anonymous and never tied to an individual employee.",
  },
  {
    id: "cost",
    question: "Do I have to purchase a financial product to use Project Retire?",
    answer:
      "No. Project Retire is focused on education and clarity first. You can use the readiness tools and reading guides freely, and only speak with a financial coach if and when you choose to.",
  },
];
