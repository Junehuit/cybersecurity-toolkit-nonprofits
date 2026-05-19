import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  let body: { externalId?: string; totalScore?: number; maxScore?: number; band?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const externalId = body.externalId?.trim();
  if (!externalId) {
    return NextResponse.json({ error: "externalId_required" }, { status: 400 });
  }

  const totalScore = Number(body.totalScore);
  const maxScore = Number(body.maxScore);
  const band = body.band?.trim();

  if (!Number.isFinite(totalScore) || !Number.isFinite(maxScore) || !band) {
    return NextResponse.json({ error: "invalid_scores" }, { status: 400 });
  }

  const org = await prisma.organization.upsert({
    where: { externalId },
    create: { externalId },
    update: {},
  });

  await prisma.assessmentResult.create({
    data: {
      organizationId: org.id,
      totalScore,
      maxScore,
      band,
    },
  });

  return NextResponse.json({ ok: true });
}
