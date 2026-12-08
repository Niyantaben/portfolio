import { queryOptions, useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  FAQ,
  LANGUAGES,
  PILLARS,
  PROFILE,
  PROJECTS,
  SKILLS,
  type L,
  type TimelineItem,
} from "@/data/profile";

export interface ProfileData {
  name: string;
  email: string;
  location: string;
  github: string;
  linkedin: string;
  role: L;
  stack: string[];
  intro: L;
  about: L;
}

export interface SkillGroup {
  group: L;
  items: string[];
}

export interface CertificationItem {
  name: L;
  issuer: string;
  done: boolean;
}

export interface ProjectItem {
  title: string;
  kind: L;
  text: L;
  tags: string[];
  inProgress?: boolean;
  link?: string;
}

export interface LanguageItem {
  name: L;
  level: L;
}

export interface FaqItem {
  q: L;
  a: L;
}

export interface PortfolioData {
  profile: ProfileData;
  pillars: { title: L; text: L }[];
  experience: TimelineItem[];
  education: TimelineItem[];
  skills: SkillGroup[];
  certifications: CertificationItem[];
  projects: ProjectItem[];
  languages: LanguageItem[];
  faq: FaqItem[];
}

export type PortfolioSection = keyof PortfolioData;

export const OWNER_EMAIL = "niyanta.patoliya95@gmail.com";

export const DEFAULT_PORTFOLIO: PortfolioData = {
  profile: PROFILE,
  pillars: PILLARS,
  experience: EXPERIENCE,
  education: EDUCATION,
  skills: SKILLS,
  certifications: CERTIFICATIONS,
  projects: PROJECTS,
  languages: LANGUAGES,
  faq: FAQ,
};

export async function fetchPortfolioData(): Promise<PortfolioData> {
  const { data, error } = await supabase.from("portfolio_content").select("section, data");
  if (error || !data) return DEFAULT_PORTFOLIO;

  const merged: PortfolioData = { ...DEFAULT_PORTFOLIO };
  for (const row of data) {
    const key = row.section as PortfolioSection;
    if (key in DEFAULT_PORTFOLIO && row.data !== null) {
      (merged as unknown as Record<string, unknown>)[key] = row.data;
    }
  }
  return merged;
}

export const portfolioQueryOptions = queryOptions({
  queryKey: ["portfolio"],
  queryFn: fetchPortfolioData,
  staleTime: 30_000,
});

export function usePortfolio() {
  return useQuery({
    ...portfolioQueryOptions,
    initialData: DEFAULT_PORTFOLIO,
    // The bundled content is only a placeholder while the latest saved content loads.
    // Marking it stale makes public pages refresh immediately after admin logout.
    initialDataUpdatedAt: 0,
  });
}

export async function savePortfolioSection<K extends PortfolioSection>(
  section: K,
  value: PortfolioData[K],
) {
  const { error } = await supabase.from("portfolio_content").upsert(
    {
      section,
      data: value as unknown as NonNullable<Json>,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "section" },
  );
  if (error) throw error;
}

export async function checkIsAdmin(userId: string): Promise<boolean> {
  const { data, error } = await supabase.rpc("has_role", {
    _user_id: userId,
    _role: "admin",
  });
  if (error) return false;
  return Boolean(data);
}