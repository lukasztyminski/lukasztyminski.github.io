import type { Locale } from "@/i18n/ui";

/** Tekst w obu językach albo jeden wspólny. */
export type Localized = string | Record<Locale, string>;

export const PROFILE = {
  name: "Łukasz Tymiński",
  email: "lttyminski@gmail.com",
  careerStart: "2014-01",
  links: {
    linkedin:
      "https://www.linkedin.com/in/%C5%82ukasz-tymi%C5%84ski-221460137/",
    github: "https://github.com/lukasztyminski",
    x: "https://x.com/lttyminski",
  },
};

export type Job = {
  role: Localized;
  company: string;
  /** RRRR-MM */
  start: string;
  /** RRRR-MM, null = obecnie */
  end: string | null;
  place: Localized;
  note?: Localized;
  tags?: string[];
};

/** Doświadczenie z LinkedIn, od najnowszego. */
export const JOBS: Job[] = [
  {
    role: "Senior Frontend Developer",
    company: "drEryk",
    start: "2026-02",
    end: null,
    place: { pl: "Kraków, zdalnie", en: "Kraków, remote" },
  },
  {
    role: "Senior Frontend Developer",
    company: "Inetum",
    start: "2026-01",
    end: "2026-11",
    place: { pl: "Warszawa, zdalnie", en: "Warsaw, remote" },
  },
  {
    role: "Senior Frontend Developer",
    company: "Grupa Pracuj",
    start: "2021-09",
    end: "2025-12",
    place: { pl: "Warszawa, zdalnie", en: "Warsaw, remote" },
  },
  {
    role: "Senior Frontend Developer",
    company: "Inetum",
    start: "2020-08",
    end: "2021-08",
    place: { pl: "Warszawa", en: "Warsaw" },
  },
  {
    role: "React Developer",
    company: "3e Software House",
    start: "2019-03",
    end: "2020-04",
    place: { pl: "Warszawa", en: "Warsaw" },
    tags: ["React", "Redux", "styled-components", "Context API", "MongoDB"],
  },
  {
    role: { pl: "Programista front-end", en: "Front-end Developer" },
    company: "IBIF.PL",
    start: "2018-05",
    end: "2019-03",
    place: "Lublin",
    tags: ["Vue.js", "Laravel CMS", "SCSS", "webpack", "gulp"],
  },
  {
    role: "Frontend Developer",
    company: "INCRED Web & Mobile",
    start: "2017-01",
    end: "2018-03",
    place: "Łódź",
  },
  {
    role: "Junior Frontend Developer",
    company: "Domi Art",
    start: "2014-08",
    end: "2016-01",
    place: { pl: "Warszawa", en: "Warsaw" },
    note: {
      pl: "Praktyki, staż, potem pierwszy etat",
      en: "Internship, then first full-time role",
    },
  },
  {
    role: { pl: "Specjalista IT", en: "IT Specialist" },
    company: "DATABROKER SA",
    start: "2014-01",
    end: "2015-01",
    place: { pl: "Warszawa", en: "Warsaw" },
  },
];

export type Project = {
  title: string;
  url: string;
  /** Zrzut ekranu 1200×609 w /public */
  image: string;
  description: Localized;
  tags: string[];
};

export const PROJECTS: Project[] = [
  {
    title: "Giria Ninja",
    url: "https://www.girianinja.pl/",
    image: "/giria-ninja.jpg",
    description: {
      pl: "Strona klubu MMA i Muay Thai z Białej Podlaskiej: oferta zajęć, grafik, cennik karnetów, galeria i treningi online.",
      en: "Website for an MMA and Muay Thai club in Biała Podlaska: classes, timetable, membership pricing, gallery and online training.",
    },
    tags: ["Next.js", "React"],
  },
];

export const STACK = {
  daily: [
    { name: "React", core: true },
    { name: "TypeScript", core: true },
    { name: "styled-components", core: true },
    { name: "React Query", core: true },
    { name: "React Hook Form", core: true },
    { name: "Next.js" },
    { name: "Redux, Context API" },
  ],
  also: [
    { name: "Angular 2+" },
    { name: "Vue.js" },
    { name: "Node.js" },
    { name: "Astro" },
    { name: "SCSS, Less, Stylus" },
    { name: "WordPress, Timber, ACF" },
    { name: "DatoCMS" },
    { name: "Laravel (CMS)" },
  ],
  tools: [
    { name: "Git, GitHub, GitLab" },
    { name: "Azure DevOps" },
    { name: "GitHub Actions, Jenkins" },
    { name: "Vite, webpack" },
    {
      name: {
        pl: "Mikroserwisy, multi‑repo",
        en: "Microservices, multi‑repo",
      } as Localized,
    },
  ],
} satisfies Record<string, { name: Localized; core?: boolean }[]>;
