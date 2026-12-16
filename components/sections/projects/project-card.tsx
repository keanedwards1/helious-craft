"use client";

import { useLayoutEffect, useRef } from "react";
import { Icon } from "@/components/ui/icon";
import { Photo } from "@/components/ui/photo";
import { REVEAL, useInView } from "@/hooks/use-in-view";
import { CATEGORY_LABELS, formatSystemSize, storageLabel, type Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  /** Place among the cards that match the filter, or -1 when filtered out. */
  position: number;
  round: number;
  onOpen: () => void;
};

export function ProjectCard({ project, position, round, onOpen }: ProjectCardProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, REVEAL);
  const filtered = round > 0;

  // Restart the entrance animation on every filter click.
  useLayoutEffect(() => {
    const card = ref.current;
    if (!card || round === 0) return;
    card.style.animationName = "none";
    void card.offsetWidth;
    card.style.animationName = "";
  }, [round]);

  return (
    <article
      ref={ref}
      data-reveal
      hidden={position === -1}
      className={`${inView || filtered ? "in" : ""}${filtered ? " card-in" : ""}`}
      style={filtered ? { animationDelay: `${position * 70}ms` } : undefined}
    >
      <button
        type="button"
        onClick={onOpen}
        className="group relative block w-full overflow-hidden rounded-[4px] text-left"
        aria-label={`View ${project.name}`}
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-sand">
          <Photo
            id={project.photo}
            alt={`${project.name}, ${project.location}, with rooftop or ground-mounted solar`}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover transition duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
          <span className="absolute left-5 top-5 rounded-[3px] bg-black/55 px-3 py-1.5 text-[11.5px] font-medium uppercase tracking-[0.12em] text-white">
            {CATEGORY_LABELS[project.category]}
          </span>
          <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-[3px] bg-white text-[#141615] opacity-0 transition duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
            <Icon name="arrow-up-right" className="h-4 w-4" />
          </span>
          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <p className="text-[13px] text-white/70">{project.location}</p>
            <h3 className="mt-1 font-display text-[28px] font-medium tracking-[-0.03em]">{project.name}</h3>
            <p className="mt-3 flex flex-wrap items-center gap-x-3 text-[14px] text-white/80">
              <span>{formatSystemSize(project)}</span>
              <span className="h-1 w-1 rounded-full bg-white/50" />
              <span>{storageLabel(project)}</span>
            </p>
          </div>
        </div>
      </button>
    </article>
  );
}
