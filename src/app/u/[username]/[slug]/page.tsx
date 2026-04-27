import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import BoardView from "@/components/BoardView";

interface Props {
  params: Promise<{ username: string; slug: string }>;
}

export default async function ProjectPage({ params }: Props) {
  const { username, slug } = await params;

  const user = await prisma.user.findUnique({ where: { username } });
  if (!user) notFound();

  const project = await prisma.project.findUnique({
    where: { userId_slug: { userId: user.id, slug } },
    include: {
      boards: {
        orderBy: { position: "asc" },
        include: {
          cards: { orderBy: { position: "asc" } },
        },
      },
      tags: { include: { tag: true } },
      posts: {
        orderBy: { createdAt: "desc" },
        take: 10,
        include: {
          user: { select: { id: true, username: true, displayName: true } },
          tags: { include: { tag: true } },
          _count: { select: { likes: true, comments: true } },
        },
      },
    },
  });

  if (!project) notFound();

  return (
    <div>
      {/* Project header */}
      <div className="mb-4">
        <div className="text-sm text-muted mb-1">
          <Link href={`/u/${username}`}>@{username}</Link> /
        </div>
        <h1 className="text-xl font-bold">{project.title}</h1>
        {project.description && (
          <p className="text-sm mt-1 leading-relaxed">{project.description}</p>
        )}
        <div className="flex flex-wrap gap-1 mt-2">
          {project.craftType && (
            <span className="tag">{project.craftType}</span>
          )}
          {project.tags.map(({ tag }) => (
            <Link
              key={tag.name}
              href={`/feed?tag=${tag.name}`}
              className="tag no-underline"
            >
              {tag.name}
            </Link>
          ))}
        </div>
      </div>

      <hr />

      {/* Boards */}
      <h2 className="text-lg font-bold mb-2">boards</h2>
      <BoardView
        boards={project.boards}
        projectSlug={slug}
        username={username}
      />

      <hr />

      {/* Project posts */}
      <h2 className="text-lg font-bold mb-2">updates</h2>
      {project.posts.length === 0 ? (
        <p className="text-sm text-muted">No updates posted yet.</p>
      ) : (
        project.posts.map((post) => (
          <article key={post.id} className="border border-border bg-surface p-3 mb-2 text-sm">
            <div className="whitespace-pre-wrap mb-1">{post.content}</div>
            <div className="text-xs text-muted">
              {new Date(post.createdAt).toLocaleDateString()} ·{" "}
              ♥ {post._count.likes} · {post._count.comments} comments
            </div>
          </article>
        ))
      )}

      <hr />

      <p className="text-xs text-muted">
        <Link href={`/u/${username}`}>← back to @{username}</Link>
      </p>
    </div>
  );
}
