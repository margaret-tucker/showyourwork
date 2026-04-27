import Link from "next/link";

interface ProjectCardProps {
  project: {
    id: string;
    title: string;
    slug: string;
    description?: string | null;
    craftType?: string | null;
    visibility: string;
    updatedAt: string;
    user?: { username: string };
    tags?: { tag: { name: string } }[];
    _count?: { boards: number; posts: number };
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const updated = new Date(project.updatedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const username = project.user?.username ?? "";

  return (
    <div className="border border-border bg-surface p-4 mb-3">
      <div className="flex items-baseline gap-2 mb-1">
        <Link
          href={`/u/${username}/${project.slug}`}
          className="text-base font-bold"
        >
          {project.title}
        </Link>
        {project.craftType && (
          <span className="tag">{project.craftType}</span>
        )}
        {project.visibility !== "PUBLIC" && (
          <span className="text-xs text-muted">[{project.visibility.toLowerCase()}]</span>
        )}
      </div>

      {project.description && (
        <p className="text-sm text-muted mb-2 line-clamp-2">
          {project.description}
        </p>
      )}

      {/* Tags */}
      {project.tags && project.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {project.tags.map(({ tag }) => (
            <Link key={tag.name} href={`/explore?tag=${tag.name}`} className="tag no-underline">
              {tag.name}
            </Link>
          ))}
        </div>
      )}

      <div className="text-xs text-muted flex gap-4">
        <span>{project._count?.boards ?? 0} boards</span>
        <span>{project._count?.posts ?? 0} posts</span>
        <span className="ml-auto">updated {updated}</span>
      </div>
    </div>
  );
}
