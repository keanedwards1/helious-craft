"use client";

import { useOpenQuote } from "@/components/quote/quote-provider";
import { Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { Photo } from "@/components/ui/photo";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { formatInteger } from "@/lib/format";
import { CATEGORY_LABELS, formatAnnualOutput, formatSystemSize, type Project } from "@/lib/projects";

const CLOSE_ANIMATION_MS = 340;

type ProjectDialogProps = { project: Project | null; open: boolean; onClose: () => void };

export function ProjectDialog({ project, open, onClose }: ProjectDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} className="sheet" labelledBy="pdTitle">
      <div className="max-h-[calc(100dvh-24px)] overflow-y-auto rounded-[4px] bg-bg">
        {project && <ProjectDetails key={project.id} project={project} onClose={onClose} />}
      </div>
    </Dialog>
  );
}

function ProjectDetails({ project, onClose }: { project: Project; onClose: () => void }) {
  const openQuote = useOpenQuote();
  const reduced = useReducedMotion();

  const facts = [
    { label: "System", value: formatSystemSize(project), className: "num !text-[26px]" },
    {
      label: project.category === "offgrid" ? "Autonomy" : "Bill offset",
      value: `${project.offsetPercent}%`,
      className: "num !text-[26px] text-amber",
    },
    { label: "Panels", value: `${formatInteger(project.panels)} × ${project.watts} W`, className: "" },
    { label: "Storage", value: project.battery ?? "None", className: "" },
    { label: "Est. output", value: formatAnnualOutput(project), className: "" },
    { label: "On site", value: `${project.days} day${project.days > 1 ? "s" : ""}`, className: "" },
  ];

  function requestSimilar() {
    onClose();
    const property = project.category === "commercial" ? "Commercial" : "Residential";
    setTimeout(() => openQuote({ property }), reduced ? 0 : CLOSE_ANIMATION_MS);
  }

  return (
    <div className="grid lg:grid-cols-[1.25fr_1fr]">
      <div className="relative min-h-[320px] bg-sand sm:min-h-[440px] lg:min-h-[700px]">
        <Photo
          id={project.photo}
          alt={`${project.name}, ${project.location}`}
          sizes="(min-width: 1200px) 1050px, 100vw"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-col p-7 sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="label">
              {CATEGORY_LABELS[project.category]} · {project.year}
            </p>
            <h2 id="pdTitle" className="t-h3 mt-3">
              {project.name}
            </h2>
            <p className="mt-1 text-[15px] text-muted">{project.location}</p>
          </div>
          <button type="button" onClick={onClose} className="icon-btn shrink-0" aria-label="Close">
            <Icon name="x" className="h-5 w-5" />
          </button>
        </div>
        <p className="mt-6 text-[16px] leading-relaxed text-muted">{project.story}</p>
        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-line bg-line">
          {facts.map(({ label, value, className }) => (
            <div key={label} className="bg-bg p-5">
              <dt className="label">{label}</dt>
              <dd className={`mt-1.5 text-[17px] ${className}`}>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[14px] text-muted">{project.roof}</p>
        <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
          <button type="button" onClick={requestSimilar} className="btn btn-ink group flex-1">
            Build something similar{" "}
            <Icon
              name="arrow"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
          <button type="button" onClick={onClose} className="btn btn-outline">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
