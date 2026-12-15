import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-3 text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring rounded-sm"
        >
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-md border border-[#B9D8DA] bg-[#EBF5F5]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="size-5"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4 16.5C6.5 12.2 10.1 10 14.5 10C16.7 10 18.6 10.6 20 11.7"
                stroke="#B87A14"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M4 18.5H20"
                stroke="#0B5D63"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M12 4.5L18.5 7.2V11.8C18.5 15.2 15.8 18 12 19.5C8.2 18 5.5 15.2 5.5 11.8V7.2L12 4.5Z"
                stroke="#0B5D63"
                strokeWidth="1.75"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold leading-none tracking-tight text-foreground">
              Project Retire
            </span>
            <span className="mt-1 text-xs leading-none text-muted-foreground">
              Oakwood NBO Prototype
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          <a
            href="#privacy-sandbox"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Privacy sandbox
          </a>
          <a
            href="#how-it-works"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            How it works
          </a>
          <a
            href="#architecture"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            AWS architecture
          </a>
          <a
            href="#threat-defense"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Threat defense
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <Badge variant="amber" className="hidden sm:inline-flex">
            Synthetic data only
          </Badge>
          <Button asChild size="sm">
            <a href="#threat-defense">Test controls</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
