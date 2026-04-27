import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import PostCard from "@/components/PostCard";
import ProjectCard from "@/components/ProjectCard";

interface Props {
  params: Promise<{ username: string }>;
}

export default async function UserProfilePage({ params }: Props) {
  const { username } = await params;

  const user = await prisma.user.findUnique({
    where: { username },
    include: {
      projects: {
        where: { visibility: "PUBLIC" },
        orderBy: { updatedAt: "desc" },
        include: {
          tags: { include: { tag: true } },
          _count: { select: { boards: true, posts: true } },
        },
      },
      posts: {
        orderBy: { createdAt: "desc" },
        take: 20,
        include: {
          user: { select: { id: true, username: true, displayName: true } },
          project: { select: { id: true, title: true, slug: true, craftType: true } },
          tags: { include: { tag: true } },
          _count: { select: { likes: true, comments: true } },
        },
      },
      _count: { select: { followers: true, following: true } },
      tags: { include: { tag: true } },
    },
  });

  if (!user) notFound();

  return (
    <div>
      {/* Profile header */}
      <div className="mb-4">
        <h1 className="text-xl font-bold">
          {user.displayName ?? user.username}
        </h1>
        <p className="text-sm text-muted">@{user.username}</p>
        {user.bio && <p className="text-sm mt-2 leading-relaxed">{user.bio}</p>}

        <div className="flex gap-4 text-xs text-muted mt-2">
          {user.location && <span>📍 {user.location}</span>}
          {user.website && (
            <a href={user.website} target="_blank" rel="noopener noreferrer">
              {user.website}
            </a>
          )}
          <span>{user._count.followers} followers</span>
          <span>{user._count.following} following</span>
        </div>

        {user.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {user.tags.map(({ tag }) => (
              <span key={tag.name} className="tag">
                {tag.name}
              </span>
            ))}
          </div>
        )}
      </div>

      <hr />

      {/* Projects */}
      <h2 className="text-lg font-bold mb-2">projects</h2>
      {user.projects.length === 0 ? (
        <p className="text-sm text-muted mb-4">No public projects yet.</p>
      ) : (
        user.projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={{
              ...project,
              updatedAt: project.updatedAt.toISOString(),
              user: { username: user.username },
            }}
          />
        ))
      )}

      <hr />

      {/* Recent posts */}
      <h2 className="text-lg font-bold mb-2">recent posts</h2>
      {user.posts.length === 0 ? (
        <p className="text-sm text-muted">No posts yet.</p>
      ) : (
        user.posts.map((post) => (
          <PostCard
            key={post.id}
            post={{ ...post, createdAt: post.createdAt.toISOString() }}
          />
        ))
      )}

      <hr />

      <p className="text-xs text-muted">
        <Link href={`/feed`}>← back to feed</Link>
      </p>
    </div>
  );
}
