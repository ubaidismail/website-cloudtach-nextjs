"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "/public/images/cloudtach.png";
import TransitionalLink from "../utils/TransitionalLink";
import { usePathname } from "next/navigation";


export default function Navbar() {
  const pathname = usePathname();
  return (
    // centered width header takes 70% of the screen width rounded borders
    <header className="absolute top-0 left-0 right-0 flex justify-between items-center pl-4 pr-4 w-full max-w-7xl mt-6 mx-auto border border-[#fff] rounded-lg ">
        <Link href={'/'}>
            <Image src={Logo} alt="Logo" width={200} height={100} className="logo-ct" />
        </Link>
      <nav className="flex gap-4">
        <TransitionalLink href={'/'} className={pathname === '/' ? 'active' : ''} >Home</TransitionalLink>
        <TransitionalLink href={'/about'} className={pathname === '/about'? 'active': ''}>About</TransitionalLink>
        <TransitionalLink href={'/solutions'} className={pathname === '/solutions'? 'active': ''}>Solutions</TransitionalLink>
        <TransitionalLink href={'/portfolio'} className={pathname === '/portfolio'? 'active': ''}>Portfolio</TransitionalLink>
        <TransitionalLink href={'/contact'} className={pathname === '/contact'? 'active': ''}>Contact</TransitionalLink>
      </nav>
    </header>
  );
}
