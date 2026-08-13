export const skillGroups = [
  {
    title: "Frontend",
    items: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "HTML / CSS",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend & CMS",
    items: ["Node.js", "NestJS", "PHP", "Symfony", "WordPress", "Full-Stack"],
  },
  {
    title: "State & Data",
    items: ["Zustand", "RTK / Redux", "TanStack Query", "Zod", "SQL / NoSQL"],
  },
  {
    title: "Cloud & AI",
    items: [
      "AWS",
      "Azure",
      "Azure Cognitive Services",
      "OpenAI",
      "Anthropic",
      "Google AI",
      "Інтеграція AI у проєкти",
      "Розробка AI-агентів",
    ],
  },
  {
    title: "Tools & Methods",
    items: [
      "Agile / Scrum",
      "Git / GitHub",
      "SCADA Systems",
      "Project Management",
      "Technical Training",
    ],
  },
] as const;

export const languages = [
  { name: "Українська", level: "Рідна" },
  { name: "English", level: "B1" },
] as const;
