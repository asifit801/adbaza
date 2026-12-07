import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell" style={{ paddingTop: "3rem" }}>
      <h1 className="page-title">Ad not found</h1>
      <p className="page-lead">This listing may have been removed or never existed.</p>
      <Link href="/search" className="btn btn-primary">
        Browse listings
      </Link>
    </div>
  );
}
