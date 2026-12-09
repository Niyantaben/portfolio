import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Cloud, Cpu, Terminal } from "lucide-react";
import { UI } from "@/data/profile";
import { usePrefs } from "@/lib/i18n";
import { usePortfolio } from "@/lib/portfolio";
import { AboutSection, ContactSection, ProjectsSection, SkillsSection } from "@/components/site/Sections";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Niyantaben Patoliya — Junior Cloud Engineer & Software Developer" },
      {
        name: "description",
        content: "Junior Cloud Engineer and Software Developer in Germany working with AWS, Terraform, Docker, Linux, Azure, and DevOps.",
      },
      { property: "og:title", content: "Niyantaben Patoliya — Junior Cloud Engineer" },
      {
        property: "og:description",
        content: "AWS, Terraform, Docker, Linux, Azure, and DevOps — portfolio, experience, and contact.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Home,
});

function Home() {
  const { t } = usePrefs();
  const { data: portfolio } = usePortfolio();
  const { profile, pillars, experience, certifications, projects } = portfolio;
  const stats = [
    { value: `${experience.length}+`, label: { en: "Professional roles", de: "Berufliche Stationen" } },
    { value: `${certifications.length}`, label: { en: "Certifications", de: "Zertifikate" } },
    { value: `${projects.length}`, label: { en: "Projects", de: "Projekte" } },
  ];

  return (
    <>
      <section id="top" className="relative overflow-hidden bg-grid">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.3fr_1fr] md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
              <span className="h-2 w-2 animate-pulse rounded-full bg-success" />
              {t(UI.openToWork)}
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-4 font-mono text-base text-primary sm:text-lg">{t(profile.role)}</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{t(profile.intro)}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {profile.stack.map((s) => (
                <span key={s} className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs">
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/"
                hash="contact"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                {t(UI.contactMe)} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/"
                hash="projects"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold transition-colors hover:border-primary"
              >
                {t(UI.viewProjects)}
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="overflow-hidden rounded-2xl bg-card glow-ring">
              <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive" />
                <span className="h-2.5 w-2.5 rounded-full bg-chart-4" />
                <span className="h-2.5 w-2.5 rounded-full bg-success" />
                <span className="ml-3 font-mono text-xs text-muted-foreground">~/niyanta</span>
              </div>
              <div className="aspect-square w-full flex flex-col justify-center p-6 bg-secondary/30 font-mono text-xs space-y-2">
                <p className="text-primary font-semibold">$ terraform plan</p>
                <p className="text-muted-foreground">+ aws_vpc.main (10.0.0.0/16)</p>
                <p className="text-muted-foreground">+ aws_subnet.public_a</p>
                <p className="text-muted-foreground">+ docker_container.app</p>
                <p className="text-success font-semibold pt-2">Plan: 3 to add, 0 to change, 0 to destroy.</p>
              </div>

              <div className="space-y-1 border-t border-border p-4 font-mono text-xs text-muted-foreground">
                <p>
                  <span className="text-primary">$</span> terraform apply
                </p>
                <p className="text-success">✓ Apply complete! Ready to join your team.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-border px-5">
          {stats.map((s) => (
            <div key={s.label.en} className="py-8 text-center">
              <p className="font-display text-3xl font-bold text-primary sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{t(s.label)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-3xl font-bold tracking-tight">{t(UI.highlights)}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            { icon: Cloud, ...pillars[0]! },
            { icon: Terminal, ...pillars[1]! },
            {
              icon: Cpu,
              title: { en: "Infrastructure as Code", de: "Infrastructure as Code" },
              text: {
                en: "Repeatable, version-controlled infrastructure with Terraform, Docker, and CI/CD pipelines.",
                de: "Wiederholbare, versionierte Infrastruktur mit Terraform, Docker und CI/CD-Pipelines.",
              },
            },
          ].map((p) => (
            <div key={p.title.en} className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary">
              <p.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-lg font-semibold">{t(p.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(p.text)}</p>
            </div>
          ))}
        </div>
      </section>
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}
