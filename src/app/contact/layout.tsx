// app/contact/layout.tsx
import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Contact Us | Cloudtach",
  description: "Reach Out to Cloudtach for Inquiries and Support",
  keywords: 'about cloudtach, web design, custom website development, responsive web design...',
  robots: 'Index, Follow',
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  // This is a simple wrapper layout that just passes children through
  return <>{children}</>;
}