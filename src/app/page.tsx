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
        <h1>Buy &amp; sell in Rawalpindi</h1>
        <p className="hero-copy">Free ads · WhatsApp-ready · Local only</p>
        <SearchForm />
        <div className="hero-stage">
          <div className="hero-stage-atmosphere" aria-hidden>
            <span className="hero-stage-word hero-stage-word-buy">BUY</span>
            <span className="hero-stage-word hero-stage-word-sell">SELL</span>
            <span className="hero-stage-beam" />
          </div>
          <div className="hero-stage-content">
            <h2 className="hero-stage-title">Local deals. Ready to move.</h2>
            <p className="hero-stage-text">
              Browse what&apos;s nearby — or post free and reach buyers on WhatsApp.
            </p>
            <div className="hero-stage-actions">
              <Link href="/post" className="btn hero-stage-cta-primary">
                Post an ad
              </Link>
              <Link href="/search" className="btn hero-stage-cta-secondary">
                Browse ads
              </Link>
            </div>
          </div>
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
