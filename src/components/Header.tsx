import Link from "next/link";
import { getSession } from "@/lib/auth";
import { AdbazaLogo } from "./brand/AdbazaLogo";
import { LogoutButton } from "./LogoutButton";

export async function Header() {
  const session = await getSession();

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="brand-mark" aria-label="Adbaza home">
          <AdbazaLogo variant="wordmark" />
        </Link>
        <nav className="header-nav" aria-label="Primary">
          <Link href="/search">Browse</Link>
          <Link href="/post" className="nav-cta">
            Post ad
          </Link>
          {session ? (
            <>
              <Link href="/my-ads">My ads</Link>
              <span className="nav-user">{session.name.split(" ")[0]}</span>
              <LogoutButton />
            </>
          ) : (
            <Link href="/login">Log in</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
