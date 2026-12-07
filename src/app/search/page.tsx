import { prisma } from "@/lib/prisma";
import { CATEGORIES, CITY, categoryLabel } from "@/lib/categories";
import { SearchForm } from "@/components/SearchForm";
import { ListingCard } from "@/components/ListingCard";
import type { Prisma } from "@prisma/client";

export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{ q?: string; category?: string; area?: string; city?: string }>;
};

export default async function SearchPage({ searchParams }: Props) {
  const params = await searchParams;
  const q = params.q?.trim() || "";
  const category = params.category || "";
  const area = params.area || "";

  const where: Prisma.ListingWhereInput = {
    status: "active",
    city: CITY,
  };
  if (category) where.category = category;
  if (area) where.area = area;
  if (q) {
    where.OR = [
      { title: { contains: q } },
      { description: { contains: q } },
      { area: { contains: q } },
    ];
  }

  const listings = await prisma.listing.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 60,
  });

  const titleBits = [
    q ? `"${q}"` : null,
    category ? categoryLabel(category) : null,
    CITY,
  ].filter(Boolean);

  return (
    <div className="shell">
      <h1 className="page-title">Results</h1>
      <p className="page-lead">
        Showing {listings.length} listing{listings.length === 1 ? "" : "s"} for {titleBits.join(" · ")}
      </p>
      <SearchForm initialQ={q} initialCategory={category} compact />
      <div className="category-grid" style={{ marginBottom: "1.25rem" }}>
        {CATEGORIES.map((c) => (
          <a
            key={c.slug}
            href={`/search?category=${c.slug}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
            className="category-link"
            style={category === c.slug ? { borderColor: "rgba(31,107,74,0.5)" } : undefined}
          >
            <strong>{c.label}</strong>
            <span>{c.blurb}</span>
          </a>
        ))}
      </div>
      {listings.length === 0 ? (
        <div className="empty-state">No matches. Try another keyword or category.</div>
      ) : (
        <div className="listing-grid">
          {listings.map((listing) => (
            <ListingCard key={listing.id} {...listing} />
          ))}
        </div>
      )}
    </div>
  );
}
