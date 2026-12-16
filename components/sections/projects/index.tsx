"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { ScrollTrigger } from "@/lib/gsap";
import { PROJECT_FILTERS, PROJECTS, type Project, type ProjectFilter } from "@/lib/projects";
import { ProjectCard } from "./project-card";
import { ProjectDialog } from "./project-dialog";

export function Projects() {
  // `round` counts filter clicks, so the cards replay their entrance even when the filter is unchanged.
  const [{ filter, round }, setFilter] = useState<{ filter: ProjectFilter; round: number }>({
    filter: "all",
    round: 0,
  });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = PROJECTS.filter((project) => filter === "all" || project.category === filter);

  // Filtering changes the page height, so parallax positions below need re-measuring.
  useEffect(() => {
    if (round > 0) ScrollTrigger.refresh();
  }, [round]);

  return (
    <section id="projects" className="gutter section">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Reveal as="p" className="eyebrow">
            Past projects
          </Reveal>
          <Reveal as="h2" className="display t-h2 mt-6 max-w-[12ch]">
            {"Roofs we've put our name on."}
          </Reveal>
        </div>
        <Reveal
          className="no-scrollbar -mx-5 flex gap-7 overflow-x-auto border-b border-line px-5 sm:mx-0 sm:px-0"
          role="toolbar"
          aria-label="Filter projects"
        >
          {PROJECT_FILTERS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter({ filter: id, round: round + 1 })}
              className="filter-tab shrink-0 pb-4 text-[15px]"
            >
              {label}
            </button>
          ))}
        </Reveal>
      </div>
      <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            position={visible.indexOf(project)}
            round={round}
            onOpen={() => {
              setSelected(project);
              setDialogOpen(true);
            }}
          />
        ))}
      </div>
      {visible.length === 0 && (
        <p className="py-16 text-center text-muted">No projects in this category yet.</p>
      )}
      <ProjectDialog project={selected} open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </section>
  );
}
