"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  KeyRound,
  Lock,
  MessageSquareText,
  RotateCcw,
} from "lucide-react";
import {
  calculateRetirementProjection,
  formatPeso,
  getReadinessTier,
} from "@/lib/employee-data";
import { useEmployeeState } from "@/lib/use-employee-state";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  content: string;
  timestamp: string;
  sources?: string[];
  highlights?: { label: string; value: string }[];
}

const SUGGESTED_PROMPTS = [
  "Summarize my retirement readiness",
  "Explain my savings projection",
  "Review my account & privacy credentials",
  "What should I focus on next?",
];

function getTimeLabel() {
  return new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function EmployeeAssistantPage() {
  const { state, publishedGuides, displayName, userEmail } = useEmployeeState();
  const firstName = displayName.split(" ")[0] || "there";

  const projection = React.useMemo(
    () => calculateRetirementProjection(state.calculator),
    [state.calculator]
  );

  const tier =
    state.assessmentScore !== null
      ? getReadinessTier(state.assessmentScore)
      : null;

  const welcomeMessage = React.useMemo<ChatMessage>(() => {
    const scoreLine =
      state.assessmentScore !== null && tier
        ? `Your latest readiness score is ${state.assessmentScore}/100 (${tier.label}), and your current projection estimates ${formatPeso(projection.projectedNestEgg)} by age ${state.calculator.retirementAge}.`
        : `You haven’t taken your 5-minute readiness check yet, and your current savings projection estimates ${formatPeso(projection.projectedNestEgg)} by age ${state.calculator.retirementAge}.`;

    return {
      id: "welcome",
      role: "assistant",
      content: `Hi ${firstName}. I’m your private Project Retire assistant. ${scoreLine} Ask me anything about your retirement figures, next steps, or account credentials.`,
      timestamp: "Just now",
      sources: ["Account Profile", "Plan Snapshot"],
    };
  }, [
    firstName,
    projection.projectedNestEgg,
    state.assessmentScore,
    state.calculator.retirementAge,
    tier,
  ]);

  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [input, setInput] = React.useState("");
  const [isTyping, setIsTyping] = React.useState(false);
  const msgCounterRef = React.useRef(0);
  const threadEndRef = React.useRef<HTMLDivElement>(null);

  const displayedMessages = React.useMemo(
    () => [welcomeMessage, ...messages],
    [welcomeMessage, messages]
  );

  React.useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const buildLocalReply = (promptText: string, id: string): ChatMessage => {
    const q = promptText.toLowerCase();

    if (
      q.includes("credential") ||
      q.includes("account") ||
      q.includes("email") ||
      q.includes("privacy") ||
      q.includes("consent") ||
      q.includes("who")
    ) {
      return {
        id,
        role: "assistant",
        content: `Here is your current account and privacy posture. You are signed in as ${displayName} (${userEmail}) with Employee workspace access. Your personal financial figures remain private to your session, and HR coaching visibility is currently ${state.coachConsent ? "opted in (masked summary only)" : "turned off"}.`,
        timestamp: getTimeLabel(),
        sources: ["Account Credentials", "Privacy & Settings"],
        highlights: [
          { label: "Account", value: userEmail },
          { label: "Role", value: "Employee" },
          {
            label: "Coach sharing",
            value: state.coachConsent ? "Opted in" : "Private (Off)",
          },
        ],
      };
    }

    if (
      q.includes("projection") ||
      q.includes("savings") ||
      q.includes("calculator") ||
      q.includes("nest egg") ||
      q.includes("monthly")
    ) {
      return {
        id,
        role: "assistant",
        content: `Based on your current calculator inputs—starting at age ${state.calculator.currentAge} with ${formatPeso(state.calculator.currentSavings)} saved and ${formatPeso(state.calculator.monthlyContribution)}/month contributed—your estimated fund at age ${state.calculator.retirementAge} is ${formatPeso(projection.projectedNestEgg)}. That translates to roughly ${formatPeso(projection.estimatedMonthlyIncome)} per month in retirement income.`,
        timestamp: getTimeLabel(),
        sources: ["Savings Calculator"],
        highlights: [
          {
            label: `Projected at age ${state.calculator.retirementAge}`,
            value: formatPeso(projection.projectedNestEgg),
          },
          {
            label: "Monthly income est.",
            value: `${formatPeso(projection.estimatedMonthlyIncome)}/mo`,
          },
          {
            label: "Monthly contribution",
            value: formatPeso(state.calculator.monthlyContribution),
          },
        ],
      };
    }

    if (
      q.includes("readiness") ||
      q.includes("score") ||
      q.includes("assessment") ||
      q.includes("summarize")
    ) {
      if (state.assessmentScore !== null && tier) {
        return {
          id,
          role: "assistant",
          content: `Your current readiness score is ${state.assessmentScore}/100, placing you in the "${tier.label}" band. ${tier.summary} You have also completed ${state.readGuideIds.length} of ${publishedGuides.length} learning guides.`,
          timestamp: getTimeLabel(),
          sources: ["Readiness Check", "Learning Hub"],
          highlights: [
            { label: "Readiness score", value: `${state.assessmentScore}/100` },
            { label: "Band", value: tier.label },
            {
              label: "Guides read",
              value: `${state.readGuideIds.length} / ${publishedGuides.length}`,
            },
          ],
        };
      }
      return {
        id,
        role: "assistant",
        content: `You haven’t completed your Readiness Check yet. It takes about five minutes with five plain-language questions—no payslips or documents needed. Once finished, I can break down your strengths, gaps, and monthly milestones here.`,
        timestamp: getTimeLabel(),
        sources: ["Readiness Check"],
        highlights: [
          { label: "Readiness status", value: "Not started" },
          {
            label: "Guides read",
            value: `${state.readGuideIds.length} / ${publishedGuides.length}`,
          },
        ],
      };
    }

    return {
      id,
      role: "assistant",
      content: `Looking at your workspace, the highest-impact next step is ${state.assessmentScore === null ? "completing your 5-minute Readiness Check so we can establish your personal baseline" : `reviewing your ${formatPeso(state.calculator.monthlyContribution)}/month contribution in the Savings Calculator and finishing your remaining ${Math.max(0, publishedGuides.length - state.readGuideIds.length)} learning guides`}. You can also ask me to review your account credentials or privacy settings anytime.`,
      timestamp: getTimeLabel(),
      sources: ["Plan Snapshot", "Account Profile"],
      highlights: [
        {
          label: "Projected fund",
          value: formatPeso(projection.projectedNestEgg),
        },
        {
          label: "Completed actions",
          value: `${state.completedActionIds.length} milestones`,
        },
      ],
    };
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    msgCounterRef.current += 1;
    const userMsg: ChatMessage = {
      id: `user-${msgCounterRef.current}`,
      role: "user",
      content: trimmed,
      timestamp: getTimeLabel(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      msgCounterRef.current += 1;
      const reply = buildLocalReply(trimmed, `assistant-${msgCounterRef.current}`);
      setMessages((prev) => [...prev, reply]);
      setIsTyping(false);
    }, 450);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleResetChat = () => {
    setIsTyping(false);
    setMessages([]);
  };

  return (
    <div className="animate-editorial-enter flex flex-col gap-3.5 lg:h-[calc(100svh-3rem)]">
      {/* Compact Page Header */}
      <div className="flex shrink-0 flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
            Private AI Assistant
          </p>
          <h1 className="mt-0.5 font-serif text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
            Ask about your plan &amp; credentials.
          </h1>
        </div>
        <div className="inline-flex items-center gap-1.5 self-start rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-muted-foreground sm:self-auto">
          <Lock className="size-3 text-primary" />
          <span>Private to your workspace</span>
        </div>
      </div>

      {/* Main Workspace Grid — Fits Viewport Immediately */}
      <div className="grid min-h-0 flex-1 gap-5 lg:grid-cols-[minmax(0,1fr)_270px]">
        {/* Primary Chat Canvas */}
        <section
          aria-label="AI Assistant conversation"
          className="flex min-h-[500px] flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_14px_40px_-30px_rgba(10,34,37,0.18)] lg:min-h-0"
        >
          {/* Chat Header */}
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-border bg-[#FAFBF9] px-5 py-3.5">
            <div className="flex items-center gap-3">
              <div className="relative flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#0D3B40] text-[#F0C97A]">
                <MessageSquareText className="size-4" aria-hidden="true" />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-[#FAFBF9] bg-emerald-500"
                />
              </div>
              <div>
                <h2 className="text-sm font-semibold tracking-tight text-foreground">
                  Retire Assistant
                </h2>
                <p className="text-xs text-muted-foreground">
                  Grounded in your plan data &amp; account credentials
                </p>
              </div>
            </div>

            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleResetChat}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground"
              >
                <RotateCcw className="size-3.5" />
                <span>New chat</span>
              </button>
            )}
          </div>

          {/* Scrollable Message Thread */}
          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
            {displayedMessages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={cn(
                    "animate-stage-enter flex flex-col gap-1",
                    isUser ? "items-end" : "items-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[84%]",
                      isUser
                        ? "rounded-br-sm bg-[#0D3B40] text-white"
                        : "rounded-bl-sm border border-border/90 bg-[#FAFBF9] text-foreground"
                    )}
                  >
                    <p>{msg.content}</p>

                    {msg.highlights && msg.highlights.length > 0 && (
                      <div className="mt-3 grid gap-2 border-t border-border/80 pt-3 sm:grid-cols-3">
                        {msg.highlights.map((item) => (
                          <div
                            key={item.label}
                            className="rounded-lg border border-border/80 bg-white px-3 py-2"
                          >
                            <p className="text-[11px] font-medium text-muted-foreground">
                              {item.label}
                            </p>
                            <p className="mt-0.5 truncate text-xs font-semibold text-foreground">
                              {item.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {msg.sources && msg.sources.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] text-muted-foreground">
                          Context:
                        </span>
                        {msg.sources.map((src) => (
                          <span
                            key={src}
                            className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-medium text-accent-foreground"
                          >
                            {src}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <span className="px-1 text-[11px] text-muted-foreground">
                    {isUser ? firstName : "Retire Assistant"} · {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-start">
                <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-border/90 bg-[#FAFBF9] px-4 py-3">
                  <span className="size-1.5 animate-pulse rounded-full bg-primary/60" />
                  <span
                    className="size-1.5 animate-pulse rounded-full bg-primary/60"
                    style={{ animationDelay: "150ms" }}
                  />
                  <span
                    className="size-1.5 animate-pulse rounded-full bg-primary/60"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              </div>
            )}

            {/* Starter Prompt Chips */}
            {messages.length === 0 && !isTyping && (
              <div className="pt-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Suggested questions
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SUGGESTED_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="cursor-pointer rounded-full border border-border bg-white px-3.5 py-1.5 text-left text-xs font-medium text-foreground transition-all duration-200 hover:border-primary/35 hover:bg-secondary/70 hover:text-primary active:scale-[0.98]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={threadEndRef} />
          </div>

          {/* Always-Visible Message Composer */}
          <form
            onSubmit={handleSubmit}
            className="shrink-0 border-t border-border bg-white p-3.5 sm:px-5"
          >
            <div className="flex items-center gap-2 rounded-xl border border-input bg-[#FAFBF9] p-1.5 pl-4 transition-colors focus-within:border-primary/45 focus-within:bg-white">
              <label htmlFor="assistant-input" className="sr-only">
                Ask about your retirement data or credentials
              </label>
              <input
                id="assistant-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about your readiness score, savings projection, or credentials..."
                disabled={isTyping}
                className="h-9 flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/80 focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={!input.trim() || isTyping}
                className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#0D3B40] text-white transition-all duration-200 hover:bg-[#0A2F33] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowUp className="size-4" />
              </button>
            </div>
          </form>
        </section>

        {/* Quiet, Minimal Context Card */}
        <aside>
          <div className="rounded-2xl border border-border bg-white p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <KeyRound className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    Connected Context
                  </h2>
                  <p className="text-[11px] text-muted-foreground">
                    Active session &amp; plan data
                  </p>
                </div>
              </div>
              <span className="size-2 rounded-full bg-emerald-500" title="Session active" />
            </div>

            <dl className="mt-4 divide-y divide-border/80 text-xs">
              <div className="flex items-center justify-between gap-3 py-2.5">
                <dt className="text-muted-foreground">Account</dt>
                <dd className="truncate font-mono text-[11px] font-medium text-foreground">
                  {userEmail}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3 py-2.5">
                <dt className="text-muted-foreground">Readiness</dt>
                <dd className="font-semibold text-foreground">
                  {state.assessmentScore !== null
                    ? `${state.assessmentScore} / 100`
                    : "Not checked"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3 py-2.5">
                <dt className="text-muted-foreground">Projected fund</dt>
                <dd className="font-semibold tabular-nums text-foreground">
                  {formatPeso(projection.projectedNestEgg)}
                </dd>
              </div>
            </dl>

            <div className="mt-4 border-t border-border/80 pt-3.5">
              <Link
                href="/dashboard/settings"
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-[#9A6812]"
              >
                Privacy &amp; credentials
                <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
