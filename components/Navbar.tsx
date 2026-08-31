"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [{ href: "/", label: "Home" }, { href: "/about", label: "About" }, { href: "/projects", label: "Projects" }, { href: "/contact", label: "Contact" }];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return <header className="site-header">
    <Link className="brand" href="/" onClick={() => setOpen(false)}><span className="brand-mark" />Andie Cris</Link>
    <button className="menu-button" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "×" : "☰"}</button>
    <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Main navigation">
      {links.map((link) => <Link className={`nav-link ${pathname === link.href ? "active" : ""} ${link.href === "/contact" ? "nav-contact" : ""}`} href={link.href} key={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
    </nav>
  </header>;
}