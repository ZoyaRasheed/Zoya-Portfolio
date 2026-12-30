import { site } from "../site";

export const content = {
  colors: {
    black: "#000",
    white: "#fff",
    mist: "#f4f4f4",
    ink: "#121212",
    pink: "#ff9ec7",
    "soft-ink": "#5c5f66",
  },
  brand: { background: "#000000", text: "#ffffff", accent: "#ff9ec7", onAccent: "#121212" },

  hero: {
    headline: { first: ["From messy", "data"], last: "to smooth orbit." },
    text: "I build the systems that keep your product flying.",
    roles: ["Full stack developer", "Freelancer", "Tutor"],
    mission: {
      text: "I take scattered pieces and build a working system.",
      parts: ["API", "Database", "Auth", "Server"],
    },
  },

  about: {
    title: "About me",
    text: "I’m Zoya. I like the part of software nobody claps for: the query that got faster, the bug that never came back. When I’m not building it, I’m teaching someone else how to.",
  },

  work: {
    title: "My work",
    text: "Four sample projects holding the space until the real ones move in.",
    projects: [
      {
        name: "Tiffin",
        text: "Home cooks post a menu, neighbours order lunch, and the kitchen watches every order land live.",
        stack: ["Node.js", "PostgreSQL", "WebSockets"],
        link: { label: "See Tiffin’s code", href: site.links.github },
        preview: {
          type: "list",
          title: "Today’s orders",
          meta: "12:40",
          rows: [
            { label: "Daal chawal", tag: "Cooking", highlight: true },
            { label: "Chicken karahi", tag: "On its way" },
            { label: "Aloo paratha", tag: "Delivered" },
          ],
        },
      },
      {
        name: "Echo",
        text: "You talk, it writes. Voice notes turn into clean text you can search next week.",
        stack: ["Express", "Whisper", "Docker"],
        link: { label: "See Echo’s code", href: site.links.github },
        preview: {
          type: "voice",
          title: "Voice note",
          meta: "0:14",
          quote: "“Remind me to index the orders table before Friday.”",
        },
      },
      {
        name: "Halves",
        text: "Shared bills without the awkward message. Add what you paid and it settles who owes whom.",
        stack: ["React", "Node.js", "REST API"],
        link: { label: "See Halves’ code", href: site.links.github },
        preview: {
          type: "bill",
          title: "Murree trip",
          meta: "Rs 24,000",
          shares: [50, 30, 20],
          rows: [
            { label: "Sana owes you", value: "Rs 7,200" },
            { label: "Ali owes you", value: "Rs 4,800" },
          ],
        },
      },
      {
        name: "Slotly",
        text: "Lesson booking that never double-books, whatever time zone the student is in.",
        stack: ["Next.js", "PostgreSQL", "Google Calendar"],
        link: { label: "See Slotly’s code", href: site.links.github },
        preview: {
          type: "calendar",
          title: "This week",
          tag: "2 left",
          rows: [{ label: "Thursday, 5 pm", tag: "Booked", highlight: true }],
        },
      },
    ],
  },

  experience: {
    title: "Experience",
    jobs: [
      { dates: "June 2026 to now", company: "RightSteps", role: "Backend developer", text: "Node.js, Express and PostgreSQL features for a homeschooling and tutoring marketplace." },
      { dates: "July 2024 to now", company: "Preply", role: "Online tutor", text: "One-to-one lessons in HTML, CSS, JavaScript, React and Node.js." },
      { dates: "May 2024 to now", company: "WordPress", role: "Freelance developer", text: "Sites for clients in the US, with custom features, plugins and third-party APIs." },
      { dates: "June 2024 to July 2025", company: "Roadside Angel", role: "Website manager", text: "Kept the site healthy and tested every update before release." },
      { dates: "February 2020 to June 2024", company: "DoWell Research", role: "HR executive", text: "Hiring, onboarding and project coordination with the development teams." },
      { dates: "February 2019 to now", company: "Fiverr", role: "Level 2 seller", text: "Web development and content for clients across time zones." },
    ],
  },

  tech: {
    title: "Tech",
    groups: [
      { name: "Backend", items: ["Node.js", "Express", "PostgreSQL", "REST APIs"] },
      { name: "Front end", items: ["React", "Next.js", "JavaScript", "HTML", "CSS"] },
      { name: "Everything around it", items: ["Docker", "GitHub", "Python", "WordPress"] },
    ],
  },

  faq: {
    title: "Good to know",
    items: [
      { question: "What kind of role are you after?", answer: "Backend or full-stack development, including roles based in Saudi Arabia." },
      { question: "Do you still teach?", answer: "Yes, one-to-one on Preply. Every student gets their own plan, exercises and feedback." },
      { question: "What did you study?", answer: "Computer Science at COMSATS University Islamabad, 2021 to 2025, with a GPA of 3.64 out of 4 and a gold medal in 2022." },
      { question: "Which languages do you speak?", answer: "Urdu and English, and I’m learning Arabic. JavaScript if you count that one." },
    ],
  },

  contact: {
    title: "Let’s talk",
    text: "A role, a project, or a bug you can’t explain. Send it over.",
    copy: { idle: "Copy email", done: "Email copied", failed: "Copy blocked, select it instead" },
  },
};
