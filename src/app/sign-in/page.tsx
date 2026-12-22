"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ApiError, apiLogin, type UserRole } from "@/lib/api-client";

interface DemoAccount {
  role: UserRole;
  label: string;
  ctaLabel: string;
  email: string;
  password: string;
}

const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    role: "employee",
    label: "Employee",
    ctaLabel: "Sign in to Employee Workspace",
    email: "alex.rivera@company.com",
    password: "demo-password-123",
  },
  {
    role: "hr",
    label: "HR & Wellness",
    ctaLabel: "Sign in to HR & Wellness",
    email: "claire.santos@company.com",
    password: "demo-password-123",
  },
  {
    role: "admin",
    label: "System Admin",
    ctaLabel: "Sign in to System Admin",
    email: "patrick.admin@company.com",
    password: "demo-password-123",
  },
];

const IS_DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";

function inferRoleFromEmail(emailValue: string): UserRole {
  const normalized = emailValue.trim().toLowerCase();
  const matched = DEMO_ACCOUNTS.find((acct) => acct.email === normalized);
  if (matched) return matched.role;
  if (normalized.includes("admin")) return "admin";
  if (normalized.includes("hr") || normalized.includes("wellness")) return "hr";
  return "employee";
}

export default function SignInPage() {
  const router = useRouter();
  const [demoIndex, setDemoIndex] = React.useState(-1);
  const [cycleCount, setCycleCount] = React.useState(0);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const activeAccount =
    demoIndex >= 0
      ? DEMO_ACCOUNTS[demoIndex]
      : DEMO_ACCOUNTS.find((acct) => acct.email === email.trim().toLowerCase()) ??
        null;

  const resolvedRole: UserRole =
    activeAccount?.role ?? inferRoleFromEmail(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setError("Please enter a valid work email address.");
      return;
    }
    if (!password.trim()) {
      setError("Please enter your password.");
      return;
    }

    setIsSubmitting(true);
    try {
      const session = await apiLogin({
        email: trimmedEmail,
        password,
        role: resolvedRole,
      });

      if (session.user.role === "admin") {
        router.push("/admin");
      } else if (session.user.role === "hr") {
        router.push("/hr");
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
        setIsSubmitting(false);
        return;
      }

      if (!IS_DEMO_MODE) {
        setError(
          "Unable to reach the authentication service. Please check your connection and try again."
        );
        setIsSubmitting(false);
        return;
      }

      // Offline static-preview fallback if backend server is unreachable in demo mode
      try {
        sessionStorage.setItem("project_retire_demo_user", trimmedEmail);
        sessionStorage.setItem("project_retire_demo_role", resolvedRole);
      } catch {
        // Ignore storage errors
      }
      if (resolvedRole === "admin") {
        router.push("/admin");
      } else if (resolvedRole === "hr") {
        router.push("/hr");
      } else {
        router.push("/dashboard");
      }
    }
  };

  const fillDemoAccount = () => {
    const nextIndex = (demoIndex + 1) % DEMO_ACCOUNTS.length;
    const nextAccount = DEMO_ACCOUNTS[nextIndex];
    setDemoIndex(nextIndex);
    setCycleCount((prev) => prev + 1);
    setEmail(nextAccount.email);
    setPassword(nextAccount.password);
    setError(null);
  };

  return (
    <div className="grid min-h-[100svh] bg-[#F6F8F7] text-foreground lg:grid-cols-12">
      {/* Left Editorial Atmospheric Panel (Desktop) */}
      <aside className="relative hidden flex-col overflow-hidden bg-[#0A2225] p-10 text-white lg:col-span-5 lg:flex xl:p-14">
        <Image
          src="/images/story-morning-table.jpg"
          alt="An open reflection journal, pen, ceramic vase, and black coffee on a warm oak table"
          fill
          priority
          sizes="45vw"
          className="animate-hero-settle object-cover object-center opacity-55"
        />

        {/* Layered deep-teal editorial scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0A2225]/92 via-[#0A2225]/80 to-[#071A1D]/96"
        />
        <div
          aria-hidden="true"
          className="animate-ambient-drift pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-[radial-gradient(circle,rgba(212,149,42,0.22),transparent_68%)]"
        />

        {/* Top Brand Anchor */}
        <div className="relative z-10 flex items-center justify-between">
          <Link
            href="/"
            className="rounded-xs font-serif text-xl font-medium tracking-tight text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0C97A]"
          >
            Project Retire
          </Link>
          <span className="h-px w-10 bg-[#F0C97A]/50" aria-hidden="true" />
        </div>

        {/* Centered Editorial Thesis */}
        <div className="relative z-10 flex flex-1 items-center">
          <div className="max-w-md">
            <p
              style={{ animationDelay: "60ms" }}
              className="animate-editorial-enter text-xs font-semibold uppercase tracking-[0.16em] text-[#F0C97A]"
            >
              Employee Financial Wellness
            </p>
            <h2
              style={{ animationDelay: "130ms" }}
              className="animate-editorial-enter mt-3 font-serif text-3xl font-medium leading-[1.14] tracking-tight text-white text-balance xl:text-[2.45rem]"
            >
              Pick up right where your plan left off.
            </h2>
            <p
              style={{ animationDelay: "200ms" }}
              className="animate-editorial-enter mt-4 text-sm leading-relaxed text-[#D2E2E4]"
            >
              Check your readiness baseline, revisit your decade milestones, and
              explore plain-language guides at your own pace.
            </p>
          </div>
        </div>
      </aside>

      {/* Right Sign-In Workspace Panel */}
      <div className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#F6F8F7] lg:col-span-7">
        {/* Subtle warm ambient corner tint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(212,149,42,0.09),transparent_70%)]"
        />

        <header className="relative z-10 border-b border-border/80 bg-white/85 backdrop-blur-md lg:border-b-0 lg:bg-transparent lg:backdrop-blur-none">
          <div className="mx-auto flex h-16 max-w-2xl items-center justify-between px-5 sm:px-8 lg:max-w-none lg:justify-end lg:px-10 lg:pt-4">
            <Link
              href="/"
              className="rounded-xs font-serif text-xl font-medium tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring lg:hidden"
            >
              Project Retire
            </Link>
            <Link
              href="/"
              className="group inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/80 hover:text-foreground"
            >
              <ArrowLeft className="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-0.5" />
              Back to home
            </Link>
          </div>
        </header>

        <main className="relative z-10 flex flex-1 items-center justify-center px-5 py-10 sm:px-8 sm:py-14">
          <div className="animate-editorial-enter relative w-full max-w-[440px] overflow-hidden rounded-2xl border border-border/90 bg-white p-7 shadow-[0_24px_60px_-36px_rgba(10,34,37,0.22)] sm:p-10">
            {/* Refined top editorial accent rule */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0D3B40] via-[#D4952A] to-[#0D3B40]/35"
            />

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Workspace access
              </p>
              <h1 className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-[2.1rem]">
                Sign in to Project Retire
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                Enter your work email and password to open your workspace.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="signin-email"
                  className="block text-sm font-medium text-foreground"
                >
                  Work email
                </label>
                <div className="relative mt-1.5">
                  <Mail
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/80"
                  />
                  <input
                    id="signin-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setDemoIndex(-1);
                    }}
                    placeholder="name@company.com"
                    disabled={isSubmitting}
                    className="flex h-12 w-full rounded-lg border border-input bg-[#FAFBF9] pl-10 pr-3.5 text-sm text-foreground transition-colors placeholder:text-muted-foreground/80 hover:border-primary/35 focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="signin-password"
                    className="block text-sm font-medium text-foreground"
                  >
                    Password
                  </label>
                  {IS_DEMO_MODE && (
                    <button
                      type="button"
                      onClick={fillDemoAccount}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground transition-all duration-200 hover:bg-[#F3E5C5] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <RefreshCw
                        aria-hidden="true"
                        style={{ transform: `rotate(${cycleCount * 180}deg)` }}
                        className="size-3 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      />
                      <span>
                        Fill demo credentials
                        {activeAccount ? ` · ${activeAccount.label}` : ""}
                      </span>
                    </button>
                  )}
                </div>
                <div className="relative mt-1.5">
                  <Lock
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/80"
                  />
                  <input
                    id="signin-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    disabled={isSubmitting}
                    className="flex h-12 w-full rounded-lg border border-input bg-[#FAFBF9] pl-10 pr-11 text-sm text-foreground transition-colors placeholder:text-muted-foreground/80 hover:border-primary/35 focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-destructive/20 bg-destructive/5 px-3.5 py-3 text-sm font-medium text-destructive"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="group mt-1 h-12 w-full rounded-lg bg-[#0D3B40] text-sm font-semibold text-white shadow-xs transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#0A2F33] active:scale-[0.99]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Signing in…
                  </>
                ) : (
                  <>
                    {activeAccount ? activeAccount.ctaLabel : "Sign in"}
                    <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
