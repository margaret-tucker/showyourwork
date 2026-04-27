import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { username, email, password } = body;

  if (!username || !email || !password) {
    return NextResponse.json(
      { error: "Username, email, and password are required." },
      { status: 400 }
    );
  }

  if (password.length < 8) {
    return NextResponse.json(
      { error: "Password must be at least 8 characters." },
      { status: 400 }
    );
  }

  // Validate username format (alphanumeric + hyphens)
  if (!/^[a-zA-Z0-9-]+$/.test(username)) {
    return NextResponse.json(
      { error: "Username may only contain letters, numbers, and hyphens." },
      { status: 400 }
    );
  }

  const exists = await prisma.user.findFirst({
    where: { OR: [{ email }, { username }] },
  });

  if (exists) {
    return NextResponse.json(
      { error: "A user with that email or username already exists." },
      { status: 409 }
    );
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await prisma.user.create({
    data: { username, email, passwordHash },
  });

  return NextResponse.json(
    { id: user.id, username: user.username, email: user.email },
    { status: 201 }
  );
}
