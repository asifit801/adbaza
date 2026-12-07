import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { CATEGORIES } from "@/lib/categories";

const categorySlugs = CATEGORIES.map((c) => c.slug) as [string, ...string[]];

const updateSchema = z.object({
  title: z.string().min(5).max(120).optional(),
  description: z.string().min(20).max(4000).optional(),
  pricePkr: z.number().int().min(0).max(1_000_000_000).optional(),
  category: z.enum(categorySlugs).optional(),
  area: z.string().min(2).max(80).optional(),
  phone: z.string().min(10).max(20).optional(),
  whatsapp: z.string().min(10).max(20).optional().nullable(),
  images: z.array(z.string()).max(6).optional(),
  status: z.enum(["active", "sold", "deleted"]).optional(),
});

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Params) {
  const { id } = await params;
  const listing = await prisma.listing.findUnique({
    where: { id },
    include: { user: { select: { id: true, name: true, createdAt: true } } },
  });
  if (!listing || listing.status === "deleted") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ listing });
}

export async function PATCH(req: Request, { params }: Params) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const { id } = await params;

  const existing = await prisma.listing.findUnique({ where: { id } });
  if (!existing || existing.userId !== user.id) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const body = updateSchema.parse(await req.json());
    const listing = await prisma.listing.update({
      where: { id },
      data: {
        ...body,
        images: body.images ? JSON.stringify(body.images) : undefined,
      },
    });
    return NextResponse.json({ listing });
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: e.issues[0]?.message ?? "Invalid input" }, { status: 400 });
    }
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: Params) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const { id } = await params;

  const existing = await prisma.listing.findUnique({ where: { id } });
  if (!existing || existing.userId !== user.id) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await prisma.listing.update({
    where: { id },
    data: { status: "deleted" },
  });
  return NextResponse.json({ ok: true });
}
