import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { formatPkr, parseImages, timeAgo } from "@/lib/format";
import { categoryLabel } from "@/lib/categories";
import { MyAdsActions } from "@/components/MyAdsActions";

export const dynamic = "force-dynamic";

export default async function MyAdsPage() {
  const user = await requireUser();
  if (!user) redirect("/login?next=/my-ads");

  const listings = await prisma.listing.findMany({
    where: { userId: user.id, status: { in: ["active", "sold"] } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="shell">
      <h1 className="page-title">My ads</h1>
      <p className="page-lead">
        Signed in as {user.name}. <Link href="/post">Post another ad</Link>
      </p>
      {listings.length === 0 ? (
        <div className="empty-state">
          You have no ads yet. <Link href="/post">Post your first listing</Link>.
        </div>
      ) : (
        listings.map((listing) => {
          const cover = parseImages(listing.images)[0] ?? "/uploads/seed/property-1.svg";
          return (
            <div key={listing.id} className="my-ad-row">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cover} alt="" />
              <div>
                <Link href={`/listing/${listing.id}`}>
                  <strong>{listing.title}</strong>
                </Link>
                <p className="muted" style={{ margin: "0.25rem 0" }}>
                  {formatPkr(listing.pricePkr)} · {categoryLabel(listing.category)} · {listing.status} ·{" "}
                  {timeAgo(listing.createdAt)}
                </p>
              </div>
              <MyAdsActions id={listing.id} status={listing.status} />
            </div>
          );
        })
      )}
    </div>
  );
}
