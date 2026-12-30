import { site } from "../site";

export const content = {
  colors: { pink: "#ffbad8", burg: "#4f0826", lime: "#d3ff3a" },
  brand: { background: "#ffbad8", text: "#4f0826", accent: "#d3ff3a", onAccent: "#4f0826" },

  hero: {
    firstName: "Zoya",
    lastName: "Rasheed",
    text: "Backend developer who makes serious systems feel fun, and a tutor who makes code click.",
    actions: [
      { label: "See my work", href: "#work", dark: true },
      { label: "Say hi", href: "#contact" },
    ],
  },

  marquee: ["Backend developer", "JavaScript tutor", "API person", "Bug hunter"],

  about: {
    title: "About me",
    lead: "I’m Zoya Rasheed. I build the part of the app you never see but always feel: the logic, the data, the APIs that answer before you blink.",
    paragraphs: [
      "I studied Computer Science at COMSATS University Islamabad and work mostly in Node.js and PostgreSQL, with React when the front end needs me too.",
      "When I’m not building, I’m teaching. Explaining code to beginners keeps my own code honest: if I can’t say it simply, I rewrite it.",
    ],
  },

  work: {
    title: "My work",
    text: "Four things I’d happily talk about for an hour. These are sample projects for now, waiting for the real ones.",
    projects: [
      { name: "Tiffin", art: "bowl", text: "Home cooks post today’s menu, neighbours order lunch, and the kitchen sees every order land live.", stack: ["Node.js", "PostgreSQL", "WebSockets"], link: { label: "See the code", href: site.links.github } },
      { name: "Echo", art: "wave", text: "Talk, and it writes. Voice notes become clean, searchable text you can actually find again next week.", stack: ["Express", "Whisper", "Docker"], link: { label: "See the code", href: site.links.github } },
      { name: "Halves", art: "coin", text: "Shared bills without the awkward message. Add an expense, pick who was there, and it works out who owes what.", stack: ["React", "Node.js", "REST API"], link: { label: "See the code", href: site.links.github } },
      { name: "Slotly", art: "calendar", text: "Lesson booking that never double-books. Tutors set their hours once and students grab a time in any time zone.", stack: ["Next.js", "PostgreSQL", "Google Calendar"], link: { label: "See the code", href: site.links.github } },
    ],
  },

  experience: {
    title: "Experience",
    jobs: [
      { dates: "June 2026 to now", company: "RightSteps", text: "Backend developer. Node.js, Express and PostgreSQL features for a homeschooling and tutoring marketplace." },
      { dates: "July 2024 to now", company: "Preply", text: "Online tutor. One-to-one lessons in HTML, CSS, JavaScript, React and Node.js." },
      { dates: "May 2024 to now", company: "WordPress freelance", text: "Custom sites for clients in the US, with plugins, third-party APIs and a lot of bug hunting." },
      { dates: "June 2024 to July 2025", company: "Roadside Angel", text: "Website manager. Kept the site healthy and tested every update before release." },
      { dates: "February 2020 to June 2024", company: "DoWell Research", text: "HR executive. Hiring, onboarding and coordinating with the development teams." },
      { dates: "February 2019 to now", company: "Fiverr", text: "Level 2 seller. Web development and content for clients across time zones." },
    ],
  },

  tech: {
    title: "Tech",
    groups: [
      { name: "Backend", items: ["Node.js", "Express", "PostgreSQL", "REST APIs", "Docker"] },
      { name: "Front end", items: ["React", "Next.js", "JavaScript", "HTML", "CSS"] },
      { name: "Also", items: ["Python", "WordPress", "GitHub"] },
    ],
    balls: ["Node.js", "React", "PostgreSQL", "Docker", "Express", "Next.js", "Python", "JavaScript", "REST APIs", "HTML", "CSS", "WordPress", "GitHub"],
  },

  contact: {
    title: "Say hi",
    text: "Got a role, a project or a question about code? My inbox is open.",
    copy: { idle: "Copy email", done: "Copied", failed: "Select it to copy" },
  },
};
