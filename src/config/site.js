const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

const links = {
  github: "https://github.com/zoyarasheed",
  linkedin: "https://linkedin.com/in/zoya-rasheed-b09156266",
};

export const site = {
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000"),

  name: "Zoya Rasheed",
  logo: "zoya",
  email: "zoyaa4840@gmail.com",
  links,
  handle: { label: "@zoyarasheed", href: links.github },

  nav: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Tech", href: "#tech" },
    { label: "Contact", href: "#contact" },
  ],
  contactLinks: [
    { label: "GitHub", href: links.github },
    { label: "LinkedIn", href: links.linkedin },
    { label: "Back to top", href: "#hero" },
  ],

  seo: {
    title: "Zoya Rasheed | Backend Developer and Tutor",
    description:
      "Zoya Rasheed is a backend developer and tutor working in Node.js, Express and PostgreSQL. See projects, experience and tech stack, and get in touch.",
    keywords: [
      "Zoya Rasheed",
      "backend developer",
      "Node.js developer",
      "Express",
      "PostgreSQL",
      "REST APIs",
      "full-stack developer",
      "React",
      "Next.js",
      "JavaScript tutor",
    ],
    locale: "en_US",
    jobTitle: "Backend Developer",
    alumniOf: "COMSATS University Islamabad",
    knowsAbout: ["Node.js", "Express", "PostgreSQL", "REST APIs", "Docker", "React", "Next.js", "JavaScript", "Python", "WordPress"],
    knowsLanguage: ["Urdu", "English"],
    googleVerification: "",
  },
};
