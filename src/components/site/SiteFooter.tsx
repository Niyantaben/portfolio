import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Lock, Mail, MapPin } from "lucide-react";
import { PROFILE, UI } from "@/data/profile";
import { usePrefs } from "@/lib/i18n";

export function SiteFooter() {
  const { t } = usePrefs();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {PROFILE.name}. {t(UI.rights)}
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-1.5 hover:text-foreground">
            <Mail className="h-4 w-4" /> Email
          </a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-foreground">
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-foreground">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4" /> {PROFILE.location}
          </span>
          <Link to="/auth" className="flex items-center gap-1.5 text-primary hover:text-primary/80">
            <Lock className="h-3.5 w-3.5" /> Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
