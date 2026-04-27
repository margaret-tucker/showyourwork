"use client";

import { useState, FormEvent } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = new FormData(e.currentTarget);
    const username = form.get("username") as string;
    const email = form.get("email") as string;
    const password = form.get("password") as string;

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Registration failed.");
      setLoading(false);
      return;
    }

    // Auto sign in after registration
    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    router.push("/projects");
    setLoading(false);
  }

  return (
    <div className="max-w-sm">
      <h1 className="text-xl font-bold mb-1">create an account</h1>
      <p className="text-sm text-muted mb-4">
        Already have an account? <Link href="/login">Log in</Link>
      </p>

      <hr />

      {error && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-3 py-2 mb-3">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <label className="text-sm">
          Username
          <input
            type="text"
            name="username"
            required
            pattern="[a-zA-Z0-9\-]+"
            title="Letters, numbers, and hyphens only"
            className="w-full mt-1"
          />
          <span className="text-xs text-muted">
            letters, numbers, hyphens — this is your public handle
          </span>
        </label>

        <label className="text-sm">
          Email
          <input
            type="email"
            name="email"
            required
            className="w-full mt-1"
          />
        </label>

        <label className="text-sm">
          Password
          <input
            type="password"
            name="password"
            required
            minLength={8}
            className="w-full mt-1"
          />
          <span className="text-xs text-muted">minimum 8 characters</span>
        </label>

        <button type="submit" disabled={loading} className="btn btn-primary mt-2">
          {loading ? "creating account..." : "sign up"}
        </button>
      </form>
    </div>
  );
}
