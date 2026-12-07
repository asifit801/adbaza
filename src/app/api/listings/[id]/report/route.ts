import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const schema = z.object({
  reason: z.string().min(3).max(120),
  details: z.string().max(1000).optional(),
});

type Params = { params: Promise<{ id: string }> };

export async function POST(req: Request, { params }: Params) {
  const { id } = await params;
  const listing = await prisma.listing.findUnique({ where: { id } });
  if (!listing || listing.status === "deleted") {
    return NextResponse.json({ error: "Listing not found" }, { status: 404 });
  }

  try {
    const body = schema.parse(await req.json());
    const session = await getSession();
    const report = await prisma.report.create({
      data: {
        reason: body.reason.trim(),
        details: body.details?.trim() || null,
        listingId: id,
        userId: session?.id ?? null,
      },
    });
    return NextResponse.json({ report }, { status: 201 });
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: e.issues[0]?.message ?? "Invalid input" }, { status: 400 });
    }
    return NextResponse.json({ error: "Could not submit report" }, { status: 500 });
  }
}
