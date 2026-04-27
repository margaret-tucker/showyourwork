"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";

interface Project {
  id: string;
  title: string;
  slug: string;
  description?: string | null;
  craftType?: string | null;
  visibility: string;
  updatedAt: string;
  tags?: { tag: { name: string } }[];
  _count?: { boards: number; posts: number };
}

export default function ProjectsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNew, setShowNew] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated") {
      fetch("/api/projects")
        .then((r) => r.json())
        .then((data) => {
          setProjects(data);
          setLoading(false);
        });
    }
  }, [status]);

  async function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: form.get("title"),
        description: form.get("description"),
        craftType: form.get("craftType") || undefined,
        tags: (form.get("tags") as string)
          ?.split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      }),
    });

    if (res.ok) {
      const project = await res.json();
      setProjects((prev) => [project, ...prev]);
      setShowNew(false);
    }
  }

  if (status === "loading" || loading) {
    return <p className="text-sm text-muted">loading...</p>;
  }

  return (
    <div>
      <div className="flex items-baseline gap-4 mb-2">
        <h1 className="text-xl font-bold">my projects</h1>
        <button onClick={() => setShowNew(!showNew)} className="btn text-xs">
          {showNew ? "cancel" : "+ new project"}
        </button>
      </div>

      <hr />

      {showNew && (
        <form
          onSubmit={handleCreate}
          className="border border-border bg-surface p-4 mb-4 flex flex-col gap-3"
        >
          <label className="text-sm">
            Project title *
            <input type="text" name="title" required className="w-full mt-1" />
          </label>
          <label className="text-sm">
            Description
            <textarea name="description" rows={2} className="w-full mt-1" />
          </label>
          <div className="flex gap-4">
            <label className="text-sm flex-1">
              Craft type
              <input
                type="text"
                name="craftType"
                placeholder="e.g. ceramics"
                className="w-full mt-1"
              />
            </label>
            <label className="text-sm flex-1">
              Tags (comma-separated)
              <input
                type="text"
                name="tags"
                placeholder="e.g. pottery, raku"
                className="w-full mt-1"
              />
            </label>
          </div>
          <button type="submit" className="btn btn-primary self-start">
            create project
          </button>
        </form>
      )}

      {projects.length === 0 && (
        <p className="text-sm text-muted">
          No projects yet. Create one to start tracking your creative work.
        </p>
      )}

      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={{ ...project, user: { username: session?.user?.name ?? "" } }}
        />
      ))}

      <hr />

      <p className="text-xs text-muted">
        Projects are your creative workspaces. Each one comes with boards
        (Inspiration, In Progress, Completed) where you can pin notes, images,
        references, and milestones.{" "}
        <Link href="/explore">See what others are making →</Link>
      </p>
    </div>
  );
}
