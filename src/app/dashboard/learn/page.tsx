"use client";

import * as React from "react";
import { BookOpen, Check, Clock } from "lucide-react";
import type { GuideCategory, LearningGuide } from "@/lib/employee-data";
import { useEmployeeState } from "@/lib/use-employee-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const CATEGORIES: ("All" | GuideCategory)[] = [
  "All",
  "Foundations",
  "SSS & Benefits",
  "Healthcare",
  "Investing Basics",
];

export default function LearningHubPage() {
  const { state, publishedGuides, toggleGuideRead } = useEmployeeState();
  const [selectedCategory, setSelectedCategory] = React.useState<
    "All" | GuideCategory
  >("All");
  const [activeGuide, setActiveGuide] = React.useState<LearningGuide | null>(
    null
  );

  const filteredGuides = React.useMemo(() => {
    if (selectedCategory === "All") return publishedGuides;
    return publishedGuides.filter((g) => g.category === selectedCategory);
  }, [publishedGuides, selectedCategory]);

  const activeGuideRead = activeGuide
    ? state.readGuideIds.includes(activeGuide.id)
    : false;

  return (
    <div className="animate-editorial-enter space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">
            Self-paced financial education
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Learning hub
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Short, plain-language guides designed to help you make calm
            decisions—zero jargon, zero sales pitches.
          </p>
        </div>

        <Badge variant="teal" className="self-start sm:self-auto">
          {state.readGuideIds.filter((id) => publishedGuides.some((g) => g.id === id)).length} of {publishedGuides.length} guides read
        </Badge>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Guide categories">
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                active
                  ? "border-[#0D3B40] bg-[#0D3B40] text-white"
                  : "border-border bg-white text-muted-foreground hover:border-primary/40 hover:text-foreground"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Editorial Guide Grid */}
      <div className="grid gap-5 md:grid-cols-2">
        {filteredGuides.map((guide) => {
          const isRead = state.readGuideIds.includes(guide.id);
          return (
            <article
              key={guide.id}
              className="flex flex-col justify-between rounded-2xl border border-border bg-white p-6 transition-colors duration-200 hover:border-primary/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#9A6812]">
                    {guide.category}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5" />
                      {guide.readMinutes} min
                    </span>
                    {isRead && (
                      <Badge variant="teal" className="px-2 py-0 text-[11px]">
                        <Check className="size-3" />
                        Read
                      </Badge>
                    )}
                  </div>
                </div>

                <h2 className="mt-3 font-serif text-xl font-medium leading-snug tracking-tight text-foreground">
                  {guide.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {guide.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <button
                  type="button"
                  onClick={() => setActiveGuide(guide)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline cursor-pointer"
                >
                  <BookOpen className="size-4" />
                  Read guide
                </button>
                <button
                  type="button"
                  onClick={() => toggleGuideRead(guide.id)}
                  className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
                >
                  {isRead ? "Mark unread" : "Mark as read"}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Reading Modal */}
      <Dialog
        open={Boolean(activeGuide)}
        onOpenChange={(open) => {
          if (!open) setActiveGuide(null);
        }}
      >
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
          {activeGuide && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 text-xs font-medium text-[#9A6812]">
                  <span>{activeGuide.category}</span>
                  <span>·</span>
                  <span>{activeGuide.readMinutes} min read</span>
                </div>
                <DialogTitle className="mt-1 text-2xl leading-snug">
                  {activeGuide.title}
                </DialogTitle>
                <DialogDescription>{activeGuide.summary}</DialogDescription>
              </DialogHeader>

              <div className="mt-4 space-y-5">
                <div className="rounded-xl border border-border bg-secondary/70 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Key takeaways
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {activeGuide.takeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-foreground"
                      >
                        <span className="mt-1 flex size-4 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                          <Check className="size-2.5" />
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeGuide.sections.map((section) => (
                  <div key={section.heading}>
                    <h3 className="font-serif text-lg font-medium text-foreground">
                      {section.heading}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {section.body}
                    </p>
                  </div>
                ))}

                <div className="flex items-center justify-between border-t border-border pt-4">
                  <Button
                    type="button"
                    variant={activeGuideRead ? "outline" : "default"}
                    onClick={() => toggleGuideRead(activeGuide.id)}
                    className={
                      activeGuideRead
                        ? ""
                        : "bg-[#0D3B40] text-white hover:bg-[#0A2F33]"
                    }
                  >
                    <Check className="size-4" />
                    {activeGuideRead ? "Completed" : "Mark as read"}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setActiveGuide(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
