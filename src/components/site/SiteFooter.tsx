import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Lock, Mail, MapPin } from "lucide-react";
import { usePortfolio } from "@/lib/portfolio";

export function SiteFooter() {
  const { data: portfolio } = usePortfolio();
  const { profile } = portfolio;
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-center">
        <div className="flex flex-wrap items-center justify-center gap-5">
          <a href={`mailto:${profile.email}`} className="flex items-center gap-1.5 hover:text-foreground">
            <Mail className="h-4 w-4" /> Email
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-foreground">
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-foreground">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4" /> {profile.location}
          </span>
          <Link to="/auth" className="flex items-center gap-1.5 text-primary hover:text-primary/80">
            <Lock className="h-3.5 w-3.5" /> Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
