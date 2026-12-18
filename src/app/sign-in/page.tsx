"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ApiError, apiLogin, type UserRole } from "@/lib/api-client";
import { cn } from "@/lib/utils";

export default function SignInPage() {
  const router = useRouter();
  const [role, setRole] = React.useState<UserRole>("employee");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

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
        role,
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

      // Offline static-preview fallback if backend server is unreachable
      try {
        sessionStorage.setItem("project_retire_demo_user", trimmedEmail);
        sessionStorage.setItem("project_retire_demo_role", role);
      } catch {
        // Ignore storage errors
      }
      if (role === "admin") {
        router.push("/admin");
      } else if (role === "hr") {
        router.push("/hr");
      } else {
        router.push("/dashboard");
      }
    }
  };

  const fillDemoAccount = () => {
    setEmail(
      role === "admin"
        ? "patrick.admin@company.com"
        : role === "hr"
          ? "claire.santos@company.com"
          : "alex.rivera@company.com"
    );
    setPassword("demo-password-123");
    setError(null);
  };

  return (
    <div className="flex min-h-[100svh] flex-col bg-[#F6F8F7] text-foreground">
      <header className="border-b border-border bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="font-serif text-xl font-medium tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring rounded-xs"
          >
            Project Retire
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            Back to home
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-5 py-12 sm:px-8">
        <div className="animate-editorial-enter w-full max-w-md rounded-2xl border border-border bg-white p-7 shadow-xs sm:p-9">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-primary">
              Workspace access
            </p>
            <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-foreground">
              Sign in to Project Retire
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Choose a workspace role and enter any demo email to continue.
            </p>
          </div>

          {/* Role Selector */}
          <div
            role="tablist"
            aria-label="Workspace role"
            className="mt-6 grid grid-cols-3 gap-1.5 rounded-lg border border-border bg-secondary p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={role === "employee"}
              onClick={() => {
                setRole("employee");
                setError(null);
              }}
              className={cn(
                "rounded-md py-2 text-xs font-semibold transition-all cursor-pointer",
                role === "employee"
                  ? "bg-white text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Employee
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={role === "hr"}
              onClick={() => {
                setRole("hr");
                setError(null);
              }}
              className={cn(
                "rounded-md py-2 text-xs font-semibold transition-all cursor-pointer",
                role === "hr"
                  ? "bg-white text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              HR &amp; Wellness
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={role === "admin"}
              onClick={() => {
                setRole("admin");
                setError(null);
              }}
              className={cn(
                "rounded-md py-2 text-xs font-semibold transition-all cursor-pointer",
                role === "admin"
                  ? "bg-white text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              System Admin
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="signin-email"
                className="block text-sm font-medium text-foreground"
              >
                Work email
              </label>
              <input
                id="signin-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={
                  role === "admin"
                    ? "patrick.admin@company.com"
                    : role === "hr"
                      ? "claire.santos@company.com"
                      : "alex.rivera@company.com"
                }
                disabled={isSubmitting}
                className="mt-1.5 flex h-11 w-full rounded-md border border-input bg-white px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="signin-password"
                  className="block text-sm font-medium text-foreground"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={fillDemoAccount}
                  className="text-xs font-medium text-primary underline-offset-4 hover:underline cursor-pointer"
                >
                  Fill demo credentials
                </button>
              </div>
              <div className="relative mt-1.5">
                <input
                  id="signin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  disabled={isSubmitting}
                  className="flex h-11 w-full rounded-md border border-input bg-white pl-3.5 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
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
              <p role="alert" className="text-sm font-medium text-destructive">
                {error}
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="group mt-2 h-11 w-full bg-[#0D3B40] text-sm font-semibold text-white transition-all hover:bg-[#0A2F33] active:scale-[0.99]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Signing in…
                </>
              ) : (
                <>
                  {role === "admin"
                    ? "Sign in to System Admin"
                    : role === "hr"
                      ? "Sign in to HR & Wellness"
                      : "Sign in to Employee Workspace"}
                  <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
                </>
              )}
            </Button>
          </form>

          <p className="mt-6 border-t border-border pt-5 text-center text-xs leading-relaxed text-muted-foreground">
            {role === "admin"
              ? "System Admin console — MFA-gated operations, key rotation, and append-only audit logs."
              : role === "hr"
                ? "HR & Wellness sees anonymized cohort trends and opt-in masked coaching briefs only."
                : "Demo prototype sign-in — redirects directly to your employee dashboard."}
          </p>
        </div>
      </main>
    </div>
  );
}
