"use client";

import { Suspense, useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import PostCard from "@/components/PostCard";
import Link from "next/link";

interface FeedPost {
  id: string;
  content: string;
  createdAt: string;
  imageUrl?: string | null;
  user: { username: string; displayName?: string | null };
  project?: { title: string; slug: string; craftType?: string | null } | null;
  tags?: { tag: { name: string } }[];
  _count?: { likes: number; comments: number };
}

function FeedContent() {
  const searchParams = useSearchParams();
  const tag = searchParams.get("tag");
  const craft = searchParams.get("craft");

  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const loadPosts = useCallback(
    async (nextCursor?: string) => {
      setLoading(true);
      const params = new URLSearchParams();
      if (tag) params.set("tag", tag);
      if (craft) params.set("craft", craft);
      if (nextCursor) params.set("cursor", nextCursor);

      const res = await fetch(`/api/feed?${params}`);
      const data = await res.json();

      if (nextCursor) {
        setPosts((prev) => [...prev, ...data.posts]);
      } else {
        setPosts(data.posts);
      }
      setCursor(data.nextCursor);
      setLoading(false);
    },
    [tag, craft]
  );

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  return (
    <div>
      <div className="flex items-baseline gap-4 mb-2">
        <h1 className="text-xl font-bold">feed</h1>
        {tag && <span className="tag">{tag}</span>}
        {craft && <span className="tag">{craft}</span>}
        {(tag || craft) && (
          <Link href="/feed" className="text-xs">
            clear filters
          </Link>
        )}
      </div>

      <hr />

      {posts.length === 0 && !loading && (
        <p className="text-sm text-muted">
          No posts yet.{" "}
          <Link href="/explore">Explore by craft</Link> or be the first to{" "}
          <Link href="/projects">start a project</Link>.
        </p>
      )}

      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      {cursor && (
        <button
          onClick={() => loadPosts(cursor)}
          disabled={loading}
          className="btn text-sm"
        >
          {loading ? "loading..." : "load more →"}
        </button>
      )}

      {loading && posts.length === 0 && (
        <p className="text-sm text-muted">loading...</p>
      )}
    </div>
  );
}

export default function FeedPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">loading...</p>}>
      <FeedContent />
    </Suspense>
  );
}
