import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { parseImages } from "@/lib/format";
import { ListingForm } from "@/components/ListingForm";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function EditListingPage({ params }: Props) {
  const user = await requireUser();
  if (!user) redirect(`/login?next=/listing/${(await params).id}/edit`);

  const { id } = await params;
  const listing = await prisma.listing.findUnique({ where: { id } });
  if (!listing || listing.userId !== user.id || listing.status === "deleted") notFound();

  return (
    <div className="shell">
      <h1 className="page-title">Edit ad</h1>
      <p className="page-lead">
        Update details or photos. <Link href={`/listing/${listing.id}`}>View public page</Link>
      </p>
      <ListingForm
        initial={{
          id: listing.id,
          title: listing.title,
          description: listing.description,
          pricePkr: listing.pricePkr,
          category: listing.category,
          area: listing.area,
          phone: listing.phone,
          whatsapp: listing.whatsapp,
          images: parseImages(listing.images),
        }}
      />
    </div>
  );
}
