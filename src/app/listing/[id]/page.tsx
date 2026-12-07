import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { categoryLabel } from "@/lib/categories";
import { formatPkr, parseImages, timeAgo } from "@/lib/format";
import { getSession } from "@/lib/auth";
import { ReportForm } from "@/components/ReportForm";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function ListingDetailPage({ params }: Props) {
  const { id } = await params;
  const listing = await prisma.listing.findUnique({
    where: { id },
    include: { user: { select: { id: true, name: true } } },
  });
  if (!listing || listing.status === "deleted") notFound();

  const session = await getSession();
  const images = parseImages(listing.images);
  const cover = images[0] ?? "/uploads/seed/property-1.svg";
  const wa = listing.whatsapp?.replace(/\D/g, "");
  const isOwner = session?.id === listing.userId;

  return (
    <div className="shell">
      <p className="muted" style={{ marginTop: "1.5rem" }}>
        <Link href="/search">Browse</Link> / {categoryLabel(listing.category)}
      </p>
      <h1 className="page-title">{listing.title}</h1>
      <p className="page-lead">
        {listing.area}, {listing.city} · {timeAgo(listing.createdAt)}
        {listing.status === "sold" ? " · Sold" : ""}
      </p>

      <div className="detail-layout">
        <div>
          <div className="detail-gallery">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cover} alt={listing.title} />
          </div>
          {images.length > 1 && (
            <div className="thumb-strip">
              {images.map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} src={src} alt="" />
              ))}
            </div>
          )}
          <h2 style={{ fontFamily: "var(--font-display)", marginTop: "1.5rem" }}>Description</h2>
          <p className="prose">{listing.description}</p>
        </div>

        <aside className="detail-panel">
          <p className="price">{formatPkr(listing.pricePkr)}</p>
          <p className="muted">
            {categoryLabel(listing.category)} · Posted by {listing.user.name}
          </p>
          <div className="contact-actions">
            <a className="btn btn-primary" href={`tel:${listing.phone}`}>
              Call {listing.phone}
            </a>
            {wa && (
              <a
                className="btn btn-secondary"
                href={`https://wa.me/92${wa.replace(/^0/, "")}`}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp seller
              </a>
            )}
            {isOwner && (
              <Link className="btn btn-secondary" href={`/listing/${listing.id}/edit`}>
                Edit my ad
              </Link>
            )}
          </div>
          <ReportForm listingId={listing.id} />
        </aside>
      </div>
    </div>
  );
}
