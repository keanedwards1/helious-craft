import type { ReactNode } from "react";
import { CountUp } from "@/components/ui/animated-number";
import { Icon } from "@/components/ui/icon";
import { Photo } from "@/components/ui/photo";
import { Scrub } from "@/components/ui/scrub";
import { LiveOutput } from "./live-output";

const HEADLINE = ["Solar, built", "like it's going on", "our own roof."];

function Stat({ label, className, children }: { label: string; className: string; children: ReactNode }) {
  return (
    <div className={className}>
      <dt className="label !text-white/55">{label}</dt>
      <dd className="num mt-1.5 text-[30px] sm:text-[36px]">{children}</dd>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#0d1a2b] text-white"
    >
      <Scrub effect="heroMedia" className="absolute inset-0">
        <Photo
          id={16427010}
          alt="All-black solar panels on the gabled roofs of new homes under a deep blue sky"
          sizes="100vw"
          preload
          fetchPriority="high"
          className="h-full w-full object-cover object-[70%_50%]"
        />
      </Scrub>
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />

      <Scrub
        effect="heroContent"
        className="gutter relative flex flex-1 flex-col justify-end pb-12 pt-36 sm:pb-16"
      >
        <p className="hero-fade inline-flex w-fit items-center gap-2.5 rounded-[3px] border border-white/25 bg-white/10 px-4 py-2 text-[12.5px] font-medium uppercase tracking-[0.14em] backdrop-blur-md">
          <span className="pulse-dot h-2 w-2 rounded-full bg-[#5FD39A] text-[#5FD39A]" />
          Avg. local offset: <span>94%</span>
        </p>
        <h1 className="display t-hero mt-8 max-w-[11ch]">
          {HEADLINE.map((line, index) => (
            <span key={line} className="hero-line">
              <span style={{ transitionDelay: `${index * 0.07}s` }}>{line}</span>
            </span>
          ))}
        </h1>
        <div className="hero-fade mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-[18px] leading-relaxed text-white/80">
            Family-run crews. All-black panels. Backup for when the lines go down.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#savings" className="btn btn-white group">
              Calculate Your Savings{" "}
              <Icon
                name="arrow"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a href="#projects" className="btn btn-glass">
              View Installations
            </a>
          </div>
        </div>
      </Scrub>

      <div className="hero-fade relative border-t border-white/15">
        <dl className="gutter grid grid-cols-2 lg:grid-cols-4">
          <Stat label="Roofs completed" className="py-6 pr-4 lg:py-7">
            <CountUp to={2480} />+
          </Stat>
          <Stat label="Days on your roof" className="border-l border-white/15 py-6 pl-5 lg:py-7 lg:pl-8">
            <CountUp to={2} />
          </Stat>
          <Stat
            label="Warranty"
            className="border-t border-white/15 py-6 pr-4 lg:border-l lg:border-t-0 lg:py-7 lg:pl-8"
          >
            <CountUp to={25} /> yrs
          </Stat>
          <LiveOutput />
        </dl>
      </div>
    </section>
  );
}
