import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Privacy Policy | CloudTach",
  description: "How CloudTach collects, uses and protects client information.",
  keywords: 'privacy, policy, privacy policy, portfolio, cloud tach, cloud tech, cloudtach, past projects, about cloudtach, web design, custom website development, responsive web design, E-commerce solutions, UI/UX design, Front-end development, Back-end development, Content management systems (CMS), WordPress development, Mobile app development, Web application development, fiverr, upwork, freelancer',
  robots:'index, follow',
  alternates: {
    canonical: 'https://www.cloudtach.com/privacy-policy'
  }
};
export default function ContactLayout({ children }: { children: ReactNode }) {
  // This is a simple wrapper layout that just passes children through
  return <>{children}</>;
}