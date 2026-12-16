"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { FAQS } from "@/lib/faqs";
import { ScrollTrigger } from "@/lib/gsap";

const PANEL_TRANSITION_MS = 600;

export function FaqList() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  function toggle(index: number) {
    setOpenIndex((current) => (current === index ? null : index));
    // The page height changed, so parallax positions below need re-measuring.
    setTimeout(() => ScrollTrigger.refresh(), PANEL_TRANSITION_MS);
  }

  return (
    <div className="border-t border-line">
      {FAQS.map(({ question, answer }, index) => {
        const open = index === openIndex;
        return (
          <div key={question} className="border-b border-line">
            <h4>
              <button
                type="button"
                id={`faq-q-${index}`}
                aria-expanded={open}
                aria-controls={`faq-a-${index}`}
                onClick={() => toggle(index)}
                className="group flex w-full items-center justify-between gap-8 py-7 text-left"
              >
                <span className="font-display text-[20px] font-medium tracking-[-0.02em] transition-colors group-hover:text-amber sm:text-[24px]">
                  {question}
                </span>
                <span className="acc-icon grid h-10 w-10 shrink-0 place-items-center rounded-[3px] border border-line">
                  <Icon name="plus" className="h-4 w-4" />
                </span>
              </button>
            </h4>
            <div
              className={`acc-panel${open ? " open" : ""}`}
              id={`faq-a-${index}`}
              role="region"
              aria-labelledby={`faq-q-${index}`}
            >
              <div>
                <p className="max-w-2xl pb-8 pr-14 text-[16px] leading-relaxed text-muted">{answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
