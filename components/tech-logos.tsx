import { useI18n } from "@/lib/i18n";

export function TechLogos() {
  const { messages } = useI18n();
  const technologies = messages.tech.technologies;

  return (
    <section className="py-16 border-y border-border/40">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-center text-sm text-muted-foreground mb-8">
          {messages.tech.intro}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="text-xl">{tech.logo}</span>
              <span className="font-semibold tracking-wide">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
