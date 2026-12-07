import { beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_PORTFOLIO, fetchPortfolioData } from "@/lib/portfolio";

const { fromMock, selectMock } = vi.hoisted(() => ({
  fromMock: vi.fn(),
  selectMock: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: fromMock },
}));

describe("Live portfolio content", () => {
  beforeEach(() => {
    fromMock.mockReset();
    selectMock.mockReset();
    fromMock.mockReturnValue({ select: selectMock });
  });

  it("uses the project details saved in the admin content store", async () => {
    selectMock.mockResolvedValue({
      data: [
        {
          section: "projects",
          data: [
            {
              title: "Admin Saved Project",
              kind: { en: "Cloud infrastructure", de: "Cloud-Infrastruktur" },
              text: { en: "Saved description", de: "Gespeicherte Beschreibung" },
              tags: ["AWS"],
              inProgress: true,
            },
          ],
        },
      ],
      error: null,
    });

    const result = await fetchPortfolioData();

    expect(result.projects).toHaveLength(1);
    expect(result.projects[0]?.title).toBe("Admin Saved Project");
    expect(result.projects[0]?.inProgress).toBe(true);
  });

  it("uses the saved profile while keeping defaults for sections not saved yet", async () => {
    const savedProfile = { ...DEFAULT_PORTFOLIO.profile, name: "Admin Saved Name" };
    selectMock.mockResolvedValue({
      data: [{ section: "profile", data: savedProfile }],
      error: null,
    });

    const result = await fetchPortfolioData();

    expect(result.profile.name).toBe("Admin Saved Name");
    expect(result.projects).toEqual(DEFAULT_PORTFOLIO.projects);
  });
});
