import { createFileRoute, redirect } from "@tanstack/react-router";

// The portfolio is one page now; keep the old address working by jumping to its section.
export const Route = createFileRoute("/contact")({
  beforeLoad: ({ location }) => {
    throw redirect({ to: "/", hash: location.hash || "contact", replace: true });
  },
});
