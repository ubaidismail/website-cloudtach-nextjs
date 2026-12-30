import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Portfolio | CloudTach",
  description: "Websites, web portals, UI/UX and logo design by CloudTach, including work for DSDT, Silverene Towers, Pet Health Harbour and Takeoff Travels.",
  keywords: 'portfolio, cloud tach, cloud tech, cloudtach,  past projects, about cloudtach, web design, custom website development, responsive web design, E-commerce solutions, UI/UX design, Front-end development, Back-end development, Content management systems (CMS), WordPress development, Mobile app development, Web application development, fiverr, upwork, freelancer',
  robots:'index, follow',
  alternates: {
    canonical: 'https://www.cloudtach.com/portfolio'
  }
};
export default function ContactLayout({ children }: { children: ReactNode }) {
  // This is a simple wrapper layout that just passes children through
  return <>{children}</>;
}