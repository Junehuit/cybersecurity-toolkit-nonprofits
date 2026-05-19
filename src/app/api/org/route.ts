import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  let body: { externalId?: string; name?: string | null };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const externalId = body.externalId?.trim();
  if (!externalId) {
    return NextResponse.json({ error: "externalId_required" }, { status: 400 });
  }

  await prisma.organization.upsert({
    where: { externalId },
    create: { externalId, name: body.name ?? null },
    update: { name: body.name === undefined ? undefined : body.name },
  });

  return NextResponse.json({ ok: true });
}
