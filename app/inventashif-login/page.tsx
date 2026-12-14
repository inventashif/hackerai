"use client";

import { AccessLayout } from "../components/AccessLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, AlertCircle, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export const runtime = "nodejs";

function RealLoginForm() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setVisible(false);
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          // Reinitialize the session providers from the new cookie.
          window.location.replace("/");
          return;
        }
      }

      setPassword("");
      setError(
        response.status === 429
          ? "Too many login attempts. Try again later."
          : "Invalid email or password, or login is temporarily unavailable.",
      );
    } catch {
      setError(
        "Couldn’t reach Inventashif. Check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            id="email"
            name="email"
            spellCheck={false}
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            className="h-12 rounded-2xl bg-background/50 pl-10 pr-11"
            required
            autoComplete="email"
            maxLength={254}
          />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="password">Password</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            id="password"
            name="password"
            type={visible ? "text" : "password"}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            className="h-12 rounded-2xl bg-background/50 pl-10 pr-11"
            required
            autoComplete="current-password"
            maxLength={1024}
          />
          <button
            type="button"
            disabled={loading}
            className="absolute right-1 top-1 flex size-10 items-center justify-center rounded-xl text-muted-foreground hover:bg-accent hover:text-foreground"
            aria-label={visible ? "Hide password" : "Show password"}
            onClick={() => setVisible(!visible)}
          >
            {visible ? (
              <EyeOff className="size-4" aria-hidden />
            ) : (
              <Eye className="size-4" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl bg-destructive/10 p-3 text-sm text-destructive"
        >
          <AlertCircle className="size-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <Button
        type="submit"
        className="mt-3 h-12 w-full rounded-full bg-action text-on-action"
        disabled={loading}
        size="lg"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 size-4 animate-spin" />
            Signing in…
          </>
        ) : (
          "Sign in"
        )}
      </Button>
    </form>
  );
}

export default function RealLoginPage() {
  return (
    <AccessLayout>
      <section className="glass-panel mx-auto w-full max-w-[430px] rounded-[2rem] border p-6 sm:p-9">
        <h1 className="mb-2 text-3xl font-[530] tracking-[-0.04em]">
          Welcome back
        </h1>
        <p className="mb-7 text-sm text-muted-foreground">
          Sign in to your Inventashif workspace.
        </p>
        <RealLoginForm />
      </section>
    </AccessLayout>
  );
}
