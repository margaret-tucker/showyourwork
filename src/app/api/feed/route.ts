import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/feed
 * Public chronological feed of posts, filterable by tag/craft type.
 * Supports cursor-based pagination.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const cursor = searchParams.get("cursor") ?? undefined;
  const tag = searchParams.get("tag") ?? undefined;
  const craft = searchParams.get("craft") ?? undefined;
  const limit = Math.min(Number(searchParams.get("limit") ?? 20), 50);

  const where: Record<string, unknown> = {};

  if (tag) {
    where.tags = { some: { tag: { name: tag } } };
  }
  if (craft) {
    where.project = { craftType: craft };
  }

  const posts = await prisma.post.findMany({
    take: limit + 1,
    ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    where,
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { id: true, username: true, displayName: true, avatarUrl: true } },
      project: { select: { id: true, title: true, slug: true, craftType: true } },
      tags: { include: { tag: true } },
      _count: { select: { likes: true, comments: true } },
    },
  });

  const hasMore = posts.length > limit;
  const results = hasMore ? posts.slice(0, limit) : posts;
  const nextCursor = hasMore ? results[results.length - 1].id : null;

  return NextResponse.json({ posts: results, nextCursor });
}
