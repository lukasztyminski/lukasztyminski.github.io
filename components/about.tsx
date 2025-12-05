import { useI18n } from "@/lib/i18n";

export function About() {
  const { messages } = useI18n();
  const about = messages.about;

  return (
    <section id="about" className="py-24 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Label */}
        <p className="text-sm font-semibold text-pink-400 mb-4">
          {about.label}
        </p>

        {/* Main Heading */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold max-w-3xl">
          <span className="text-foreground">{about.titleLead} </span>
          <span className="text-muted-foreground">{about.titleMuted}</span>
        </h2>

        {/* Feature Cards Grid */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {about.features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="group p-6 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/50 transition-all hover:bg-card">
      <div className="w-12 h-12 rounded-xl bg-linear-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center text-2xl mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}
