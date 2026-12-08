import Link from "next/link";
import { CITY } from "@/lib/categories";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div>
          <p className="footer-brand">
            Ad<span className="brand-baza">baza</span>
          </p>
          <p className="muted">Free local ads for {CITY}. Buy, sell, hire — nearby.</p>
        </div>
        <div className="footer-links">
          <Link href="/search">All listings</Link>
          <Link href="/post">Post for free</Link>
          <Link href="/login">Seller login</Link>
        </div>
      </div>
    </footer>
  );
}
