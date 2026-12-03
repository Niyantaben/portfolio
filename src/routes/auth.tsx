import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { KeyRound, Lock, Mail, ShieldCheck } from "lucide-react";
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
  const [otp, setOtp] = useState("");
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
    return () => {
      active = false;
    };
  }, [navigate]);

  async function handleSendCode(e: FormEvent) {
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
      options: { emailRedirectTo: `${window.location.origin}/admin` },
    });
    setBusy(false);
    if (authError) {
      setError(authError.message);
      return;
    }
    setSent(true);
    toast.success("Confirmation link & code sent to your email.");
  }

  async function handleVerifyOtp(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const code = otp.trim();
    if (!code) {
      setError("Please enter the code from your email.");
      return;
    }
    setBusy(true);
    const { error: verifyError } = await supabase.auth.verifyOtp({
      email: email.trim().toLowerCase(),
      token: code,
      type: "email",
    });
    setBusy(false);
    if (verifyError) {
      setError(verifyError.message);
      return;
    }
    toast.success("Signed in as admin.");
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
          <form onSubmit={handleSendCode} className="mt-6 space-y-4">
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
                />
              </div>
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" disabled={busy} className="w-full">
              {busy ? "Sending..." : "Send login link / code"}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="mt-6 space-y-4">
            <div className="rounded-lg border border-primary/30 bg-primary/5 p-3 text-sm text-muted-foreground">
              <p className="flex items-center gap-2 font-medium text-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" /> Check your inbox
              </p>
              <p className="mt-1 text-xs">
                Click the confirmation link sent to <span className="font-mono text-foreground">{email}</span>, or enter the code below.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-otp">One-time code (optional)</Label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="admin-otp"
                  type="text"
                  inputMode="numeric"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                  className="pl-9 font-mono tracking-widest"
                />
              </div>
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" disabled={busy} className="w-full">
              {busy ? "Verifying..." : "Verify code"}
            </Button>
            <Button type="button" variant="ghost" className="w-full" onClick={() => setSent(false)}>
              Use a different email
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}