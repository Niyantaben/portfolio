import { createFileRoute, redirect } from "@tanstack/react-router";

// The portfolio is one page now; keep the old address working by jumping to its section.
export const Route = createFileRoute("/about")({
  beforeLoad: ({ location }) => {
    throw redirect({ to: "/", hash: location.hash || "about", replace: true });
  },
});
