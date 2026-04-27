import Link from "next/link";

interface PostCardProps {
  post: {
    id: string;
    content: string;
    createdAt: string;
    imageUrl?: string | null;
    user: {
      username: string;
      displayName?: string | null;
    };
    project?: {
      title: string;
      slug: string;
      craftType?: string | null;
    } | null;
    tags?: { tag: { name: string } }[];
    _count?: {
      likes: number;
      comments: number;
    };
  };
}

export default function PostCard({ post }: PostCardProps) {
  const date = new Date(post.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <article className="border border-border bg-surface p-4 mb-3">
      {/* Author + date line */}
      <div className="flex items-baseline gap-2 text-sm mb-2">
        <Link href={`/u/${post.user.username}`} className="font-bold">
          {post.user.displayName ?? post.user.username}
        </Link>
        {post.project && (
          <>
            <span className="text-muted">in</span>
            <Link href={`/u/${post.user.username}/${post.project.slug}`}>
              {post.project.title}
            </Link>
          </>
        )}
        <span className="text-muted ml-auto">{date}</span>
      </div>

      {/* Content */}
      <div className="text-sm leading-relaxed whitespace-pre-wrap mb-2">
        {post.content}
      </div>

      {post.imageUrl && (
        <div className="border border-border p-1 mb-2 inline-block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.imageUrl} alt="" className="max-w-full max-h-64" />
        </div>
      )}

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {post.tags.map(({ tag }) => (
            <Link key={tag.name} href={`/feed?tag=${tag.name}`} className="tag no-underline">
              {tag.name}
            </Link>
          ))}
        </div>
      )}

      {/* Interaction counts */}
      <div className="flex gap-4 text-xs text-muted">
        <span>&#9829; {post._count?.likes ?? 0}</span>
        <span>&#9998; {post._count?.comments ?? 0} comments</span>
      </div>
    </article>
  );
}
