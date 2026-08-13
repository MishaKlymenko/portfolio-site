export type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Full-Stack JavaScript Developer",
    company: "ELEMENTICA",
    location: "Ужгород",
    period: "Лис 2025 — дотепер",
    highlights: [
      "Full-stack розробка на Node.js і React для web-продуктів",
      "Участь у технічних та архітектурних рішеннях",
      "Робота в прозорій product/engineering культурі",
    ],
  },
  {
    role: "Викладач кафедри програмного забезпечення систем",
    company: "Ужгородський національний університет",
    location: "Ужгород",
    period: "Вер 2020 — дотепер",
    highlights: [
      "Операційні системи, ООП, веб-технології та веб-дизайн",
      "Практичні та лабораторні заняття для студентів",
      "Аспірантура з програмної інженерії (PhD, in progress)",
    ],
  },
  {
    role: "Academic Director of Engineering",
    company: "Hebron IT Academy for Orphans",
    location: "Львів",
    period: "Сер 2024 — Сер 2025",
    highlights: [
      "Розробка та викладання Full-Stack JavaScript/TypeScript матеріалів",
      "Практичні заняття з Ignition SCADA для промислової автоматизації",
      "Інтеграція AI (OpenAI API, Azure Cognitive Services) у навчальні проєкти",
      "Agile-управління студентськими проєктами та аналіз успішності",
      "Проєктування інженерної програми з сучасними фреймворками",
    ],
  },
  {
    role: "Mentor",
    company: "SoftServe",
    location: "Ужгород",
    period: "Трав 2021 — Трав 2024",
    highlights: [
      "Менторинг intern-груп з Web UI, Ruby on Rails та React/TypeScript",
      "Супровід SDLC: від вимог до sprint planning і delivery",
      "Agile/Scrum практики, code review через GitHub, Jira, Trello, Asana",
      "Корпоративні курси Microsoft Power Platform",
    ],
  },
  {
    role: "Full-Stack Web Developer",
    company: "RiseServ",
    location: "Ужгород",
    period: "Сер 2020 — Трав 2021",
    highlights: [
      "WordPress/WooCommerce та React SPA з TypeScript і Tailwind CSS",
      "Кастомні PHP-модулі та інтеграції AWS/Azure API",
      "RTK/Redux, TanStack Query, Zod для валідації даних",
      "Кешування, SEO-оптимізація та співпраця з дизайн-командами",
    ],
  },
];

export const education = [
  {
    degree: "Doctor of Philosophy (PhD) — in progress",
    school: "Ужгородський національний університет",
    field: "Software Engineering",
    year: "2026",
  },
  {
    degree: "Master's Degree",
    school: "Ужгородський національний університет",
    field: "Computer Engineering",
    year: "2019",
  },
  {
    degree: "Associate Degree",
    school: "Ужгородський національний університет",
    field: "Computer Engineering",
    year: "2015",
  },
] as const;
