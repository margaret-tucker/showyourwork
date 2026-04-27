import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { buildWebFinger } from "@/lib/activitypub";

/**
 * WebFinger endpoint for ActivityPub discovery.
 * GET /.well-known/webfinger?resource=acct:username@domain
 */
export async function GET(req: NextRequest) {
  const resource = new URL(req.url).searchParams.get("resource");

  if (!resource || !resource.startsWith("acct:")) {
    return NextResponse.json(
      { error: "Invalid resource parameter." },
      { status: 400 }
    );
  }

  const username = resource.replace("acct:", "").split("@")[0];

  const user = await prisma.user.findUnique({
    where: { username },
  });

  if (!user) {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }

  return NextResponse.json(buildWebFinger(user.username), {
    headers: { "Content-Type": "application/jrd+json" },
  });
}
