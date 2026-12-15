"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import {
  EDUCATION_GUIDES,
  type GuideCategory,
} from "@/lib/synthetic-data";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CATEGORIES: GuideCategory[] = [
  "All",
  "Retirement",
  "Savings",
  "Protection",
];

export function EducationPreview() {
  const [category, setCategory] = React.useState<GuideCategory>("All");
  const [openId, setOpenId] = React.useState<string | null>(
    EDUCATION_GUIDES[0].id
  );

  const visibleGuides =
    category === "All"
      ? EDUCATION_GUIDES
      : EDUCATION_GUIDES.filter((g) => g.category === category);

  return (
    <section
      id="guides"
      className="scroll-mt-20 border-t border-border bg-secondary py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Plain-language guides, built for busy workdays
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Short, practical reads that explain retirement math, benefits, and
              protection without financial jargon.
            </p>
          </div>

          <Tabs
            value={category}
            onValueChange={(v) => setCategory(v as GuideCategory)}
          >
            <TabsList className="bg-[#E8EEEC] p-1">
              {CATEGORIES.map((item) => (
                <TabsTrigger key={item} value={item}>
                  {item}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="mt-10 divide-y divide-border border-y border-border">
          {visibleGuides.map((guide) => {
            const isOpen = openId === guide.id;
            return (
              <div key={guide.id} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : guide.id)}
                  className="group flex w-full items-start justify-between gap-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring rounded-xs"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span className="font-medium text-primary">
                        {guide.category}
                      </span>
                      <span>{guide.readTime}</span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-medium text-foreground transition-colors group-hover:text-primary">
                      {guide.title}
                    </h3>
                    <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                      {guide.summary}
                    </p>
                  </div>
                  <ChevronDown
                    className={`mt-2 size-5 shrink-0 text-muted-foreground transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="mt-4 max-w-2xl border-l-2 border-primary/30 pl-4">
                    <p className="text-xs font-medium text-muted-foreground">
                      Key takeaways
                    </p>
                    <ul className="mt-2 space-y-2 text-sm leading-relaxed text-foreground/90">
                      {guide.keyTakeaways.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
