import { createFileRoute } from "@tanstack/react-router";
import { FolderGit2, Github } from "lucide-react";
import { UI, sortInProgressFirst } from "@/data/profile";
import { usePrefs } from "@/lib/i18n";
import { usePortfolio } from "@/lib/portfolio";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Niyantaben Patoliya" },
      {
        name: "description",
        content: "Terraform + AWS infrastructure, the Cloud Engineer IHK project, the FoodLine Android app, and web applications built by Niyantaben Patoliya.",
      },
      { property: "og:title", content: "Projects — Niyantaben Patoliya" },
      { property: "og:description", content: "Cloud infrastructure, mobile, and web projects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Projects,
});

function Projects() {
  const { t } = usePrefs();
  const { data: portfolio } = usePortfolio();
  const { profile, projects } = portfolio;
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <SectionHeading index="01" title={t(UI.projectsTitle)} />
      <div className="grid gap-5 sm:grid-cols-2">
        {sortInProgressFirst(projects, (p) => Boolean(p.inProgress)).map((p) => (
          <article
            key={p.title}
            className="flex flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary"
          >
            <div className="flex items-start justify-between gap-3">
              <FolderGit2 className="h-7 w-7 text-primary" />
              {p.inProgress ? (
                <span className="rounded-full bg-accent px-2.5 py-1 font-mono text-xs text-accent-foreground">
                  {t(UI.inProgress)}
                </span>
              ) : (
                <span className="rounded-full bg-success/15 px-2.5 py-1 font-mono text-xs text-success">
                  {t(UI.completed)}
                </span>
              )}
            </div>
            <p className="mt-4 font-mono text-xs text-muted-foreground">{t(p.kind)}</p>
            <h3 className="mt-1 text-xl font-semibold">{p.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{t(p.text)}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((tag) => (
                <span key={tag} className="font-mono text-xs text-primary">
                  #{tag}
                </span>
              ))}
            </div>
            {p.link && (
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 self-start rounded-lg border border-border px-4 py-2 font-mono text-xs transition-colors hover:border-primary hover:text-primary"
              >
                <Github className="h-4 w-4" />
                View on GitHub
              </a>
            )}
          </article>
        ))}
      </div>
      <a
        href={profile.github}
        target="_blank"
        rel="noreferrer"
        className="mt-10 inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold transition-colors hover:border-primary"
      >
        <Github className="h-4 w-4" /> {t(UI.moreOnGithub)}
      </a>
    </div>
  );
}
