import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/lib/i18n";

export function Experience() {
  const { messages } = useI18n();
  const experiences = messages.experience.items;

  return (
    <section id="experience" className="py-24 scroll-mt-20 bg-card/30">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-sm font-semibold text-pink-400 mb-4">
          {messages.experience.label}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          {messages.experience.title}
        </h2>
        <p className="text-muted-foreground max-w-2xl mb-12">
          {messages.experience.description}
        </p>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative grid md:grid-cols-2 gap-8 ${index % 2 === 0 ? "" : "md:direction-rtl"}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 w-3 h-3 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 -translate-x-1 md:-translate-x-1.5 mt-2" />

                {/* Content */}
                <div
                  className={`pl-8 md:pl-0 ${
                    index % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16 md:direction-ltr"
                  }`}
                >
                  <span className="text-sm font-mono text-primary">
                    {exp.period}
                  </span>
                  <h3 className="text-xl font-semibold text-foreground mt-1">
                    {exp.title}
                  </h3>
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {exp.company}
                  </a>
                  <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                    {exp.description}
                  </p>
                  <div
                    className={`flex flex-wrap gap-2 mt-4 ${index % 2 === 0 ? "md:justify-end" : ""}`}
                  >
                    {exp.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-primary/10 text-primary text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
