export type Locale = "pl" | "en";

export const DEFAULT_LOCALE: Locale = "pl";

export const translations: Record<
  Locale,
  {
    meta: {
      title: string;
      description: string;
    };
    nav: {
      links: { name: string; href: string }[];
      cta: string;
    };
    hero: {
      badge: string;
      headlineLead: string;
      headlineHighlight: string;
      subtitle: string;
      primaryCta: string;
      command: string;
      copyLabel: string;
    };
    tech: {
      intro: string;
      technologies: { name: string; logo: string }[];
    };
    about: {
      label: string;
      titleLead: string;
      titleMuted: string;
      features: { icon: string; title: string; description: string }[];
    };
    skills: {
      label: string;
      title: string;
      description: string;
      note: string;
      categories: { name: string; skills: { name: string; level: number }[] }[];
    };
    projects: {
      label: string;
      title: string;
      description: string;
      viewAll: string;
      items: {
        title: string;
        description: string;
        image: string;
        technologies: string[];
        liveUrl: string;
        githubUrl: string;
        featured: boolean;
      }[];
    };
    experience: {
      label: string;
      title: string;
      description: string;
      items: {
        period: string;
        title: string;
        company: string;
        companyUrl: string;
        description: string;
        technologies: string[];
      }[];
    };
    contact: {
      label: string;
      title: string;
      description: string;
      emailCta: string;
      resumeCta: string;
      emailHref: string;
      social: { name: string; href: string }[];
    };
    footer: {
      builtWith: string;
      rights: string;
    };
  }
> = {
  pl: {
    meta: {
      title: "Łukasz Tymiński | Frontend developer",
      description:
        "Frontend developer budujący dopracowane, wydajne i dostępne doświadczenia webowe.",
    },
    nav: {
      links: [
        { name: "O mnie", href: "#about" },
        { name: "Umiejętności", href: "#skills" },
        { name: "Projekty", href: "#projects" },
        { name: "Doświadczenie", href: "#experience" },
        { name: "Kontakt", href: "#contact" },
      ],
      cta: "Porozmawiajmy",
    },
    hero: {
      badge: "Dostępny do współpracy",
      headlineLead: "Expert frontend developer tworzę",
      headlineHighlight: "nowoczesne aplikacje webowe",
      subtitle:
        "Buduję dostępne, dopracowane interfejsy w React, Nextjs + TypeScript. Stawiam na wydajność i detale, aby użytkownicy kochali produkt.",
      primaryCta: "Zobacz projekty",
      command: "npx create-awesome-project",
      copyLabel: "Skopiuj komendę",
    },
    tech: {
      intro: "Technologie, z którymi pracuję na co dzień",
      technologies: [
        { name: "React", logo: "⚛️" },
        { name: "TypeScript", logo: "TS" },
        { name: "Next.js", logo: "▲" },
        { name: "Tailwind", logo: "🌊" },
        { name: "Node.js", logo: "⬡" },
        { name: "GraphQL", logo: "◈" },
        { name: "Prisma", logo: "◇" },
        { name: "Vercel", logo: "▲" },
      ],
    },
    about: {
      label: "Kim jestem?",
      titleLead: "Senior frontend developer",
      titleMuted:
        "z pasją do budowania pięknych, dostępnych i szybkich doświadczeń webowych.",
      features: [
        {
          icon: "🎨",
          title: "Skupienie na designie",
          description:
            "Łączę projekt z implementacją, żeby interfejs idealnie odzwierciedlał makiety i był spójny.",
        },
        {
          icon: "⚡",
          title: "Wydajność przede wszystkim",
          description:
            "Optymalizuję każdy piksel i zapytanie — aplikacje ładują się błyskawicznie i przechodzą CWV 90+.",
        },
        {
          icon: "♿",
          title: "Dostępność",
          description:
            "Przestrzegam WCAG i tworzę inkluzywne doświadczenia działające na różnych urządzeniach.",
        },
      ],
    },
    skills: {
      label: "Techniczne kompetencje",
      title: "Moje umiejętności",
      description:
        "Lata doświadczenia w budowaniu produkcyjnych aplikacji na współczesnym stacku.",
      note: "Poziomy oparte na realnych projektach produkcyjnych",
      categories: [
        {
          name: "Frontend",
          skills: [
            { name: "React / Next.js", level: 95 },
            { name: "TypeScript", level: 90 },
            { name: "Tailwind CSS", level: 95 },
            { name: "Framer Motion", level: 85 },
          ],
        },
        {
          name: "Backend",
          skills: [
            { name: "Node.js", level: 80 },
            { name: "GraphQL", level: 75 },
            { name: "PostgreSQL", level: 70 },
            { name: "REST APIs", level: 85 },
          ],
        },
        {
          name: "Narzędzia",
          skills: [
            { name: "Git / GitHub", level: 90 },
            { name: "Figma", level: 80 },
            { name: "Vercel", level: 90 },
            { name: "Testy (Jest/Playwright)", level: 75 },
          ],
        },
      ],
    },
    projects: {
      label: "Wybrane prace",
      title: "Projekty",
      description:
        "Wybrane realizacje pokazujące moje podejście do jakości, UX i wydajności.",
      viewAll: "Zobacz wszystkie projekty na GitHubie",
      items: [
        {
          title: "GiriaNinja",
          description:
            "Portal B2B dla branży drzewnej z personalizowanymi wycenami, koszykami zakupowymi i panelem klienta dla stałych zamówień.",
          image: "/giria-ninja-thumbnail.svg",
          technologies: [
            "Next.js",
            "React",
            "TypeScript",
            "Prisma",
            "PostgreSQL",
            "Tailwind CSS",
          ],
          liveUrl: "https://www.girianinja.pl/",
          githubUrl: "https://github.com/lukasztyminski",
          featured: true,
        },
        {
          title: "Panel E‑commerce",
          description:
            "Rozbudowany panel administracyjny z analityką w czasie rzeczywistym, zarządzaniem stanem i zamówieniami.",
          image: "/ecommerce-dashboard-dark-theme.png",
          technologies: ["React", "TypeScript", "Tailwind CSS", "Chart.js"],
          liveUrl: "https://example.com",
          githubUrl: "https://github.com",
          featured: true,
        },
        {
          title: "Aplikacja do zadań",
          description:
            "Współdzielone tablice z drag-and-drop, aktualizacjami w czasie rzeczywistym i przestrzeniami zespołowymi.",
          image: "/task-management-app-kanban-board-dark.jpg",
          technologies: ["Next.js", "Prisma", "PostgreSQL", "Framer Motion"],
          liveUrl: "https://example.com",
          githubUrl: "https://github.com",
          featured: true,
        },
        {
          title: "Biblioteka komponentów",
          description:
            "Open-source’owa biblioteka React z 50+ dostępnymi komponentami, dokumentacją i Storybookiem.",
          image: "/component-library-documentation.jpg",
          technologies: ["React", "Storybook", "Rollup", "Jest"],
          liveUrl: "https://example.com",
          githubUrl: "https://github.com",
          featured: false,
        },
        {
          title: "Aplikacja pogodowa",
          description:
            "Aplikacja pogodowa z lokalizacją, mapami i płynnymi animacjami.",
          image: "/weather-app-dark-theme.jpg",
          technologies: ["React", "OpenWeather API", "Geolocation", "CSS"],
          liveUrl: "https://example.com",
          githubUrl: "https://github.com",
          featured: false,
        },
      ],
    },
    experience: {
      label: "Droga zawodowa",
      title: "Doświadczenie",
      description:
        "Moja ścieżka w budowaniu aplikacji webowych i pracy z zespołami produktowymi.",
      items: [
        {
          period: "2023 — obecnie",
          title: "Senior Front-End Developer",
          company: "Tech Company",
          companyUrl: "https://example.com",
          description:
            "Budowa i utrzymanie krytycznych komponentów UI. Współpraca z zespołami produktowymi i dostępności.",
          technologies: [
            "React",
            "TypeScript",
            "Next.js",
            "Tailwind CSS",
            "GraphQL",
          ],
        },
        {
          period: "2021 — 2023",
          title: "Front-End Developer",
          company: "Digital Agency",
          companyUrl: "https://example.com",
          description:
            "Tworzenie interaktywnych aplikacji webowych dla startupów i enterprise. Bliska współpraca z designerami.",
          technologies: ["JavaScript", "React", "SCSS", "WordPress", "Figma"],
        },
        {
          period: "2019 — 2021",
          title: "Junior Developer",
          company: "Web Studio",
          companyUrl: "https://example.com",
          description:
            "Budowa responsywnych stron dla klientów. Pisanie wydajnego, nowoczesnego kodu UI.",
          technologies: ["HTML", "CSS", "JavaScript", "jQuery", "PHP"],
        },
      ],
    },
    contact: {
      label: "Skontaktuj się",
      title: "Zbudujmy coś świetnego razem",
      description:
        "Jestem otwarty na nowe projekty i rozmowy. Jeśli masz pomysł lub chcesz pogadać — napisz do mnie.",
      emailCta: "Wyślij mi e-mail",
      resumeCta: "Pobierz CV",
      emailHref: "mailto:lttyminski@gmail.com",
      social: [
        { name: "GitHub", href: "https://github.com/lukasztyminski" },
        {
          name: "LinkedIn",
          href: "https://www.linkedin.com/in/%C5%82ukasz-tymi%C5%84ski-221460137",
        },
        { name: "Twitter", href: "https://x.com/lttyminski" },
        { name: "Email", href: "mailto:lttyminski@gmail.com" },
      ],
    },
    footer: {
      builtWith: "Zbudowane w Astro i Tailwind CSS",
      rights: "Wszelkie prawa zastrzeżone.",
    },
  },
  en: {
    meta: {
      title: "Łukasz Tymiński | Front-end developer",
      description:
        "Front-end developer crafting polished, performant, and accessible web experiences.",
    },
    nav: {
      links: [
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Experience", href: "#experience" },
        { name: "Contact", href: "#contact" },
      ],
      cta: "Get in Touch",
    },
    hero: {
      badge: "Available for hire",
      headlineLead: "Front-end developer for",
      headlineHighlight: "modern web experiences",
      subtitle:
        "I build accessible, polished interfaces with React and TypeScript. Performance, DX, and UX are my priorities.",
      primaryCta: "View my work",
      command: "npx create-awesome-project",
      copyLabel: "Copy command",
    },
    tech: {
      intro: "Technologies I work with every day",
      technologies: [
        { name: "React", logo: "⚛️" },
        { name: "TypeScript", logo: "TS" },
        { name: "Next.js", logo: "▲" },
        { name: "Tailwind", logo: "🌊" },
        { name: "Node.js", logo: "⬡" },
        { name: "GraphQL", logo: "◈" },
        { name: "Prisma", logo: "◇" },
        { name: "Vercel", logo: "▲" },
      ],
    },
    about: {
      label: "Who am I?",
      titleLead: "A senior frontend developer",
      titleMuted:
        "passionate about building beautiful, accessible, and performant web experiences.",
      features: [
        {
          icon: "🎨",
          title: "Design-focused",
          description:
            "I bridge design and engineering to deliver pixel-perfect, cohesive interfaces.",
        },
        {
          icon: "⚡",
          title: "Performance-first",
          description:
            "Every line is optimized — fast loads, smooth UX, and Core Web Vitals in the 90s.",
        },
        {
          icon: "♿",
          title: "Accessible",
          description:
            "I follow WCAG to build inclusive experiences that work for everyone.",
        },
      ],
    },
    skills: {
      label: "Technical Expertise",
      title: "My Skills",
      description:
        "Years of experience building production apps with modern tools.",
      note: "Proficiency levels based on real-world projects",
      categories: [
        {
          name: "Frontend",
          skills: [
            { name: "React / Next.js", level: 95 },
            { name: "TypeScript", level: 90 },
            { name: "Tailwind CSS", level: 95 },
            { name: "Framer Motion", level: 85 },
          ],
        },
        {
          name: "Backend",
          skills: [
            { name: "Node.js", level: 80 },
            { name: "GraphQL", level: 75 },
            { name: "PostgreSQL", level: 70 },
            { name: "REST APIs", level: 85 },
          ],
        },
        {
          name: "Tools",
          skills: [
            { name: "Git / GitHub", level: 90 },
            { name: "Figma", level: 80 },
            { name: "Vercel", level: 90 },
            { name: "Testing (Jest/Playwright)", level: 75 },
          ],
        },
      ],
    },
    projects: {
      label: "Featured Work",
      title: "My Projects",
      description:
        "Selected builds that showcase my approach to quality, UX, and performance.",
      viewAll: "View all projects on GitHub",
      items: [
        {
          title: "GiriaNinja",
          description:
            "B2B portal for the timber industry with tailored pricing flows, saved carts, and a customer dashboard for repeat orders.",
          image: "/giria-ninja-thumbnail.svg",
          technologies: [
            "Next.js",
            "React",
            "TypeScript",
            "Prisma",
            "PostgreSQL",
            "Tailwind CSS",
          ],
          liveUrl: "https://www.girianinja.pl/",
          githubUrl: "https://github.com/lukasztyminski",
          featured: true,
        },
        {
          title: "E-Commerce Dashboard",
          description:
            "A comprehensive admin dashboard with real-time analytics, inventory management, and order tracking.",
          image: "/ecommerce-dashboard-dark-theme.png",
          technologies: ["React", "TypeScript", "Tailwind CSS", "Chart.js"],
          liveUrl: "https://example.com",
          githubUrl: "https://github.com",
          featured: true,
        },
        {
          title: "Task Management App",
          description:
            "Collaborative task management with drag-and-drop, live updates, and team workspaces.",
          image: "/task-management-app-kanban-board-dark.jpg",
          technologies: ["Next.js", "Prisma", "PostgreSQL", "Framer Motion"],
          liveUrl: "https://example.com",
          githubUrl: "https://github.com",
          featured: true,
        },
        {
          title: "Component Library",
          description:
            "Open-source React library with 50+ accessible components, full docs, and Storybook integration.",
          image: "/component-library-documentation.jpg",
          technologies: ["React", "Storybook", "Rollup", "Jest"],
          liveUrl: "https://example.com",
          githubUrl: "https://github.com",
          featured: false,
        },
        {
          title: "Weather Application",
          description:
            "Weather app with geolocation forecasts, interactive maps, and smooth animations.",
          image: "/weather-app-dark-theme.jpg",
          technologies: ["React", "OpenWeather API", "Geolocation", "CSS"],
          liveUrl: "https://example.com",
          githubUrl: "https://github.com",
          featured: false,
        },
      ],
    },
    experience: {
      label: "Career Journey",
      title: "Experience",
      description:
        "My professional path building web apps and partnering with product teams.",
      items: [
        {
          period: "2023 — Present",
          title: "Senior Front-End Developer",
          company: "Tech Company",
          companyUrl: "https://example.com",
          description:
            "Building and maintaining critical UI components. Partnering with teams to ship accessible experiences.",
          technologies: [
            "React",
            "TypeScript",
            "Next.js",
            "Tailwind CSS",
            "GraphQL",
          ],
        },
        {
          period: "2021 — 2023",
          title: "Front-End Developer",
          company: "Digital Agency",
          companyUrl: "https://example.com",
          description:
            "Built interactive web apps for startups through enterprise. Led initiatives through close designer collaboration.",
          technologies: ["JavaScript", "React", "SCSS", "WordPress", "Figma"],
        },
        {
          period: "2019 — 2021",
          title: "Junior Developer",
          company: "Web Studio",
          companyUrl: "https://example.com",
          description:
            "Worked with designers to ship responsive sites. Wrote modern, performant UI code.",
          technologies: ["HTML", "CSS", "JavaScript", "jQuery", "PHP"],
        },
      ],
    },
    contact: {
      label: "Get in Touch",
      title: "Let's build something amazing together",
      description:
        "I'm open to new opportunities. If you have a project in mind or want to chat, reach out.",
      emailCta: "Send me an email",
      resumeCta: "Download Resume",
      emailHref: "mailto:lttyminski@gmail.com",
      social: [
        { name: "GitHub", href: "https://github.com" },
        {
          name: "LinkedIn",
          href: "https://www.linkedin.com/in/%C5%82ukasz-tymi%C5%84ski-221460137",
        },
        { name: "Twitter", href: "https://x.com/lttyminski" },
        { name: "Email", href: "mailto:lttyminski@gmail.com" },
      ],
    },
    footer: {
      builtWith: "Built with Astro and Tailwind CSS",
      rights: "All rights reserved.",
    },
  },
};

export const availableLocales: Locale[] = ["pl", "en"];
