import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/projects — list current user's projects
 * POST /api/projects — create a new project
 */
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = (session.user as { id: string }).id;

  const projects = await prisma.project.findMany({
    where: { userId },
    orderBy: { updatedAt: "desc" },
    include: {
      tags: { include: { tag: true } },
      _count: { select: { boards: true, posts: true } },
    },
  });

  return NextResponse.json(projects);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = (session.user as { id: string }).id;
  const body = await req.json();
  const { title, description, craftType, medium, visibility, tags } = body;

  if (!title) {
    return NextResponse.json({ error: "Title is required." }, { status: 400 });
  }

  // Generate URL-safe slug from title
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const existing = await prisma.project.findUnique({
    where: { userId_slug: { userId, slug } },
  });

  if (existing) {
    return NextResponse.json(
      { error: "You already have a project with a similar name." },
      { status: 409 }
    );
  }

  const project = await prisma.project.create({
    data: {
      title,
      slug,
      description,
      craftType,
      medium,
      visibility: visibility ?? "PUBLIC",
      userId,
      // Create default boards for the project
      boards: {
        create: [
          { title: "Inspiration", position: 0 },
          { title: "In Progress", position: 1 },
          { title: "Completed", position: 2 },
        ],
      },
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
      boards: true,
      tags: { include: { tag: true } },
    },
  });

  return NextResponse.json(project, { status: 201 });
}
