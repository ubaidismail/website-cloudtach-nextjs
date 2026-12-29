import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "What We Offer | CloudTach",
  description: "CloudTach builds AI agents and assistants, integrations and automation, websites, web apps and mobile apps, with UI/UX design, cloud and DevOps, and testing.",
  keywords: 'portfolio, past projects, cloud tach, cloud tech, solution,  cloudtach, web design, custom website development, responsive web design, E-commerce solutions, UI/UX design, Front-end development, Back-end development, Content management systems (CMS), WordPress development, Mobile app development, Web application development, fiverr, upwork, freelancer',
  robots:'index, follow',
  alternates: {
    canonical: 'https://www.cloudtach.com/solutions'
  }
};
export default function ContactLayout({ children }: { children: ReactNode }) {
  // This is a simple wrapper layout that just passes children through
  return <>{children}</>;
}