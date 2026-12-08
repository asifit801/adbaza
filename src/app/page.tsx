import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { CATEGORIES, CITY } from "@/lib/categories";
import { SearchForm } from "@/components/SearchForm";
import { ListingCard } from "@/components/ListingCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const recent = await prisma.listing.findMany({
    where: { status: "active", city: CITY },
    orderBy: { createdAt: "desc" },
    take: 9,
  });

  return (
    <>
      <section className="shell hero">
        <p className="hero-brand">
          Ad<span className="brand-baza">baza</span>
        </p>
        <h1>Free local ads for Rawalpindi</h1>
        <p className="hero-copy">
          Buy and sell nearby — property, phones, furniture, bikes, and jobs. Post in minutes,
          contact by phone or WhatsApp.
        </p>
        <SearchForm />
        <div className="hero-stage" aria-hidden>
          <p className="hero-stage-label">Your neighbourhood marketplace</p>
        </div>
      </section>

      <section className="shell section">
        <div className="section-head">
          <h2>Browse categories</h2>
        </div>
        <div className="category-grid">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/search?category=${c.slug}`} className="category-link">
              <strong>{c.label}</strong>
              <span>{c.blurb}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="shell section">
        <div className="section-head">
          <h2>Recent in {CITY}</h2>
          <Link href="/search">See all</Link>
        </div>
        {recent.length === 0 ? (
          <div className="empty-state">
            No listings yet. <Link href="/post">Post the first ad</Link>.
          </div>
        ) : (
          <div className="listing-grid">
            {recent.map((listing) => (
              <ListingCard key={listing.id} {...listing} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
