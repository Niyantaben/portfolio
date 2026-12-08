import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalLink, LogOut, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import {
  checkIsAdmin,
  savePortfolioSection,
  usePortfolio,
  type PortfolioData,
  type PortfolioSection,
} from "@/lib/portfolio";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProfileEditor } from "@/components/admin/ProfileEditor";
import { ProjectsEditor } from "@/components/admin/ProjectsEditor";
import { CertificationsEditor, SkillsEditor } from "@/components/admin/SkillsCertsEditor";
import { TimelineEditor } from "@/components/admin/TimelineEditor";
import { LanguagesFaqEditor } from "@/components/admin/LanguagesFaqEditor";
import { PasswordCard } from "@/components/admin/PasswordCard";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard — Niyantaben Patoliya" },
      { name: "description", content: "Manage portfolio profile, projects, skills, certifications, experience, and education." },
      { property: "og:title", content: "Admin Dashboard — Niyantaben Patoliya" },
      { property: "og:description", content: "Private portfolio content manager." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminDashboard,
});

function AdminDashboard() {
  const { user } = Route.useRouteContext();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { data: portfolio, dataUpdatedAt } = usePortfolio();

  const { data: isAdmin, isLoading: checkingAdmin } = useQuery({
    queryKey: ["is-admin", user.id],
    queryFn: () => checkIsAdmin(user.id),
  });

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/", replace: true });
  }

  async function handleSave<K extends PortfolioSection>(section: K, value: PortfolioData[K], label: string) {
    try {
      await savePortfolioSection(section, value);
      await queryClient.invalidateQueries({ queryKey: ["portfolio"] });
      toast.success(`${label} saved and live on your portfolio.`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not save changes.";
      toast.error(msg);
    }
  }

  if (checkingAdmin) {
    return <div className="mx-auto max-w-5xl px-5 py-16 text-sm text-muted-foreground">Checking admin access...</div>;
  }

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-md px-5 py-20 text-center">
        <ShieldAlert className="mx-auto h-10 w-10 text-destructive" />
        <h1 className="mt-4 font-display text-2xl font-bold">Access denied</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This account ({user.email}) does not have admin permission to edit this portfolio.
        </p>
        <Button onClick={handleSignOut} variant="outline" className="mt-6">
          <LogOut className="mr-2 h-4 w-4" /> Sign out
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="font-display text-3xl font-bold">Portfolio Admin</h1>
          <p className="mt-1 text-sm text-muted-foreground">Signed in as {user.email}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" size="sm">
            <Link to="/">
              <ExternalLink className="mr-2 h-4 w-4" /> View live site
            </Link>
          </Button>
          <Button type="button" variant="outline" size="sm" onClick={handleSignOut}>
            <LogOut className="mr-2 h-4 w-4" /> Sign out
          </Button>
        </div>
      </div>

      <PasswordCard />

      <Tabs defaultValue="projects" className="mt-8">
        <TabsList className="flex h-auto flex-wrap justify-start gap-1">
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="certifications">Certifications</TabsTrigger>
          <TabsTrigger value="experience">Experience</TabsTrigger>
          <TabsTrigger value="education">Education</TabsTrigger>
          <TabsTrigger value="more">Languages & FAQ</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="mt-6">
          <ProjectsEditor
            key={`projects-${dataUpdatedAt}`}
            initial={portfolio.projects}
            onSave={(d) => handleSave("projects", d, "Projects")}
          />
        </TabsContent>

        <TabsContent value="profile" className="mt-6">
          <ProfileEditor
            key={`profile-${dataUpdatedAt}`}
            initial={portfolio.profile}
            onSave={(d) => handleSave("profile", d, "Profile")}
          />
        </TabsContent>

        <TabsContent value="skills" className="mt-6">
          <SkillsEditor
            key={`skills-${dataUpdatedAt}`}
            initial={portfolio.skills}
            onSave={(d) => handleSave("skills", d, "Skills")}
          />
        </TabsContent>

        <TabsContent value="certifications" className="mt-6">
          <CertificationsEditor
            key={`certs-${dataUpdatedAt}`}
            initial={portfolio.certifications}
            onSave={(d) => handleSave("certifications", d, "Certifications")}
          />
        </TabsContent>

        <TabsContent value="experience" className="mt-6">
          <TimelineEditor
            key={`exp-${dataUpdatedAt}`}
            label="Experience"
            initial={portfolio.experience}
            onSave={(d) => handleSave("experience", d, "Experience")}
          />
        </TabsContent>

        <TabsContent value="education" className="mt-6">
          <TimelineEditor
            key={`edu-${dataUpdatedAt}`}
            label="Education"
            initial={portfolio.education}
            onSave={(d) => handleSave("education", d, "Education")}
          />
        </TabsContent>

        <TabsContent value="more" className="mt-6">
          <LanguagesFaqEditor
            key={`more-${dataUpdatedAt}`}
            initialLanguages={portfolio.languages}
            initialFaq={portfolio.faq}
            onSaveLanguages={(d) => handleSave("languages", d, "Languages")}
            onSaveFaq={(d) => handleSave("faq", d, "FAQ")}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}