import { createFileRoute } from "@tanstack/react-router";
import { Award, CheckCircle2, Clock } from "lucide-react";
import { UI, sortInProgressFirst } from "@/data/profile";
import { usePrefs } from "@/lib/i18n";
import { usePortfolio } from "@/lib/portfolio";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills & Certifications — Niyantaben Patoliya" },
      {
        name: "description",
        content: "Cloud, DevOps, programming, and database skills plus certifications from Cisco, DCI, and Deutsche Rentenversicherung.",
      },
      { property: "og:title", content: "Skills & Certifications — Niyantaben Patoliya" },
      { property: "og:description", content: "AWS, Azure, Terraform, Docker, Kubernetes, CI/CD, Linux, and more." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Skills,
});

function Skills() {
  const { t } = usePrefs();
  const { data: portfolio } = usePortfolio();
  const { skills, certifications } = portfolio;
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <section id="technical-skills" className="scroll-mt-24">
        <SectionHeading index="01" title={t(UI.skillsTitle)} />
        <div className="grid gap-5 sm:grid-cols-2">
          {skills.map((g) => (
            <div key={g.group.en} className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-mono text-sm text-primary">{t(g.group)}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} className="rounded-md bg-secondary px-2.5 py-1 text-sm">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="certifications" className="mt-20 scroll-mt-24">
        <SectionHeading index="02" title={t(UI.certifications)} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sortInProgressFirst(certifications, (c) => !c.done).map((c) => (
            <div key={c.name.en} className="flex flex-col rounded-xl border border-border bg-card p-5">
              <Award className="h-5 w-5 text-primary" />
              <h3 className="mt-3 font-semibold">{t(c.name)}</h3>
              <p className="text-sm text-muted-foreground">{c.issuer}</p>
              <span
                className={`mt-4 inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-xs ${
                  c.done ? "bg-success/15 text-success" : "bg-accent text-accent-foreground"
                }`}
              >
                {c.done ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
                {t(c.done ? UI.completed : UI.inProgress)}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
