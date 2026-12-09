import { createFileRoute, redirect } from "@tanstack/react-router";

// The portfolio is one page now; keep the old address working by jumping to its section.
export const Route = createFileRoute("/skills")({
  beforeLoad: ({ location }) => {
    throw redirect({ to: "/", hash: location.hash || "skills", replace: true });
  },
});
