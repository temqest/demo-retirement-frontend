"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  delay?: number;
  variant?: "rise" | "scale" | "fade" | "line";
}

/**
 * Lightweight, GPU-composited scroll reveal using IntersectionObserver.
 * Animates once on entry and respects prefers-reduced-motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  variant = "rise",
  style,
  ...props
}: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenClass =
    variant === "line"
      ? "origin-left scale-x-0 opacity-0"
      : variant === "scale"
        ? "opacity-0 translate-y-2 scale-[0.985]"
        : variant === "fade"
          ? "opacity-0"
          : "opacity-0 translate-y-4";

  const visibleClass =
    variant === "line"
      ? "origin-left scale-x-100 opacity-100"
      : "opacity-100 translate-y-0 scale-100";

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: visible && delay > 0 ? `${delay}ms` : "0ms",
        ...style,
      }}
      className={cn(
        "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
        visible ? visibleClass : hiddenClass,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
