"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeftRight,
  BarChart3,
  CalendarHeart,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useHrState } from "@/lib/use-hr-state";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const HR_NAV_ITEMS: NavItem[] = [
  { label: "Workforce Overview", href: "/hr", icon: LayoutDashboard },
  { label: "Cohort Analytics", href: "/hr/cohorts", icon: BarChart3 },
  { label: "Coaching Queue", href: "/hr/coaching", icon: CalendarHeart },
  { label: "Wellness Programs", href: "/hr/programs", icon: Megaphone },
];

function isRouteActive(pathname: string, href: string) {
  const cleanPath = pathname.replace(/\/$/, "") || "/";
  const cleanHref = href.replace(/\/$/, "") || "/";
  if (cleanHref === "/hr") {
    return cleanPath === "/hr";
  }
  return cleanPath === cleanHref || cleanPath.startsWith(`${cleanHref}/`);
}

export function HrShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { displayName, hrEmail, coachingRequests } = useHrState();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const pendingCoachingCount = coachingRequests.filter(
    (r) => r.status === "Pending"
  ).length;

  const handleSignOut = () => {
    try {
      sessionStorage.removeItem("project_retire_demo_user");
      sessionStorage.removeItem("project_retire_demo_role");
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="flex min-h-[100svh] flex-col bg-[#F6F8F7] text-foreground lg:flex-row">
      {/* Desktop Editorial Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-border lg:bg-white">
        <div className="flex h-18 flex-col justify-center px-6">
          <Link
            href="/"
            className="font-serif text-xl font-medium leading-none tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring rounded-xs"
          >
            Project Retire
          </Link>
          <span className="mt-1 text-[11px] font-medium tracking-wide text-primary">
            HR &amp; Wellness Portal
          </span>
        </div>

        <nav aria-label="HR workspace" className="flex-1 space-y-1 px-3 py-4">
          {HR_NAV_ITEMS.map((item) => {
            const active = isRouteActive(pathname, item.href);
            const Icon = item.icon;
            const showCount =
              item.href === "/hr/coaching" && pendingCoachingCount > 0;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-200",
                  active
                    ? "bg-[#0D3B40] text-white"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={cn(
                      "size-4 shrink-0",
                      active ? "text-[#F0C97A]" : "text-muted-foreground"
                    )}
                  />
                  <span>{item.label}</span>
                </span>
                {showCount && (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
                      active
                        ? "bg-white/15 text-[#F0C97A]"
                        : "bg-accent text-accent-foreground"
                    )}
                  >
                    {pendingCoachingCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-border p-4 space-y-1">
          <div className="px-2 pb-2">
            <p className="truncate text-sm font-medium text-foreground">
              {displayName}
            </p>
            <p className="truncate text-xs text-muted-foreground">{hrEmail}</p>
          </div>
          <Link
            href="/dashboard"
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-primary transition-colors hover:bg-secondary"
          >
            <ArrowLeftRight className="size-3.5" />
            <span>Employee view</span>
          </Link>
          <Link
            href="/sign-in"
            onClick={handleSignOut}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <LogOut className="size-4" />
            <span>Sign out</span>
          </Link>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="sticky top-0 z-30 border-b border-border bg-white/95 backdrop-blur-md lg:hidden">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <div className="flex flex-col">
            <Link
              href="/"
              className="font-serif text-lg font-medium leading-none tracking-tight text-foreground"
            >
              Project Retire
            </Link>
            <span className="mt-1 text-[10px] font-medium tracking-wide text-primary">
              HR &amp; Wellness Portal
            </span>
          </div>
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex size-10 items-center justify-center rounded-md text-foreground hover:bg-secondary cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-border bg-white px-4 pb-4 pt-2 shadow-sm">
            <nav aria-label="Mobile HR workspace" className="space-y-1">
              {HR_NAV_ITEMS.map((item) => {
                const active = isRouteActive(pathname, item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-[#0D3B40] text-white"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    <Icon
                      className={cn(
                        "size-4 shrink-0",
                        active ? "text-[#F0C97A]" : "text-muted-foreground"
                      )}
                    />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="mt-3 flex items-center justify-between border-t border-border pt-3 px-2">
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-primary"
              >
                <ArrowLeftRight className="size-3.5" />
                Employee view
              </Link>
              <Link
                href="/sign-in"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                <LogOut className="size-4" />
                Sign out
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Canvas */}
      <main className="flex-1 lg:pl-64">
        <div className="mx-auto max-w-5xl px-4 py-7 sm:px-8 sm:py-10">
          {children}
        </div>
      </main>
    </div>
  );
}
