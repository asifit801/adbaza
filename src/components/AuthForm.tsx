"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const payload =
      mode === "login"
        ? {
            email: String(form.get("email")),
            password: String(form.get("password")),
          }
        : {
            name: String(form.get("name")),
            email: String(form.get("email")),
            password: String(form.get("password")),
            phone: String(form.get("phone") || "") || undefined,
          };

    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      router.push(mode === "register" ? "/post" : "/my-ads");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed");
      setLoading(false);
    }
  }

  return (
    <form className="stack-form auth-form" onSubmit={onSubmit}>
      {mode === "register" && (
        <label>
          Name
          <input name="name" required minLength={2} autoComplete="name" />
        </label>
      )}
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      {mode === "register" && (
        <label>
          Phone (optional)
          <input name="phone" autoComplete="tel" placeholder="03xxxxxxxxx" />
        </label>
      )}
      <label>
        Password
        <input name="password" type="password" required minLength={6} autoComplete={mode === "login" ? "current-password" : "new-password"} />
      </label>
      {error && <p className="form-error">{error}</p>}
      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}
      </button>
      <p className="muted">
        {mode === "login" ? (
          <>
            New here? <Link href="/register">Create a free account</Link>
          </>
        ) : (
          <>
            Already posting? <Link href="/login">Log in</Link>
          </>
        )}
      </p>
      {mode === "login" && (
        <p className="hint">
          Demo: <code>ali@adbaza.demo</code> / <code>password123</code>
        </p>
      )}
    </form>
  );
}
