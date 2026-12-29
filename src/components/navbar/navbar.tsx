"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "/public/images/cloudtach.png";
import { usePathname } from "next/navigation";

const links = [
  { href: "/solutions", label: "What we do" },
  { href: "/real-estate", label: "Real estate" },
  { href: "/portfolio", label: "Selected work" },
  { href: "/about", label: "Studio" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setIsOpen(false), [pathname]);

  return (
    <header className="studio-header">
      <div className="studio-nav-shell">
        <Link href="/" className="studio-brand" aria-label="CloudTach home">
          <Image src={Logo} alt="CloudTach" width={166} height={64} priority />
        </Link>

        <button
          className="studio-menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="studio-navigation"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span /><span />
        </button>

        <nav id="studio-navigation" className={`studio-nav ${isOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
          ))}
          <Link className="studio-nav-cta" href="https://calendly.com/ubaidismail/30min" target="_blank" rel="noreferrer">
            Talk through your idea <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
