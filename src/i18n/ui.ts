export const LOCALES = ["pl", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const PATHS: Record<Locale, string> = { pl: "/", en: "/en/" };

const pl = {
  meta: {
    title: "Łukasz Tymiński — Senior Frontend Developer",
    description:
      "Łukasz Tymiński, Senior Frontend Developer. React i TypeScript, interfejsy webowe od 2014 roku. Przyjmuję zlecenia freelance.",
  },
  nav: {
    label: "Nawigacja",
    about: "O mnie",
    exp: "Doświadczenie",
    projects: "Projekty",
    stack: "Stack",
    contact: "Kontakt",
    lang: "Język",
  },
  hero: {
    role: "Senior Frontend Developer",
    lede: "Buduję interfejsy webowe od 2014 roku. Dziś pracuję głównie z Reactem i TypeScriptem przy dużych aplikacjach opartych na mikroserwisach.",
    status: "Przyjmuję zlecenia freelance",
    write: "Napisz do mnie",
    seeExp: "Zobacz doświadczenie",
  },
  about: {
    h: "O mnie",
    p1: "Zaczynałem od kodowania layoutów i stron na WordPressie. Potem przyszły dedykowane CMS-y, Vue i Angular, a od kilku lat pracuję przede wszystkim z Reactem. Obecnie jako Senior Frontend Developer w firmie drEryk rozwijam oprogramowanie dla placówek medycznych.",
    p2: "Najlepiej czuję się tam, gdzie złożoną logikę biznesową trzeba zamienić w prosty i przewidywalny interfejs: rozbudowane formularze, synchronizacja stanu z serwerem, typy, które pilnują reszty kodu. Chętnie uczę się nowych technologii, ale narzędzia dobieram do problemu, a nie do mody.",
    years: "lat w zawodzie",
    english: "angielski, EF SET 76/100",
    engB: "Inż.",
    eng: "sieci komputerowe, WWSI",
  },
  exp: {
    h: "Doświadczenie",
    intro:
      "Pasek przy każdym stanowisku pokazuje, ile trwało na tle całej kariery.",
    now: "obecnie",
    badge: "teraz",
    sideH: "Równolegle od 2016: freelance jako MEGERdesign",
    sideP:
      "Strony i aplikacje dla klientów: wdrożenia na WordPressie (Timber, Twig, ACF), headless CMS-y (np. DatoCMS) oraz aplikacje w Reakcie, Next.js i Angularze, łącznie z logiką biznesową po stronie frontendu.",
    sideCta: "Zapytaj o projekt",
  },
  projects: {
    h: "Projekty",
    intro: "Wybrane realizacje, które można zobaczyć na żywo.",
    visit: "Otwórz stronę",
    more: "Więcej kodu na GitHubie",
  },
  stack: {
    h: "Stack",
    daily: "Na co dzień",
    also: "Pracowałem też z",
    tools: "Narzędzia i proces",
    legend: "to technologie, z których korzystam w obecnym projekcie.",
    legendBold: "Pogrubione",
  },
  edu: {
    h: "Edukacja",
    wwsi: "Inżynier, sieci komputerowe i telekomunikacja",
    ab: "Inżynieria oprogramowania",
    certT: "Certyfikat",
    cert: "76/100, poziom C2 Proficient",
    techT: "Zawód",
    tech: "Technik informatyk",
  },
  contact: {
    h: "Masz projekt? Porozmawiajmy.",
  },
};

type Dict = typeof pl;

const en: Dict = {
  meta: {
    title: "Łukasz Tymiński — Senior Frontend Developer",
    description:
      "Łukasz Tymiński, Senior Frontend Developer. React and TypeScript, building web interfaces since 2014. Open to freelance work.",
  },
  nav: {
    label: "Navigation",
    about: "About",
    exp: "Experience",
    projects: "Projects",
    stack: "Stack",
    contact: "Contact",
    lang: "Language",
  },
  hero: {
    role: "Senior Frontend Developer",
    lede: "I’ve been building web interfaces since 2014. These days I work mostly with React and TypeScript on large applications backed by microservices.",
    status: "Open to freelance work",
    write: "Get in touch",
    seeExp: "See experience",
  },
  about: {
    h: "About",
    p1: "I started out coding layouts and WordPress sites, then moved on to custom CMSs, Vue and Angular, and for the past several years I’ve worked mainly with React. I’m currently a Senior Frontend Developer at drEryk, building software for healthcare providers.",
    p2: "I’m at my best where complex business logic has to become a simple, predictable interface: data-heavy forms, server state synchronisation, types that keep the rest of the code honest. I enjoy learning new technologies, but I pick tools to fit the problem, not the hype.",
    years: "years in the field",
    english: "English, EF SET 76/100",
    engB: "BEng",
    eng: "computer networking, WWSI",
  },
  exp: {
    h: "Experience",
    intro:
      "The bar next to each role shows how long it lasted relative to the whole career.",
    now: "present",
    badge: "now",
    sideH: "Alongside, since 2016: freelancing as MEGERdesign",
    sideP:
      "Websites and apps for clients: WordPress builds (Timber, Twig, ACF), headless CMSs (e.g. DatoCMS), and React, Next.js and Angular apps, including front-end business logic.",
    sideCta: "Ask about a project",
  },
  projects: {
    h: "Projects",
    intro: "Selected work you can see live.",
    visit: "Visit site",
    more: "More code on GitHub",
  },
  stack: {
    h: "Stack",
    daily: "Day to day",
    also: "Also worked with",
    tools: "Tools and process",
    legend: "marks what I use on my current project.",
    legendBold: "Bold",
  },
  edu: {
    h: "Education",
    wwsi: "BEng, Computer Systems Networking and Telecommunications",
    ab: "Computer Software Engineering",
    certT: "Certificate",
    cert: "76/100, C2 Proficient",
    techT: "Vocational title",
    tech: "IT Technician (technik informatyk)",
  },
  contact: {
    h: "Got a project? Let’s talk.",
  },
};

export const UI: Record<Locale, Dict> = { pl, en };

/* ---------- helpers ---------- */

export const pick = (v: string | Record<Locale, string>, lang: Locale) =>
  typeof v === "string" ? v : v[lang];

export const toMonths = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
};

export const nowMonths = (d = new Date()) =>
  d.getFullYear() * 12 + d.getMonth();

export const fmtMonth = (ym: string, lang: Locale) => {
  const [y, m] = ym.split("-").map(Number);
  return new Intl.DateTimeFormat(lang === "pl" ? "pl-PL" : "en-US", {
    month: "short",
    year: "numeric",
  }).format(new Date(y, m - 1, 1));
};

const plYears = (n: number) => {
  if (n === 1) return "1 rok";
  const few = n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20);
  return `${n} ${few ? "lata" : "lat"}`;
};

export const fmtDuration = (months: number, lang: Locale) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const out: string[] = [];
  if (y)
    out.push(lang === "pl" ? plYears(y) : `${y} ${y === 1 ? "yr" : "yrs"}`);
  if (m) out.push(lang === "pl" ? `${m} mies.` : `${m} mo`);
  return out.join(" ") || (lang === "pl" ? "1 mies." : "1 mo");
};
