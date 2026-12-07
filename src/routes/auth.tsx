import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Lock, Mail, ShieldCheck } from "lucide-react";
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
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    supabase.auth.getUser().then(({ data }) => {
      if (active && data.user) {
        navigate({ to: "/admin", replace: true });
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (active && event === "SIGNED_IN") {
        navigate({ to: "/admin", replace: true });
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [navigate]);

  async function handleSendLink(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const cleaned = email.trim().toLowerCase();
    if (!cleaned) {
      setError("Please enter your email address.");
      return;
    }
    if (cleaned !== OWNER_EMAIL) {
      setError("Access is restricted to the portfolio owner email.");
      return;
    }
    setBusy(true);
    const { error: authError } = await supabase.auth.signInWithOtp({
      email: cleaned,
      options: {
        emailRedirectTo: `${window.location.origin}/admin`,
        shouldCreateUser: false,
      },
    });
    setBusy(false);
    if (authError) {
      setError(authError.message);
      return;
    }
    setSent(true);
    toast.success("Confirmation email sent. Please check your inbox.");
  }

  async function handleOpenAdmin() {
    setBusy(true);
    setError(null);
    const { data, error: authError } = await supabase.auth.getUser();
    setBusy(false);
    if (authError || !data.user) {
      setError("Your email is not confirmed yet. Click the link in your email first, then try again.");
      return;
    }
    navigate({ to: "/admin", replace: true });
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

        {!sent ? (
          <form onSubmit={handleSendLink} className="mt-6 space-y-4">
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
                  autoComplete="email"
                  autoFocus
                />
              </div>
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" disabled={busy} className="w-full">
              {busy ? "Sending..." : "Send confirmation email"}
            </Button>
          </form>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm text-muted-foreground">
              <p className="flex items-center gap-2 font-medium text-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" /> Check your inbox
              </p>
              <p className="mt-1.5 text-xs leading-relaxed">
                We sent a confirmation link to <span className="font-mono text-foreground">{email}</span>. After you click it, this page will open your admin dashboard automatically.
              </p>
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="button" className="w-full" disabled={busy} onClick={handleOpenAdmin}>
              {busy ? "Checking confirmation..." : "I've confirmed my email — Open Admin"}
              {!busy && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={() => {
                setSent(false);
                setError(null);
              }}
            >
              Use a different email or resend
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
