/**
 * Single source of truth for personal details. Edit here; the whole site updates.
 * Everything below is taken from Agrima's CV (Agrima_Pant_CV.docx).
 */
const base = import.meta.env.BASE_URL;

export const profile = {
  name: "Agrima Pant",
  firstName: "Agrima",
  lastName: "Pant",
  role: "Full-Stack Developer · CSE Undergraduate",
  location: "Dehradun, Uttarakhand, India",
  headline: "Building ideas into digital experiences.",
  intro:
    "Computer Science undergraduate at Graphic Era University. I build web platforms end to end — Go and FastAPI behind React and TypeScript — and I like understanding why a system works before I ship it.",
  interests: [
    "Full-Stack Development",
    "Software Engineering",
    "Backend & REST APIs",
    "Cloud & Web Platforms",
    "Technology Research",
  ],
  email: "pantagrima300@gmail.com",
  phone: "+91 93194 93563",
  phoneHref: "+919319493563",
  github: "https://github.com/pantagrima300-spec",
  linkedin: "https://www.linkedin.com/in/agrima-pant-186631373/",
  photo: `${base}images/agrima.webp`,
  cvPdf: `${base}cv/Agrima_Pant_CV.pdf`,
  cvFileName: "Agrima_Pant_CV.pdf",
};

export const about = {
  lead: "I'm drawn to the part of software where an idea becomes something people actually use.",
  paragraphs: [
    "I'm pursuing a B.Tech in Computer Science and Engineering at Graphic Era University (2025–2029). What began as curiosity about how websites work has become hands-on building: event platforms, a map-based routing tool and a backend for an agriculture application.",
    "I've worked across the stack — Go and FastAPI services, REST APIs, Supabase and MongoDB, with React and TypeScript on the front — and I've done it in teams, which has taught me as much about communication and coordination as about code.",
    "Hackathons, IEEE Student Branch activities and the TBI-GEU internship keep me experimenting and solving real problems under real constraints. I'm still learning, and I'm looking for internships and collaborations where I can keep doing that.",
  ],
  facts: [
    { k: "Studying", v: "B.Tech CSE, Graphic Era University" },
    { k: "Internship", v: "AI-Assisted Full-Stack Developer Intern, TBI-GEU SIP 2026" },
    { k: "Based in", v: "Dehradun, India" },
  ],
};

export const education = {
  school: "Graphic Era University",
  degree: "B.Tech — Computer Science and Engineering",
  years: "2025 – 2029",
  status: "Undergraduate",
  location: "Dehradun, Uttarakhand",
  focus: [
    "Software engineering and web development",
    "Object-oriented programming and databases",
    "Hands-on projects, hackathons and IEEE Student Branch",
  ],
};
