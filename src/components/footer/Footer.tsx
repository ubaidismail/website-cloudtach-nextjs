import Image from "next/image";
import Link from "next/link";
import Logo from "/public/images/cloudtach.png";
import { IconArrowUpRight, IconBrandFacebook, IconBrandInstagram, IconBrandLinkedin } from "@tabler/icons-react";

const footerLinks = [
  { href: "/solutions", label: "What we do" },
  { href: "/real-estate", label: "Real estate" },
  { href: "/edtech", label: "EdTech" },
  { href: "/portfolio", label: "Selected work" },
  { href: "/articles", label: "Field notes" },
  { href: "/about", label: "Studio" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="studio-footer">
      <div className="studio-footer-inner">
        <div className="studio-footer-main">
          <div className="studio-footer-brand">
            <Link href="/" aria-label="CloudTach home"><Image src={Logo} alt="CloudTach" width={156} height={51} /></Link>
            <p>Product Development & AI Engineering Studio.</p>
          </div>
          <div className="studio-footer-links">
            <p className="studio-footer-label">EXPLORE</p>
            {footerLinks.map(({ href, label }) => <Link key={href} href={href}>{label}<IconArrowUpRight size={14} stroke={1.6} /></Link>)}
          </div>
          <div className="studio-footer-contact">
            <p className="studio-footer-label">START A CONVERSATION</p>
            <a className="studio-footer-email" href="mailto:connect@cloudtach.com">connect@cloudtach.com</a>
            <address className="studio-footer-address">1001 S Main St Ste 500, Kalispell, MT 59901, United States</address>
            <p>Have a question or a promisingly messy idea? We’re listening.</p>
            <div className="studio-footer-socials">
              <a href="https://www.linkedin.com/company/cloud-tach/" target="_blank" rel="noreferrer" aria-label="CloudTach on LinkedIn"><IconBrandLinkedin size={17} stroke={1.6} /></a>
              <a href="https://www.facebook.com/cloudtach" target="_blank" rel="noreferrer" aria-label="CloudTach on Facebook"><IconBrandFacebook size={17} stroke={1.6} /></a>
              <a href="https://www.instagram.com/cloudtach/" target="_blank" rel="noreferrer" aria-label="CloudTach on Instagram"><IconBrandInstagram size={17} stroke={1.6} /></a>
            </div>
          </div>
        </div>
        <div className="studio-footer-bottom">
          <span>© {new Date().getFullYear()} CloudTach. All rights reserved.</span>
          <Link href="/privacy-policy">Privacy</Link>
          <span className="studio-footer-signoff">BUILT WITH INTENTION <i>·</i> MADE TO MOVE FORWARD</span>
        </div>
      </div>
    </footer>
  );
}
