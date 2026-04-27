import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

/**
 * POST /api/posts — create a new post (optionally linked to a project)
 */
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = (session.user as { id: string }).id;
  const body = await req.json();
  const { content, projectId, imageUrl, tags } = body;

  if (!content || content.trim().length === 0) {
    return NextResponse.json({ error: "Content is required." }, { status: 400 });
  }

  if (content.length > 5000) {
    return NextResponse.json(
      { error: "Content must be under 5000 characters." },
      { status: 400 }
    );
  }

  const post = await prisma.post.create({
    data: {
      content: content.trim(),
      imageUrl,
      userId,
      projectId: projectId ?? null,
      ...(tags?.length
        ? {
            tags: {
              create: tags.map((tagName: string) => ({
                tag: {
                  connectOrCreate: {
                    where: { name: tagName.toLowerCase() },
                    create: { name: tagName.toLowerCase() },
                  },
                },
              })),
            },
          }
        : {}),
    },
    include: {
      user: { select: { id: true, username: true, displayName: true } },
      project: { select: { id: true, title: true, slug: true } },
      tags: { include: { tag: true } },
    },
  });

  return NextResponse.json(post, { status: 201 });
}
