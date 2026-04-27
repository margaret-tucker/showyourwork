"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Header() {
  const { data: session } = useSession();

  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto max-w-4xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-lg font-bold no-underline text-foreground">
            show your work
          </Link>
          <nav className="hidden sm:flex gap-4 text-sm">
            <Link href="/feed">feed</Link>
            <Link href="/explore">explore</Link>
            {session && <Link href="/projects">my projects</Link>}
          </nav>
        </div>

        <div className="flex items-center gap-4 text-sm">
          {session ? (
            <>
              <Link href={`/u/${session.user?.name}`}>
                {session.user?.name}
              </Link>
              <button onClick={() => signOut()} className="btn text-xs">
                log out
              </button>
            </>
          ) : (
            <>
              <Link href="/login">log in</Link>
              <Link href="/register" className="btn btn-primary text-xs no-underline">
                sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
