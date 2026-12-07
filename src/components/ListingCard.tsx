import Link from "next/link";
import { categoryLabel } from "@/lib/categories";
import { formatPkr, parseImages, timeAgo } from "@/lib/format";

type ListingCardProps = {
  id: string;
  title: string;
  pricePkr: number;
  category: string;
  area: string;
  city: string;
  images: string;
  createdAt: Date | string;
  status?: string;
};

export function ListingCard(props: ListingCardProps) {
  const images = parseImages(props.images);
  const cover = images[0] ?? "/uploads/seed/property-1.svg";

  return (
    <Link href={`/listing/${props.id}`} className="listing-card">
      <div className="listing-card-media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={cover} alt="" />
        {props.status === "sold" && <span className="sold-badge">Sold</span>}
      </div>
      <div className="listing-card-body">
        <p className="listing-price">{formatPkr(props.pricePkr)}</p>
        <h3>{props.title}</h3>
        <p className="listing-meta">
          {categoryLabel(props.category)} · {props.area}, {props.city}
        </p>
        <p className="listing-time">{timeAgo(props.createdAt)}</p>
      </div>
    </Link>
  );
}
