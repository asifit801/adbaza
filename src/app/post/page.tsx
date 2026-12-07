import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { ListingForm } from "@/components/ListingForm";

export const dynamic = "force-dynamic";

export default async function PostPage() {
  const session = await getSession();
  if (!session) redirect("/login?next=/post");

  return (
    <div className="shell">
      <h1 className="page-title">Post an ad</h1>
      <p className="page-lead">
        Free for Rawalpindi. Add clear photos and a reachable phone number.{" "}
        <Link href="/my-ads">Manage your ads</Link>
      </p>
      <ListingForm />
    </div>
  );
}
