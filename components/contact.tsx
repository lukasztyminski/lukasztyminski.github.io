import { Button } from "@/components/ui/button";
import {
  GithubIcon,
  LinkedInIcon,
  TwitterIcon,
} from "@/components/custom-icons";
import { useI18n } from "@/lib/i18n";
import { MailIcon } from "lucide-react";

export function Contact() {
  const { messages } = useI18n();
  const socialLinks = messages.contact.social;

  return (
    <section id="contact" className="py-24 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative rounded-3xl bg-gradient-to-br from-purple-500/10 via-card to-pink-500/10 border border-border/50 p-12 md:p-16 text-center overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl" />

          <div className="relative">
            <p className="text-sm font-semibold text-pink-400 mb-4">
              {messages.contact.label}
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              {messages.contact.title}
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8 text-balance">
              {messages.contact.description}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 px-8"
                asChild
              >
                <a href={messages.contact.emailHref}>
                  <MailIcon className="mr-2 h-4 w-4" />
                  {messages.contact.emailCta}
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                asChild
              >
                <a href="/resume.pdf" target="_blank" rel="noreferrer">
                  {messages.contact.resumeCta}
                </a>
              </Button>
            </div>

            <div className="flex items-center justify-center gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-secondary/50 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all"
                  aria-label={link.name}
                >
                  {link.name === "GitHub" && <GithubIcon className="h-5 w-5" />}
                  {link.name === "LinkedIn" && (
                    <LinkedInIcon className="h-5 w-5" />
                  )}
                  {link.name === "Twitter" && (
                    <TwitterIcon className="h-5 w-5" />
                  )}
                  {link.name === "Email" && <MailIcon className="h-5 w-5" />}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
