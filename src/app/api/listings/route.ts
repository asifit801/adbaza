import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { CATEGORIES, CITY } from "@/lib/categories";

const categorySlugs = CATEGORIES.map((c) => c.slug) as [string, ...string[]];

const createSchema = z.object({
  title: z.string().min(5).max(120),
  description: z.string().min(20).max(4000),
  pricePkr: z.number().int().min(0).max(1_000_000_000),
  category: z.enum(categorySlugs),
  area: z.string().min(2).max(80),
  phone: z.string().min(10).max(20),
  whatsapp: z.string().min(10).max(20).optional().nullable(),
  images: z.array(z.string()).max(6).default([]),
  city: z.string().default(CITY),
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim() || "";
  const category = searchParams.get("category") || "";
  const area = searchParams.get("area") || "";
  const status = searchParams.get("status") || "active";
  const mine = searchParams.get("mine") === "1";

  const where: Record<string, unknown> = {};

  if (mine) {
    const user = await requireUser();
    if (!user) return NextResponse.json({ error: "Login required" }, { status: 401 });
    where.userId = user.id;
    where.status = { in: ["active", "sold"] };
  } else {
    where.status = status;
    where.city = CITY;
    if (category) where.category = category;
    if (area) where.area = area;
    if (q) {
      where.OR = [
        { title: { contains: q } },
        { description: { contains: q } },
        { area: { contains: q } },
      ];
    }
  }

  const listings = await prisma.listing.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 60,
    include: { user: { select: { id: true, name: true } } },
  });

  return NextResponse.json({ listings });
}

export async function POST(req: Request) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Login required" }, { status: 401 });

  try {
    const body = createSchema.parse(await req.json());
    const listing = await prisma.listing.create({
      data: {
        title: body.title.trim(),
        description: body.description.trim(),
        pricePkr: body.pricePkr,
        category: body.category,
        city: body.city || CITY,
        area: body.area.trim(),
        phone: body.phone.trim(),
        whatsapp: body.whatsapp?.trim() || null,
        images: JSON.stringify(body.images),
        userId: user.id,
      },
    });
    return NextResponse.json({ listing }, { status: 201 });
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: e.issues[0]?.message ?? "Invalid input" }, { status: 400 });
    }
    return NextResponse.json({ error: "Could not create listing" }, { status: 500 });
  }
}
