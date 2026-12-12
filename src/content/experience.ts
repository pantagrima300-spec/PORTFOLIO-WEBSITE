/** Experience, achievements and leadership — all items from the CV. */
export interface Entry {
  id: string;
  kind: "Internship" | "Achievement" | "Leadership" | "Platform" | "Open Source";
  title: string;
  org: string;
  when?: string;
  summary: string;
  details: string[];
}

export const experience: Entry[] = [
  {
    id: "sip",
    kind: "Internship",
    title: "AI-Assisted Full-Stack Developer Intern",
    org: "TBI-GEU · Summer Internship Programme 2026",
    when: "June 2026 – Present",
    summary: "Full-stack work across frontend and backend, with FastAPI and Supabase.",
    details: [
      "Working on full-stack development tasks across frontend and backend components.",
      "Contributing to backend development using FastAPI.",
      "Working with Supabase integration and backend API workflows.",
    ],
  },
  {
    id: "kj5",
    kind: "Platform",
    title: "Kindle Junior 5.0 — Core Platform Development",
    org: "Graphic Era University",
    summary: "Core-team developer on a platform serving 500+ students.",
    details: [
      "Built backend services in Go and frontend interfaces with React and TypeScript.",
      "Contributed to the complete platform and its functionality; the platform is live and working.",
    ],
  },
  {
    id: "kj4",
    kind: "Achievement",
    title: "Kindle Junior 4.0 — Second Position",
    org: "Graphic Era IEEE Student Branch",
    summary: "Secured 2nd position.",
    details: ["Placed second at Kindle Junior 4.0, organised by the Graphic Era IEEE Student Branch."],
  },
  {
    id: "hack",
    kind: "Achievement",
    title: "3× Hackathon Finalist",
    org: "Hackathons",
    summary: "Reached the finals of three hackathons.",
    details: ["Reached the finals in three hackathons."],
  },
  {
    id: "ieee",
    kind: "Leadership",
    title: "IEEE Student Branch Member",
    org: "Graphic Era University",
    summary: "Hosted a session on website building, hosting and deployment.",
    details: [
      "Member of the IEEE Student Branch.",
      "Hosted an IEEE society session on website building, hosting and deployment.",
    ],
  },
  {
    id: "swoc",
    kind: "Open Source",
    title: "Open Source Contributor — SWOC Season 7",
    org: "Social Winter of Code (SWOC)",
    summary: "Contributor in Season 7 of Social Winter of Code.",
    details: ["Open source contributor in Social Winter of Code (SWOC) Season 7."],
  },
];
