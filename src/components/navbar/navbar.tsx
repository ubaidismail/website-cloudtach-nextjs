"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "/public/images/cloudtach.png";
import { usePathname } from "next/navigation";
import { IconChevronDown } from "@tabler/icons-react";

const links = [
  { href: "/solutions", label: "What we do" },
  { href: "/portfolio", label: "Selected work" },
  { href: "/about", label: "Studio" },
];

const industries = [
  { href: "/real-estate", label: "Real estate" },
  { href: "/edtech", label: "EdTech" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const industriesRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
    setIndustriesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!industriesOpen) return;
    const closeOutside = (event: Event) => {
      if (!industriesRef.current?.contains(event.target as Node)) setIndustriesOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIndustriesOpen(false);
      industriesRef.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [industriesOpen]);

  const renderLink = ({ href, label }: { href: string; label: string }) => (
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
  );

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
          {renderLink(links[0])}
          <div className="studio-nav-group" ref={industriesRef}>
            <button
              type="button"
              className={industries.some(({ href }) => href === pathname) ? "is-current" : undefined}
              aria-expanded={industriesOpen}
              aria-controls="industries-menu"
              onClick={() => setIndustriesOpen((open) => !open)}
            >
              Industries <IconChevronDown size={14} stroke={1.8} aria-hidden="true" />
            </button>
            <div id="industries-menu" className="studio-subnav" hidden={!industriesOpen}>
              {industries.map(renderLink)}
            </div>
          </div>
          {links.slice(1).map(renderLink)}
          <Link className="studio-nav-cta" href="https://calendly.com/ubaidismail/30min" target="_blank" rel="noreferrer">
            Talk through your idea <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
