"use client";

import * as React from "react";
import { Accordion as AccordionPrimitive } from "radix-ui";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

function Accordion({
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "relative border-b border-border transition-colors duration-300 first:border-t data-[state=open]:bg-secondary/60",
        "before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-[#D4952A] before:opacity-0 before:transition-opacity before:duration-300 data-[state=open]:before:opacity-100",
        className
      )}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group flex min-h-14 flex-1 cursor-pointer items-center justify-between gap-3.5 px-4 py-4 text-left text-[15px] font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:gap-4 sm:px-5 sm:py-5 sm:text-base [&[data-state=open]_[data-accordion-icon]>svg]:rotate-180 [&[data-state=open]_[data-accordion-icon]]:border-primary/25 [&[data-state=open]_[data-accordion-icon]]:bg-primary [&[data-state=open]_[data-accordion-icon]]:text-white",
          className
        )}
        {...props}
      >
        <span className="leading-snug">{children}</span>
        <span
          data-accordion-icon=""
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-white text-muted-foreground transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-primary/30 group-hover:text-primary"
        >
          <ChevronDown className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden text-sm text-muted-foreground data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
      {...props}
    >
      <div className={cn("px-4 pb-5 pt-0 pr-5 leading-relaxed sm:px-5 sm:pb-6 sm:pr-12", className)}>
        {children}
      </div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
