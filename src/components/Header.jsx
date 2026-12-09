"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { label: "Sites web", href: "/creation-site-web" },
  { label: "Automatisations", href: "/automatisations" },
  { label: "Assistants IA", href: "/agents-ia" },
  { label: "Réalisations", href: "/realisations" },
  { label: "À propos", href: "/a-propos" },
];

export default function Header() {
  const [openAtPath, setOpenAtPath] = useState(null);
  const pathname = usePathname();
  const open = openAtPath === pathname;
  const current = (href) =>
    pathname === href || pathname.startsWith(href + "/") ? "page" : undefined;

  return (
    <header className="site-header">
      <div className="container">
        <div className="site-header-inner">
          <Link href="/" className="brand">
            La Fabrique <span>du Code</span>
          </Link>
          <nav className="desktop-nav" aria-label="Navigation principale">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link"
                aria-current={current(link.href)}
              >
                {link.label}
              </Link>
            ))}
            <Link className="btn btn-primary" href="/contact?source=entete">
              Parler de mon projet
            </Link>
          </nav>
          <button
            type="button"
            className="mobile-toggle"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpenAtPath(open ? null : pathname)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {open && (
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Navigation mobile"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current(link.href)}
                onClick={() => setOpenAtPath(null)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact?source=menu-mobile"
              onClick={() => setOpenAtPath(null)}
            >
              Parler de mon projet
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
