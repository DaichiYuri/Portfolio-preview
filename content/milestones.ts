// The journey, in order. Names are Mahi's own; blurbs come from the original site
// unless marked otherwise. `project` links a lantern to a project page.
export type Milestone = {
  id: string;
  name: string;
  when?: string;
  blurb: string;
  project?: string;
  todo?: string;
};

export const milestones: Milestone[] = [
  { id: "spark", name: "Spark of Curiosity", blurb: "Dove into the world of AI & robotics. Attended hands-on workshops that laid the foundation for everything ahead." },
  { id: "wired", name: "Wired to the Web", blurb: "Experimented with Arduino and ESP8266, and built my first IoT web server. Explored HTTP, MQTT, and WebSocket protocols to control real-world devices." },
  { id: "drone", name: "Drone Zone (Crash Course)", blurb: "Built a drone with ESP8266 and ESP32-CAM for live streaming. Took a wild ride into swarm coordination and control systems. (Yes, it tried to fly…)" },
  { id: "pandemic", name: "Pandemic Protector", when: "2021", project: "smart-covid-surveillance", blurb: "In a college hackathon, developed a smart COVID surveillance app with face-mask detection, patient similarity check, and contact tracking using ESP-CAM + Flask + CNNs." },
  { id: "tumor", name: "Tumor Tracker", when: "2021–22", project: "brain-tumour-segmentation", blurb: "At Ingenium Hackathon, developed brain tumor segmentation, 3D reconstruction, and survival prediction from CT scans — bridging healthcare and AI. Later extended the work to liver tumor analysis for JIPMER Hospital, under the guidance of Prof. Jayanthi Ma'am." },
  { id: "dsa", name: "DSA Dungeon", blurb: "Battled through CodeJam and CodeChef contests, sharpening my data structures & algorithms skills, one bug at a time." },
  { id: "chatbot", name: "ChatBot Builder", when: "2022", project: "chatbot-builder", blurb: "Built a smart chatbot builder for Dell during the Smart India Hackathon. Used DistilBERT for instant replies and T5 for PDF-based FAQ generation. Integrated flow control, context handling, and pretrained NLP models." },
  { id: "vr", name: "Into the VR-verse", when: "2022–23", project: "smart-glove-workspace", blurb: "Final year project: Built a virtual workspace using a smart data glove and 3D WebVR interface powered by ESP + Three.js + WebSockets + Express.js + Electron.js." },
  // Renamed at Mahi's request (was "Speedy Search Sorcerer").
  { id: "search", name: "Cache & Seek", blurb: "As a project trainee, engineered a fast and generic search module with Redis caching and automatic DB fallback on cache misses.", todo: "confirm the new name (was “Speedy Search Sorcerer”)" },
  // Renamed at Mahi's request (was "Security Sentinel").
  { id: "security", name: "Hardening the Stack", blurb: "Explored Docker and Kubernetes (Minikube), while mastering 37 web security vulnerabilities. Applied this knowledge to mitigate 3 critical issues in my app team — including SQL Injection, ZipBomb, and ZipSlip.", todo: "confirm the new name (was “Security Sentinel”)" },
  { id: "zoho", name: "Member of Technical Staff, Zoho", when: "2023–25", blurb: "Shipped production backend features as a Member of Technical Staff at Zoho.", todo: "confirm this placeholder blurb" },
  { id: "citi", name: "Software Engineer, Citi", when: "2025–now", project: "ai-agents-citi", blurb: "Teaching enterprise systems to talk to AI agents." },
  { id: "continues", name: "…And the Journey Continues", blurb: "Every step taught me something new. The road ahead is filled with endless bytes of adventure." },
];
