"use client";

import { useState, FormEvent } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = new FormData(e.currentTarget);
    const res = await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      redirect: false,
    });

    setLoading(false);

    if (res?.error) {
      setError("Invalid email or password.");
    } else {
      router.push("/projects");
    }
  }

  return (
    <div className="max-w-sm">
      <h1 className="text-xl font-bold mb-1">log in</h1>
      <p className="text-sm text-muted mb-4">
        Don&apos;t have an account? <Link href="/register">Sign up</Link>
      </p>

      <hr />

      {error && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-3 py-2 mb-3">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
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
            className="w-full mt-1"
          />
        </label>

        <button type="submit" disabled={loading} className="btn btn-primary mt-2">
          {loading ? "logging in..." : "log in"}
        </button>
      </form>
    </div>
  );
}
