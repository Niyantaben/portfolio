import { Link } from "@tanstack/react-router";
import { Cloud, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { UI } from "@/data/profile";
import { usePrefs } from "@/lib/i18n";
import { usePortfolio } from "@/lib/portfolio";

const LINKS = [
  {
    to: "/about",
    label: UI.navAbout,
    children: [
      { hash: "experience", label: UI.experience },
      { hash: "education", label: UI.education },
      { hash: "languages", label: UI.languages },
    ],
  },
  {
    to: "/skills",
    label: UI.navSkills,
    children: [
      { hash: "technical-skills", label: UI.skillsTitle },
      { hash: "certifications", label: UI.certifications },
    ],
  },
  { to: "/projects", label: UI.navProjects, children: [] },
  { to: "/contact", label: UI.navContact, children: [] },
] as const;

export function SiteHeader() {
  const { t, lang, setLang, dark, toggleDark } = usePrefs();
  const { data: portfolio } = usePortfolio();
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary ring-2 ring-primary/40">
            <Cloud className="h-4 w-4" />
          </div>
          <span className="font-display text-base font-semibold tracking-tight sm:text-lg">{portfolio.profile.name}</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 text-sm font-medium md:flex">
          {LINKS.map((l) => {
            const isOpen = openMenu === l.to;
            return (
              <div
                key={l.to}
                className="relative py-5"
                onMouseEnter={() => l.children.length > 0 && setOpenMenu(l.to)}
                onMouseLeave={() => setOpenMenu((cur) => (cur === l.to ? null : cur))}
                onFocus={() => l.children.length > 0 && setOpenMenu(l.to)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setOpenMenu((cur) => (cur === l.to ? null : cur));
                  }
                }}
              >
                <Link
                  to={l.to}
                  onClick={() => setOpenMenu(null)}
                  className={`transition-colors hover:text-foreground ${isOpen ? "text-foreground" : "text-muted-foreground"}`}
                  activeProps={{ className: "text-primary" }}
                >
                  {t(l.label)}
                </Link>
                {l.children.length > 0 && isOpen && (
                  <div className="absolute left-1/2 top-full z-50 w-56 -translate-x-1/2 pt-2">
                    <div className="rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-lg">
                      {l.children.map((child) => (
                        <Link
                          key={child.hash}
                          to={l.to}
                          hash={child.hash}
                          onClick={(e) => {
                            setOpenMenu(null);
                            e.currentTarget.blur();
                          }}
                          className="block rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                        >
                          {t(child.label)}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-border p-0.5 font-mono text-xs">
            {(["en", "de"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
                  lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={toggleDark}
            aria-label="Toggle theme"
            className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
            className="rounded-full border border-border p-2 text-muted-foreground md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile navigation" className="border-t border-border px-5 py-3 md:hidden">
          {LINKS.map((l) => (
            <div key={l.to} className="py-1">
              <Link
                to={l.to}
                onClick={() => setOpen(false)}
                className="block py-2 text-sm font-medium text-muted-foreground"
                activeProps={{ className: "text-primary" }}
              >
                {t(l.label)}
              </Link>
              {l.children.length > 0 && (
                <div className="ml-3 border-l border-border pl-4">
                  {l.children.map((child) => (
                    <Link
                      key={child.hash}
                      to={l.to}
                      hash={child.hash}
                      onClick={() => setOpen(false)}
                      className="block py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {t(child.label)}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}
