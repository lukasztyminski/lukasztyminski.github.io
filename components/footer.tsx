import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { messages } = useI18n();

  return (
    <footer className="py-8 border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p className="text-center">
            © {new Date().getFullYear()} Łukasz Tymiński.{" "}
            {messages.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
