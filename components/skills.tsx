import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/lib/i18n";

export function Skills() {
  const { messages } = useI18n();
  const skillCategories = messages.skills.categories;

  return (
    <section id="skills" className="py-24 scroll-mt-20 bg-card/30">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-sm font-semibold text-pink-400 mb-4">
          {messages.skills.label}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          {messages.skills.title}
        </h2>
        <p className="text-muted-foreground max-w-2xl mb-12">
          {messages.skills.description}
        </p>

        <div className="rounded-2xl bg-card border border-border/50 p-8">
          <p className="text-sm text-muted-foreground mb-6">
            {messages.skills.note}
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category) => (
              <div key={category.name}>
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Badge
                    variant="secondary"
                    className="bg-primary/10 text-primary"
                  >
                    {category.name}
                  </Badge>
                </h3>
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-foreground font-medium">
                          {skill.name}
                        </span>
                        <span className="text-primary font-semibold">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
