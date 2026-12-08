import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_PORTFOLIO, usePortfolio } from "@/lib/portfolio";

const { fromMock, selectMock } = vi.hoisted(() => ({
  fromMock: vi.fn(),
  selectMock: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: fromMock },
}));

describe("Portfolio refresh after admin logout", () => {
  beforeEach(() => {
    fromMock.mockReset();
    selectMock.mockReset();
    fromMock.mockReturnValue({ select: selectMock });
  });

  it("loads saved public content immediately instead of keeping fresh starter content", async () => {
    selectMock.mockResolvedValue({
      data: [
        {
          section: "profile",
          data: { ...DEFAULT_PORTFOLIO.profile, name: "Saved Admin Name" },
        },
      ],
      error: null,
    });

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );

    const { result, unmount } = renderHook(() => usePortfolio(), { wrapper });

    expect(result.current.data.profile.name).toBe(DEFAULT_PORTFOLIO.profile.name);
    await waitFor(() => expect(result.current.data.profile.name).toBe("Saved Admin Name"));
    expect(selectMock).toHaveBeenCalledTimes(1);

    unmount();
    queryClient.clear();
  });
});
