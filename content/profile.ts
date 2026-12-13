// Single source of truth for facts about Mahi. Presentation lives in src/.
// The email address is deliberately NOT here: it is assembled at runtime in
// src/lib/email.ts so it never appears in exported HTML (except on /resume).

export const SITE_URL = "https://daichiyuri.github.io/Portfolio";

export const profile = {
  name: "Mahipal Rajpurohit",
  shortName: "Mahi",
  handle: "DaichiYuri",
  role: "Software Engineer",
  employer: "Citi",
  officialTitle: "Application Development Programmer Analyst 2",
  headline: "Building backend in Java/Spring Boot, and AI agents and MCP servers in Python with Google ADK.",
  lookingFor: "Open to conversations about backend & AI-agent engineering roles.",
  location: "Based in India · Bengaluru / Hyderabad / Chennai / remote, and open to relocating abroad.",
  tagline: "Creating worlds with code, canvas & cosmic tales.",
  links: {
    github: "https://github.com/DaichiYuri",
    linkedin: "https://www.linkedin.com/in/mahipal-rajpurohit-00b4601a7",
    instagram: "https://www.instagram.com/duh_vincing/",
    pinterest: "https://in.pinterest.com/duh_vincing/",
  },
  resumePdf: "/resume/Mahipal_Rajpurohit_Resume.pdf",
} as const;

export const about = {
  logic: [
    "I'm a tech enthusiast with a passion for both hardware and software. As an ECE graduate, I've always been fascinated by the interplay between circuits and code, finding joy in creating solutions that blend the two.",
    "Today I'm building backend in Java/Spring Boot, and AI agents and MCP servers in Python with Google ADK.",
  ],
  art: [
    "Beyond technology, I'm a storyteller and an artist. Through fiction I explore imaginative realms, and through painting I capture moments and emotions that words alone can't express.",
    "This site is that mix in one place: projects, paintings and stories. If something here resonates, I'd love to hear from you.",
  ],
} as const;

export const skills: { group: string; items: string[] }[] = [
  { group: "Backend", items: ["Java", "Spring Boot", "REST API development", "Microservices", "SQL"] },
  { group: "AI / Agents", items: ["Python", "Google ADK", "AI agents", "MCP", "PyTorch (U-Net, ResNet)"] },
  { group: "Frontend", items: ["React", "TypeScript", "Three.js"] },
  { group: "DevOps", items: ["Docker", "CI/CD", "Linux", "Cloudflare"] },
  { group: "Hardware", items: ["Embedded C", "ESP8266 / ESP32", "KiCad"] },
];
