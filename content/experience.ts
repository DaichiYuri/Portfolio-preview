export type Role = {
  org: string;
  team?: string;
  title: string;
  start: string; // display string
  end: string;
  points: string[];
  todo?: string; // rendered as a visible TODO(mahi) placeholder
};

export const experience: Role[] = [
  {
    org: "Citi",
    title: "Software Engineer (Application Development Programmer Analyst 2)",
    start: "Sep 2025",
    end: "Present",
    points: ["Building backend in Java/Spring Boot, and AI agents and MCP servers in Python with Google ADK."],
  },
  {
    org: "Zoho",
    team: "Zecure",
    title: "Member of Technical Staff",
    start: "Jun 2023",
    end: "Aug 2025",
    points: ["Shipped production backend features as a Member of Technical Staff at Zoho."],
    todo: "confirm the Zoho blurb and add 2–3 achievements you're happy to make public",
  },
  {
    org: "Zoho",
    team: "Zecure",
    title: "Project Trainee",
    start: "Jan 2023",
    end: "Jun 2023",
    points: [],
    todo: "one line on what you worked on as a trainee",
  },
];

export const education = {
  school: "Puducherry Technological University",
  degree: "B.Tech, Electronics & Communication Engineering",
  start: "2019",
  end: "2023",
  grade: "CGPA 9.2",
};

export const awards = [
  { title: "Winner, INGENIUM 2021", detail: "Brain Tumour Segmentation & 3D Reconstruction", project: "brain-tumour-segmentation" },
  { title: "Finalist, Smart India Hackathon 2022", detail: "Conversational Chatbot Builder", project: "chatbot-builder" },
];
