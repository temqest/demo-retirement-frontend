"use client";

import * as React from "react";
import Link from "next/link";
import { LogOut } from "lucide-react";

export default function DashboardPage() {
  const [userEmail, setUserEmail] = React.useState<string | null>(null);

  React.useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        setUserEmail(sessionStorage.getItem("project_retire_demo_user"));
      } catch {
        setUserEmail(null);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const handleSignOut = () => {
    try {
      sessionStorage.removeItem("project_retire_demo_user");
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="flex min-h-[100svh] flex-col bg-background text-foreground">
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="font-serif text-xl font-medium tracking-tight text-foreground"
          >
            Project Retire
          </Link>

          <div className="flex items-center gap-4">
            {userEmail && (
              <span className="hidden text-xs text-muted-foreground sm:inline">
                {userEmail}
              </span>
            )}
            <Link
              href="/sign-in"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <LogOut className="size-3.5" />
              Sign out
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1" />
    </div>
  );
}
