"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "/public/images/cloudtach.png";
import TransitionalLink from "../utils/TransitionalLink";
import { usePathname } from "next/navigation";


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false)

  }, [pathname]);


  return (
    // centered width header takes 70% of the screen width rounded borders
    <header className="absolute top-0 left-0 right-0 flex justify-between items-center pl-4 pr-4 w-full max-w-7xl mt-6 mx-auto border border-[#3991ff] rounded-lg ">
      <Link href={'/'}>
        <Image src={Logo} alt="Logo" width={200} height={100} className="logo-ct"
          priority
        />
      </Link>

      {/* Mobile Menu Toggle */}
      <button className="md:hidden text-black menu-btn" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? (
          <svg className="w-[46px] h-[46px] text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M6 18 17.94 6M18 18 6.06 6" />
          </svg>

        ) : (
          <svg className="w-[46px] h-[46px] text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" strokeLinecap="round" strokeWidth="1.4" d="M5 7h14M5 12h14M5 17h10" />
          </svg>

        )}
      </button>

      <nav className={`absolute md:static top-16  left-0 right-0 bg-black md:bg-transparent md:flex flex-col md:flex-row items-center gap-4 p-4 md:p-0 transition-all duration-300 ease-in-out flex gap-4 resp_nav ${isOpen ? "flex" : "hidden"}`}>
        <TransitionalLink href={'/'} className={pathname === '/' ? 'active' : ''}>Home</TransitionalLink>
        <TransitionalLink href={'/solutions'} className={pathname === '/solutions' ? 'active' : ''}>Solutions</TransitionalLink>
        <TransitionalLink href={'/portfolio'} className={pathname === '/portfolio' ? 'active' : ''}>Portfolio</TransitionalLink>
        <TransitionalLink href={'/pricing'} className={pathname === '/pricing' ? 'active' : ''}>Pricing</TransitionalLink>
        <TransitionalLink href={'/about'} className={pathname === '/about' ? 'active' : ''}>About</TransitionalLink>
        <TransitionalLink href={'/contact'} className={pathname === '/contact' ? 'active' : ''}>Lets Talk!</TransitionalLink>
      </nav>
    </header>
  );
}
