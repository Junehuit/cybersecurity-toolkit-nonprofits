import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const externalId = new URL(req.url).searchParams.get("externalId")?.trim();
  if (!externalId) {
    return NextResponse.json({ error: "externalId_required" }, { status: 400 });
  }

  const org = await prisma.organization.findUnique({ where: { externalId } });
  if (!org) {
    return NextResponse.json({ completedIds: [] as string[] });
  }

  const rows = await prisma.checklistCompletion.findMany({
    where: { organizationId: org.id, completed: true },
    select: { itemId: true },
  });

  return NextResponse.json({ completedIds: rows.map((r) => r.itemId) });
}

export async function POST(req: Request) {
  let body: { externalId?: string; itemId?: string; completed?: boolean };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const externalId = body.externalId?.trim();
  const itemId = body.itemId?.trim();
  if (!externalId || !itemId) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  const completed = body.completed !== false;

  const org = await prisma.organization.upsert({
    where: { externalId },
    create: { externalId },
    update: {},
  });

  if (completed) {
    await prisma.checklistCompletion.upsert({
      where: {
        organizationId_itemId: {
          organizationId: org.id,
          itemId,
        },
      },
      create: {
        organizationId: org.id,
        itemId,
        completed: true,
      },
      update: { completed: true },
    });
  } else {
    await prisma.checklistCompletion.deleteMany({
      where: { organizationId: org.id, itemId },
    });
  }

  return NextResponse.json({ ok: true });
}
