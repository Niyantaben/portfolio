import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, KeyRound, Lock, Mail, ShieldCheck } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { OWNER_EMAIL } from "@/lib/portfolio";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Admin Login — Niyantaben Patoliya" },
      { name: "description", content: "Private admin login for managing portfolio content." },
      { property: "og:title", content: "Admin Login — Niyantaben Patoliya" },
      { property: "og:description", content: "Private admin login for managing portfolio content." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);

  useEffect(() => {
    let active = true;
    supabase.auth.getUser().then(({ data }) => {
      if (active && data.user) navigate({ to: "/admin", replace: true });
    });
    return () => {
      active = false;
    };
  }, [navigate]);

  function checkEmail(): string | null {
    const cleaned = email.trim().toLowerCase();
    if (!cleaned) {
      setError("Please enter your email address.");
      return null;
    }
    if (cleaned !== OWNER_EMAIL) {
      setError("Access is restricted to the portfolio owner email.");
      return null;
    }
    return cleaned;
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const cleaned = checkEmail();
    if (!cleaned) return;
    if (!password) {
      setError("Please enter your password.");
      return;
    }
    setBusy(true);
    const { error: authError } = await supabase.auth.signInWithPassword({ email: cleaned, password });
    setBusy(false);
    if (authError) {
      setError("Wrong email or password. If you have not set a password yet, click \"Set or reset password\".");
      return;
    }
    toast.success("Welcome back!");
    navigate({ to: "/admin", replace: true });
  }

  async function handleReset() {
    setError(null);
    const cleaned = checkEmail();
    if (!cleaned) return;
    setBusy(true);
    const { error: authError } = await supabase.auth.resetPasswordForEmail(cleaned, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setBusy(false);
    if (authError) {
      setError(authError.message);
      return;
    }
    setResetSent(true);
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-5 py-16">
      <div className="w-full rounded-2xl border border-border bg-card p-7">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold">Admin Login</h1>
            <p className="text-xs text-muted-foreground">Owner-only access</p>
          </div>
        </div>

        <form onSubmit={handleLogin} autoComplete="off" className="mt-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="admin-email">Email address</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter owner email"
                className="pl-9"
                autoComplete="new-password"
                aria-autocomplete="none"
                spellCheck={false}
                autoFocus
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="admin-password">Password</Label>
            <div className="relative">
              <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="pl-9"
                autoComplete="new-password"
                aria-autocomplete="none"
              />
            </div>
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          {resetSent && (
            <p className="flex items-start gap-2 rounded-lg border border-primary/30 bg-primary/5 p-3 text-xs text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              We emailed you a link to set your password. Open it, choose a password, then log in here.
            </p>
          )}
          <Button type="submit" disabled={busy} className="w-full">
            {busy ? "Please wait..." : "Log in"}
            {!busy && <ArrowRight className="ml-2 h-4 w-4" />}
          </Button>
          <Button type="button" variant="ghost" className="w-full" disabled={busy} onClick={handleReset}>
            Set or reset password
          </Button>
        </form>
      </div>
    </div>
  );
}
