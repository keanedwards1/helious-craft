"use client";

import { useRef, type ElementType, type HTMLAttributes } from "react";
import { REVEAL, useInView } from "@/hooks/use-in-view";

type RevealProps = HTMLAttributes<HTMLElement> & { as?: "div" | "p" | "h2" | "figure" | "dl" };

/** Fades its content up the first time it scrolls into view. */
export function Reveal({ as = "div", className = "", ...props }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, REVEAL);
  const Tag = as as ElementType; // Widened so one ref type fits every tag.
  return <Tag ref={ref} data-reveal className={`${className}${inView ? " in" : ""}`} {...props} />;
}
