import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { generateCopy } from "@/lib/ai";
import { prisma } from "@/lib/db";

const VALID_TYPES = ["landing-page", "cold-email", "social-post", "ad-copy", "product-desc"];

export async function POST(req: NextRequest) {
  const user = await getSession();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Check credits
  if (user.plan === "free" && user.credits <= 0) {
    return NextResponse.json(
      { error: "No credits left. Upgrade to Pro for unlimited generations.", upgradeRequired: true },
      { status: 402 }
    );
  }

  const { type, input } = await req.json();

  if (!VALID_TYPES.includes(type)) {
    return NextResponse.json({ error: "Invalid generation type" }, { status: 400 });
  }

  if (!input || input.trim().length < 10) {
    return NextResponse.json({ error: "Please provide more detail (at least 10 characters)" }, { status: 400 });
  }

  try {
    const output = await generateCopy(type, input.trim());

    // Save generation & deduct credit in transaction
    await prisma.$transaction([
      prisma.generation.create({ data: { userId: user.id, type, prompt: input.trim(), output } }),
      ...(user.plan === "free"
        ? [prisma.user.update({ where: { id: user.id }, data: { credits: { decrement: 1 } } })]
        : []),
    ]);

    const updatedUser = await prisma.user.findUnique({ where: { id: user.id }, select: { credits: true, plan: true } });

    return NextResponse.json({ output, credits: updatedUser?.credits, plan: updatedUser?.plan });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Generation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
