"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onGetStarted: () => void;
}

const NAV_LINKS = [
  { href: "#about", label: "Why Project Retire" },
  { href: "#programs", label: "Programs" },
  { href: "#stages", label: "By Decade" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar({ onGetStarted }: NavbarProps) {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  const useSolidSurface = scrolled || menuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300",
          useSolidSurface
            ? "border-border bg-white/98 text-foreground shadow-xs backdrop-blur-md"
            : "border-white/10 bg-[#0A2225]/25 text-white backdrop-blur-xs"
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 md:h-18 md:gap-6">
          <a
            href="#top"
            onClick={() => setMenuOpen(false)}
            className={cn(
              "flex items-center rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4",
              useSolidSurface
                ? "text-foreground focus-visible:outline-ring"
                : "text-white focus-visible:outline-white"
            )}
          >
            <span className="font-serif text-lg font-medium leading-none tracking-tight sm:text-xl">
              Project Retire
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  useSolidSurface
                    ? "text-muted-foreground hover:text-foreground"
                    : "text-white/80 hover:text-white"
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className={cn(
                "hidden text-sm font-medium md:inline-flex",
                useSolidSurface
                  ? "text-foreground hover:bg-secondary"
                  : "text-white/90 hover:bg-white/10 hover:text-white"
              )}
            >
              <Link href="/sign-in">Sign in</Link>
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => {
                setMenuOpen(false);
                onGetStarted();
              }}
              className={cn(
                "h-9 px-3.5 text-[13px] font-semibold transition-colors sm:h-9 sm:px-4 sm:text-sm",
                useSolidSurface
                  ? "bg-[#0D3B40] text-white hover:bg-[#0A2F33]"
                  : "border border-white/25 bg-white/12 text-white backdrop-blur-sm hover:bg-white hover:text-[#0D2326]"
              )}
            >
              Get started
            </Button>
            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
              className={cn(
                "inline-flex size-10 cursor-pointer items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 md:hidden",
                useSolidSurface
                  ? "text-foreground hover:bg-secondary focus-visible:outline-ring"
                  : "text-white hover:bg-white/12 focus-visible:outline-white"
              )}
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation backdrop + slide-down drawer */}
      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 top-16 z-30 bg-[#0A2225]/45 backdrop-blur-xs md:hidden"
        />
      )}

      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={cn(
          "fixed inset-x-0 top-16 z-35 border-b border-border bg-white shadow-xl transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden",
          menuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        )}
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto max-w-6xl px-5 pb-6 pt-3"
        >
          <ul className="divide-y divide-border/70">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-12 items-center justify-between text-[15px] font-medium text-foreground transition-colors hover:text-primary"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="size-4 text-muted-foreground/70" />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-border pt-4">
            <Button
              asChild
              variant="outline"
              className="h-11 w-full justify-center text-sm font-medium"
            >
              <Link
                href="/sign-in"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
              >
                Sign in
              </Link>
            </Button>
            <Button
              type="button"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => {
                setMenuOpen(false);
                onGetStarted();
              }}
              className="h-11 w-full justify-center bg-[#0D3B40] text-sm font-semibold text-white hover:bg-[#0A2F33]"
            >
              Readiness check
            </Button>
          </div>
        </nav>
      </div>
    </>
  );
}
