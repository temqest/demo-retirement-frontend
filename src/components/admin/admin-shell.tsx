"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  ArrowLeftRight,
  FileText,
  KeyRound,
  LogOut,
  Menu,
  ScrollText,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAdminState } from "@/lib/use-admin-state";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ADMIN_NAV_ITEMS: NavItem[] = [
  { label: "System Health", href: "/admin", icon: Activity },
  { label: "Security & Keys", href: "/admin/security", icon: KeyRound },
  { label: "Audit Logs", href: "/admin/audit", icon: ScrollText },
  { label: "Content & Roles", href: "/admin/content", icon: FileText },
];

function isRouteActive(pathname: string, href: string) {
  const cleanPath = pathname.replace(/\/$/, "") || "/";
  const cleanHref = href.replace(/\/$/, "") || "/";
  if (cleanHref === "/admin") {
    return cleanPath === "/admin";
  }
  return cleanPath === cleanHref || cleanPath.startsWith(`${cleanHref}/`);
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { displayName, adminEmail, auditEvents } = useAdminState();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const blockedCount = auditEvents.filter((e) => e.outcome === "Blocked").length;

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
            System Admin · IT Ops
          </span>
        </div>

        <nav aria-label="System Admin workspace" className="flex-1 space-y-1 px-3 py-4">
          {ADMIN_NAV_ITEMS.map((item) => {
            const active = isRouteActive(pathname, item.href);
            const Icon = item.icon;
            const showBadge = item.href === "/admin/audit" && blockedCount > 0;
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
                {showBadge && (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
                      active
                        ? "bg-white/15 text-[#F0C97A]"
                        : "bg-accent text-accent-foreground"
                    )}
                  >
                    {blockedCount}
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
            <p className="truncate text-xs text-muted-foreground">
              {adminEmail}
            </p>
          </div>
          <div className="flex items-center gap-1 px-1">
            <Link
              href="/dashboard"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-md bg-secondary px-2 py-1.5 text-[11px] font-medium text-primary transition-colors hover:bg-secondary/80"
            >
              <ArrowLeftRight className="size-3" />
              Employee
            </Link>
            <Link
              href="/hr"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-md bg-secondary px-2 py-1.5 text-[11px] font-medium text-primary transition-colors hover:bg-secondary/80"
            >
              <ArrowLeftRight className="size-3" />
              HR View
            </Link>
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
          <div className="flex flex-col">
            <Link
              href="/"
              className="font-serif text-lg font-medium leading-none tracking-tight text-foreground"
            >
              Project Retire
            </Link>
            <span className="mt-1 text-[10px] font-medium tracking-wide text-primary">
              System Admin · IT Ops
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
            <nav aria-label="Mobile Admin workspace" className="space-y-1">
              {ADMIN_NAV_ITEMS.map((item) => {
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
              <div className="flex items-center gap-3">
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs font-medium text-primary"
                >
                  Employee
                </Link>
                <Link
                  href="/hr"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs font-medium text-primary"
                >
                  HR View
                </Link>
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
        <div className="mx-auto max-w-5xl px-4 py-7 sm:px-8 sm:py-10">
          {children}
        </div>
      </main>
    </div>
  );
}
