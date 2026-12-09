import { Award, Briefcase, CheckCircle2, Clock, FolderGit2, Github, GraduationCap, Linkedin, Mail, MapPin } from "lucide-react";
import { UI, sortInProgressFirst, type TimelineItem } from "@/data/profile";
import { usePrefs } from "@/lib/i18n";
import { usePortfolio } from "@/lib/portfolio";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";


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

export function AboutSection() {
  const { t } = usePrefs();
  const { data: portfolio } = usePortfolio();
  const { profile, pillars, experience, education, languages } = portfolio;
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <section id="about" className="scroll-mt-24">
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


export function SkillsSection() {
  const { t } = usePrefs();
  const { data: portfolio } = usePortfolio();
  const { skills, certifications } = portfolio;
  return (
    <div id="skills" className="mx-auto max-w-5xl scroll-mt-16 px-5 py-16">
      <section id="technical-skills" className="scroll-mt-24">
        <SectionHeading index="05" title={t(UI.skillsTitle)} />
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
        <SectionHeading index="06" title={t(UI.certifications)} />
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


export function ProjectsSection() {
  const { t } = usePrefs();
  const { data: portfolio } = usePortfolio();
  const { profile, projects } = portfolio;
  return (
    <div id="projects" className="mx-auto max-w-5xl scroll-mt-16 px-5 py-16">
      <SectionHeading index="07" title={t(UI.projectsTitle)} />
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


export function ContactSection() {
  const { t } = usePrefs();
  const { data: portfolio } = usePortfolio();
  const { profile, faq } = portfolio;

  return (
    <div id="contact" className="mx-auto max-w-5xl scroll-mt-16 px-5 py-16">
      <SectionHeading index="08" title={t(UI.contactTitle)} />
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

      <section id="faq" className="mt-20 scroll-mt-24">
        <SectionHeading index="09" title={t(UI.faq)} />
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
