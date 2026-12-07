import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, GraduationCap } from "lucide-react";
import { UI, type TimelineItem } from "@/data/profile";
import { usePrefs } from "@/lib/i18n";
import { usePortfolio } from "@/lib/portfolio";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Niyantaben Patoliya, Cloud Engineer" },
      {
        name: "description",
        content: "Experience at Deutsche Rentenversicherung, teaching background, cloud training at DCI, MCA and BCA degrees, and languages.",
      },
      { property: "og:title", content: "About Niyantaben Patoliya" },
      { property: "og:description", content: "Experience, education, and languages of a Junior Cloud Engineer in Germany." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: About,
});

function Timeline({ items, icon: Icon }: { items: TimelineItem[]; icon: typeof Briefcase }) {
  const { t } = usePrefs();
  return (
    <ol className="relative space-y-8 border-l border-border pl-8">
      {items.map((item) => (
        <li key={item.org + item.title.en} className="relative">
          <span className="absolute -left-[45px] flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card">
            <Icon className="h-4 w-4 text-primary" />
          </span>
          <div className="rounded-xl border border-border bg-card p-6">
            <p className="font-mono text-xs text-primary">{t(item.period)}</p>
            <h3 className="mt-2 text-lg font-semibold">{t(item.title)}</h3>
            <p className="text-sm text-muted-foreground">{item.org}</p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
              {item.points.map((p) => (
                <li key={p.en} className="flex gap-2">
                  <span className="text-primary">▹</span>
                  <span>{t(p)}</span>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}

function About() {
  const { t } = usePrefs();
  const { data: portfolio } = usePortfolio();
  const { profile, pillars, experience, education, languages } = portfolio;
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <section>
        <SectionHeading index="01" title={t(UI.aboutTitle)} />
        <p className="text-lg leading-relaxed">{t(profile.intro)}</p>
        <p className="mt-4 leading-relaxed text-muted-foreground">{t(profile.about)}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {pillars.map((p) => (
            <div key={p.title.en} className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-semibold text-primary">{t(p.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(p.text)}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="mt-20 scroll-mt-24">
        <SectionHeading index="02" title={t(UI.experience)} />
        <Timeline items={experience} icon={Briefcase} />
      </section>

      <section id="education" className="mt-20 scroll-mt-24">
        <SectionHeading index="03" title={t(UI.education)} />
        <Timeline items={education} icon={GraduationCap} />
      </section>

      <section id="languages" className="mt-20 scroll-mt-24">
        <SectionHeading index="04" title={t(UI.languages)} />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {languages.map((l) => (
            <div key={l.name.en} className="rounded-xl border border-border bg-card p-5 text-center">
              <p className="font-semibold">{t(l.name)}</p>
              <p className="mt-1 font-mono text-sm text-primary">{t(l.level)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
