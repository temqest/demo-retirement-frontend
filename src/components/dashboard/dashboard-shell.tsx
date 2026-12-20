"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Calculator,
  ClipboardCheck,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  ShieldCheck,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { apiLogout } from "@/lib/api-client";
import { useEmployeeState } from "@/lib/use-employee-state";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  {
    label: "Readiness Check",
    href: "/dashboard/assessment",
    icon: ClipboardCheck,
  },
  {
    label: "Savings Calculator",
    href: "/dashboard/calculator",
    icon: Calculator,
  },
  { label: "Learning Hub", href: "/dashboard/learn", icon: BookOpen },
  {
    label: "AI Assistant",
    href: "/dashboard/assistant",
    icon: MessageSquareText,
  },
  {
    label: "Privacy & Settings",
    href: "/dashboard/settings",
    icon: ShieldCheck,
  },
];

function isRouteActive(pathname: string, href: string) {
  const cleanPath = pathname.replace(/\/$/, "") || "/";
  const cleanHref = href.replace(/\/$/, "") || "/";
  if (cleanHref === "/dashboard") {
    return cleanPath === "/dashboard";
  }
  return cleanPath === cleanHref || cleanPath.startsWith(`${cleanHref}/`);
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { displayName, userEmail } = useEmployeeState();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleSignOut = () => {
    void apiLogout();
  };

  return (
    <div className="flex min-h-[100svh] flex-col bg-[#F6F8F7] text-foreground lg:flex-row">
      {/* Desktop Editorial Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-border lg:bg-white">
        <div className="flex h-18 items-center px-6">
          <Link
            href="/"
            className="font-serif text-xl font-medium tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring rounded-xs"
          >
            Project Retire
          </Link>
        </div>

        <nav aria-label="Employee workspace" className="flex-1 space-y-1 px-3 py-4">
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(pathname, item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-200",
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

        <div className="border-t border-border p-4">
          <div className="px-2 pb-3">
            <p className="truncate text-sm font-medium text-foreground">
              {displayName}
            </p>
            <p className="truncate text-xs text-muted-foreground">{userEmail}</p>
          </div>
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
          <Link
            href="/"
            className="font-serif text-xl font-medium tracking-tight text-foreground"
          >
            Project Retire
          </Link>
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
            <nav aria-label="Mobile workspace" className="space-y-1">
              {NAV_ITEMS.map((item) => {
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
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {displayName}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {userEmail}
                </p>
              </div>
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
        <div
          className={cn(
            "mx-auto px-4 sm:px-8",
            isRouteActive(pathname, "/dashboard/assistant")
              ? "max-w-6xl py-5 sm:py-6"
              : "max-w-5xl py-7 sm:py-10"
          )}
        >
          {children}
        </div>
      </main>
    </div>
  );
}
