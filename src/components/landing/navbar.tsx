"use client";

import { Button } from "@/components/ui/button";

interface NavbarProps {
  onGetStarted: () => void;
}

export function Navbar({ onGetStarted }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0D3B40]/95 text-white backdrop-blur-xs">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0C97A] rounded-xs"
        >
          <span
            aria-hidden="true"
            className="flex size-7 items-center justify-center rounded-full bg-white/10"
          >
            <span className="size-2.5 rounded-full bg-[#D4952A]" />
          </span>
          <span className="font-serif text-xl font-medium tracking-tight">
            Project Retire
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          <a
            href="#about"
            className="text-sm text-white/80 transition-colors hover:text-white"
          >
            About
          </a>
          <a
            href="#programs"
            className="text-sm text-white/80 transition-colors hover:text-white"
          >
            Programs
          </a>
          <a
            href="#faq"
            className="text-sm text-white/80 transition-colors hover:text-white"
          >
            FAQ
          </a>
        </nav>

        <Button
          type="button"
          size="sm"
          onClick={onGetStarted}
          className="bg-[#D4952A] px-4 font-semibold text-[#0D2326] hover:bg-[#C48620]"
        >
          Get started
        </Button>
      </div>
    </header>
  );
}
