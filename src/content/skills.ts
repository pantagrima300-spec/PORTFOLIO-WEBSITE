/**
 * Skills verified from the CV, the projects and the public repositories.
 * Add or remove entries freely; the A–Z wall is generated from this list.
 */
export type Category = "Languages" | "Frontend" | "Backend & Data" | "Cloud & Tools" | "Foundations";

export const categories: Category[] = ["Languages", "Frontend", "Backend & Data", "Cloud & Tools", "Foundations"];

export const skills: { name: string; cat: Category; note?: string }[] = [
  { name: "C++", cat: "Languages", note: "Evacuation routing engine" },
  { name: "CMake", cat: "Cloud & Tools" },
  { name: "CSS", cat: "Frontend" },
  { name: "DBMS", cat: "Foundations" },
  { name: "FastAPI", cat: "Backend & Data", note: "TBI-GEU SIP · Agri Saathi" },
  { name: "Git", cat: "Cloud & Tools" },
  { name: "GitHub", cat: "Cloud & Tools" },
  { name: "Go", cat: "Languages", note: "Kindle Junior 5.0 backend" },
  { name: "Google Gemini API", cat: "Backend & Data", note: "AgriSathi-AI repository" },
  { name: "HTML", cat: "Frontend" },
  { name: "JavaScript", cat: "Languages" },
  { name: "Leaflet", cat: "Frontend", note: "Interactive maps" },
  { name: "MongoDB", cat: "Backend & Data" },
  { name: "Next.js", cat: "Frontend", note: "Repositories on GitHub" },
  { name: "Object-Oriented Programming", cat: "Foundations" },
  { name: "OpenStreetMap", cat: "Backend & Data", note: "Road-network data" },
  { name: "Python", cat: "Languages" },
  { name: "React", cat: "Frontend" },
  { name: "Render", cat: "Cloud & Tools", note: "Backend deployment" },
  { name: "REST APIs", cat: "Backend & Data" },
  { name: "Supabase", cat: "Backend & Data" },
  { name: "Tailwind CSS", cat: "Frontend" },
  { name: "TypeScript", cat: "Languages" },
  { name: "Vercel", cat: "Cloud & Tools", note: "Frontend deployment" },
  { name: "Vite", cat: "Frontend" },
  { name: "VS Code", cat: "Cloud & Tools" },
];
