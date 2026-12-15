"use client";

import { Button } from "@/components/ui/button";

interface NavbarProps {
  onGetStarted: () => void;
}

export function Navbar({ onGetStarted }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-3 text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring rounded-xs"
        >
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-lg bg-[#0D3B40] text-white"
          >
            <span className="size-2.5 rounded-full bg-[#D4952A]" />
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-medium leading-none tracking-tight text-foreground">
              Project Retire
            </span>
            <span className="mt-1 text-[11px] font-medium leading-none text-muted-foreground">
              Oakwood NBO
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          <a
            href="#about"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Why Project Retire
          </a>
          <a
            href="#programs"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Programs
          </a>
          <a
            href="#faq"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onGetStarted}
            className="hidden text-sm font-medium text-foreground sm:inline-flex"
          >
            Sign in
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={onGetStarted}
            className="bg-[#0D3B40] px-4 text-sm font-semibold text-white hover:bg-[#0A2F33]"
          >
            Get started
          </Button>
        </div>
      </div>
    </header>
  );
}
