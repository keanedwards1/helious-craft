"use client";

import { useEffect, useState, type RefObject } from "react";

type InViewOptions = { threshold?: number; rootMargin?: string; once?: boolean };

/** Whether the element is on screen. With `once` (the default) it stays true after the first time. */
export function useInView(
  ref: RefObject<Element | null>,
  { threshold = 0, rootMargin = "0px", once = true }: InViewOptions = {},
) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[entries.length - 1].isIntersecting;
        setInView(visible);
        if (visible && once) observer.disconnect();
      },
      { threshold, rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, threshold, rootMargin, once]);

  return inView;
}

/** Options shared by everything that fades up as it scrolls into view. */
export const REVEAL = { threshold: 0.05, rootMargin: "0px 0px -10% 0px" } satisfies InViewOptions;
