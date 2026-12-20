"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onGetStarted: () => void;
}

export function Navbar({ onGetStarted }: NavbarProps) {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300",
        scrolled
          ? "border-border bg-white/95 text-foreground shadow-xs backdrop-blur-md"
          : "border-white/10 bg-[#0A2225]/25 text-white backdrop-blur-xs"
      )}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#top"
          className={cn(
            "flex items-center rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4",
            scrolled
              ? "text-foreground focus-visible:outline-ring"
              : "text-white focus-visible:outline-white"
          )}
        >
          <span className="font-serif text-xl font-medium leading-none tracking-tight">
            Project Retire
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          <a
            href="#about"
            className={cn(
              "text-sm font-medium transition-colors",
              scrolled
                ? "text-muted-foreground hover:text-foreground"
                : "text-white/80 hover:text-white"
            )}
          >
            Why Project Retire
          </a>
          <a
            href="#programs"
            className={cn(
              "text-sm font-medium transition-colors",
              scrolled
                ? "text-muted-foreground hover:text-foreground"
                : "text-white/80 hover:text-white"
            )}
          >
            Programs
          </a>
          <a
            href="#stages"
            className={cn(
              "text-sm font-medium transition-colors",
              scrolled
                ? "text-muted-foreground hover:text-foreground"
                : "text-white/80 hover:text-white"
            )}
          >
            By Decade
          </a>
          <a
            href="#faq"
            className={cn(
              "text-sm font-medium transition-colors",
              scrolled
                ? "text-muted-foreground hover:text-foreground"
                : "text-white/80 hover:text-white"
            )}
          >
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className={cn(
              "hidden text-sm font-medium sm:inline-flex",
              scrolled
                ? "text-foreground hover:bg-secondary"
                : "text-white/90 hover:bg-white/10 hover:text-white"
            )}
          >
            <Link href="/sign-in">Sign in</Link>
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={onGetStarted}
            className={cn(
              "px-4 text-sm font-semibold transition-colors",
              scrolled
                ? "bg-[#0D3B40] text-white hover:bg-[#0A2F33]"
                : "border border-white/25 bg-white/12 text-white backdrop-blur-sm hover:bg-white hover:text-[#0D2326]"
            )}
          >
            Get started
          </Button>
        </div>
      </div>
    </header>
  );
}
