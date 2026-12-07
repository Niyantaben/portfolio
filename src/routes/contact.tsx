import { createFileRoute } from "@tanstack/react-router";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { UI } from "@/data/profile";
import { usePrefs } from "@/lib/i18n";
import { usePortfolio } from "@/lib/portfolio";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Niyantaben Patoliya" },
      {
        name: "description",
        content: "Get in touch with Niyantaben Patoliya, Junior Cloud Engineer based in Pegnitz, Germany. Open to remote, hybrid, and on-site roles.",
      },
      { property: "og:title", content: "Contact Niyantaben Patoliya" },
      { property: "og:description", content: "Email, GitHub, LinkedIn, and recruiter FAQ for a Junior Cloud Engineer in Germany." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { t } = usePrefs();
  const { data: portfolio } = usePortfolio();
  const { profile, faq } = portfolio;

  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <SectionHeading index="01" title={t(UI.contactTitle)} />
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="font-semibold">{t(UI.profileDetails)}</h3>
        <div className="mt-4 space-y-4">
          <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground">
            <Mail className="h-4 w-4 text-primary" /> {profile.email}
          </a>
          <p className="flex items-center gap-3 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" /> {profile.location}
          </p>
          <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground">
            <Github className="h-4 w-4 text-primary" /> github.com/Niyanta-cloud
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground">
            <Linkedin className="h-4 w-4 text-primary" /> linkedin.com/in/niyantaben-patoliya
          </a>
        </div>
      </div>

      <section className="mt-20">
        <SectionHeading index="02" title={t(UI.faq)} />
        <Accordion type="single" collapsible className="rounded-xl border border-border bg-card px-6">
          {faq.map((f, i) => (
            <AccordionItem key={f.q.en} value={`q${i}`} className="last:border-b-0">
              <AccordionTrigger className="text-left">{t(f.q)}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{t(f.a)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
