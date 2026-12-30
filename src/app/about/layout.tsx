import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
    title: "About Us | CloudTach",
    description: "CloudTach is a product development and AI engineering studio. We work with clients in the US, Canada, the UK and the Middle East, from the first product decisions to delivery.",
    keywords: 'about cloudtach, cloud tach, cloud tech,  web design, custom website development, responsive web design, E-commerce solutions, UI/UX design, Front-end development, Back-end development, Content management systems (CMS), WordPress development, Mobile app development, Web application development, fiverr, upwork, freelancer',
    robots:'index, follow',
    alternates: {
      canonical: 'https://www.cloudtach.com/about'
    }
  };
  export default function ContactLayout({ children }: { children: ReactNode }) {
    // This is a simple wrapper layout that just passes children through
    return <>{children}</>;
  }