import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
    title: "Pricing | Cloud Tach",
    description: "Transparent pricing for custom software development services. Monthly packages starting at $2,000. No contracts, cancel anytime. Web apps, mobile apps, and enterprise solutions.",
    keywords: 'custom software development pricing, software development packages, web app development cost, mobile app development pricing, enterprise software pricing, monthly software development, no contract development, cloud tech pricing, custom software rates, development retainer packages, software development agency pricing',
    robots: 'index, follow',
    alternates: {
      canonical: 'https://cloudtach.com/pricing'
    }
};
export default function ContactLayout({ children }: { children: ReactNode }) {
  // This is a simple wrapper layout that just passes children through
  return <>{children}</>;
}