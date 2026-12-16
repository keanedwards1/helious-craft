"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { onScrollFrame } from "@/lib/scroll";

const WORDS =
  "We've put solar on 2,480 roofs. We design it, install it, and stand behind it ourselves.".split(" ");

/** A sentence whose words light up one by one as it scrolls up the screen. */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    return onScrollFrame(() => {
      const top = ref.current?.getBoundingClientRect().top ?? 0;
      const viewport = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (viewport * 0.85 - top) / (viewport * 0.55)));
      return () => setLit(Math.round(progress * WORDS.length));
    });
  }, [reduced]);

  return (
    <section className="gutter section">
      <Reveal as="p" className="eyebrow">
        Since 2014
      </Reveal>
      <p ref={ref} className="display mt-8 max-w-[22ch] text-[clamp(2.2rem,5vw,5.2rem)] !leading-[1.02]">
        {WORDS.map((word, index) => (
          <Fragment key={index}>
            {index > 0 && " "}
            <span className="word" style={reduced || index < lit ? { opacity: 1 } : undefined}>
              {word}
            </span>
          </Fragment>
        ))}
      </p>
    </section>
  );
}
