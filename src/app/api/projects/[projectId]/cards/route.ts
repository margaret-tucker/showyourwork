import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

/**
 * POST /api/projects/[projectId]/cards — add a card to a board
 */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = (session.user as { id: string }).id;
  const { projectId } = await params;
  const body = await req.json();
  const { boardId, title, content, cardType, imageUrl, linkUrl } = body;

  if (!boardId) {
    return NextResponse.json({ error: "boardId is required." }, { status: 400 });
  }

  // Verify ownership
  const project = await prisma.project.findFirst({
    where: { id: projectId, userId },
  });
  if (!project) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }

  // Get next position
  const lastCard = await prisma.card.findFirst({
    where: { boardId },
    orderBy: { position: "desc" },
  });

  const card = await prisma.card.create({
    data: {
      title,
      content,
      cardType: cardType ?? "NOTE",
      imageUrl,
      linkUrl,
      position: (lastCard?.position ?? -1) + 1,
      boardId,
    },
  });

  return NextResponse.json(card, { status: 201 });
}
