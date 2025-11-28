import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"

export function Hero() {
  const { messages } = useI18n()
  const hero = messages.hero

  return (
    <section className="relative py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-3 rounded-full bg-secondary/80 border border-border px-3 py-1.5 text-sm mb-8">
          <div className="h-40 w-40 rounded-full overflow-hidden border border-border/70">
            <img
              src="/avatar.jpg"
              alt="Łukasz Tymiński picture"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>

        </div>

        {/* Main Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance max-w-4xl mx-auto">
          <span className="text-foreground">{hero.headlineLead} </span>
          <span className="bg-linear-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            {hero.headlineHighlight}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
          {hero.subtitle}
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="bg-linear-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 px-8"
            asChild
          >
            <a href="#projects">{hero.primaryCta}</a>
          </Button>

        </div>
      </div>
    </section>
  )
}
