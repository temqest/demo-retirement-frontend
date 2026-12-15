import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring rounded-xs"
        >
          <span
            aria-hidden="true"
            className="flex size-7 items-center justify-center rounded-full bg-primary/10"
          >
            <span className="size-2.5 rounded-full bg-amber" />
          </span>
          <span className="font-serif text-xl font-medium tracking-tight text-foreground">
            Project Retire
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          <a
            href="#estimator"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Estimator
          </a>
          <a
            href="#life-stages"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            By life stage
          </a>
          <a
            href="#guides"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Guides
          </a>
        </nav>

        <Button asChild size="sm" className="px-4">
          <a href="#estimator">Check readiness</a>
        </Button>
      </div>
    </header>
  );
}
