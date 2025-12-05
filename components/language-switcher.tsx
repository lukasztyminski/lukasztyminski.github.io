import { locales, useI18n } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();

  return (
    <div className="flex items-center gap-1 rounded-full bg-secondary/50 border border-border/60 px-1 py-0.5">
      {locales.map((item) => (
        <button
          key={item}
          onClick={() => setLocale(item)}
          className={`px-2 py-1 text-xs font-semibold rounded-full transition-colors ${
            locale === item
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
          aria-label={`Switch language to ${item.toUpperCase()}`}
          type="button"
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
