"use client";

import Brand from "@/components/Brand";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

const links = [
  { label: "Projets", href: "/realisations" },
  { label: "Expertises", href: "/services" },
  { label: "Le studio", href: "/a-propos" },
  { label: "Guides", href: "/guides" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggle = useRef(null);

  function currentPage(href) {
    if (pathname === href) return "page";
    if (href === "/guides" && pathname.startsWith("/guides/"))
      return "location";
    if (
      href === "/services" &&
      /^\/(creation-site-web|agents-ia|automatisations|diagnostic-ia|solutions-metiers)(\/|$)/.test(
        pathname,
      )
    )
      return "location";
  }

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          closeMenu();
          toggle.current.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
    >
      <div className="container site-header-inner">
        <Brand onClick={closeMenu} />
        <button
          type="button"
          className="mobile-toggle"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="navigation"
          ref={toggle}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          data-open={open}
          aria-label="Navigation principale"
        >
          {links.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="nav-link"
              aria-current={currentPage(href)}
              onClick={closeMenu}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link
          className="btn btn-dark header-contact"
          href="/contact?source=entete"
          onClick={closeMenu}
        >
          Contact <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
