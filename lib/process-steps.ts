export type ProcessStep = {
  number: string;
  title: string;
  time: string;
  visual: "audit" | "design" | "install" | "app";
  summary: string;
  items: string[];
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Satellite & On-Site Audit",
    time: "3–5 days",
    visual: "audit",
    summary: "Satellite survey first, then we climb up and check in person.",
    items: ["Hour-by-hour shade check", "Rafters and main panel inspected", "A year of bills reviewed"],
  },
  {
    number: "02",
    title: "Custom Architectural Design & Permitting",
    time: "2–4 weeks",
    visual: "design",
    summary: "Panels laid out to suit your roof. Paperwork handled.",
    items: ["Engineer-stamped plans", "HOA renderings", "Utility application filed"],
  },
  {
    number: "03",
    title: "2-Day White-Glove Installation",
    time: "2 days",
    visual: "install",
    summary: "Our own crew. Floors covered. Every scrap cleaned up.",
    items: [
      "Every roof bolt sealed and photographed",
      "Wiring run inside, out of sight",
      "Walkthrough before we leave",
    ],
  },
  {
    number: "04",
    title: "PTO & App Monitoring",
    time: "1–3 weeks",
    visual: "app",
    summary: "Inspection, utility sign-off, and switch-on.",
    items: ["We meet the inspector", "Utility sign-off chased down", "App set up, service team watching"],
  },
];
