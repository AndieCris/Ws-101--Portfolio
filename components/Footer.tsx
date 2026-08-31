import Link from "next/link";

export function Footer() {
  return <footer className="site-footer">
    <div className="footer-bottom"><span>© 2026 Andie Cris</span><div className="footer-nav"><Link href="/">Home</Link><Link href="/about">About</Link><Link href="/projects">Projects</Link><Link href="/contact">Contact</Link></div></div>
  </footer>;
}