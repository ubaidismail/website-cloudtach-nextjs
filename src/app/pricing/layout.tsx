import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
    title: "Pricing | CloudTach",
    description: "CloudTach website and app development plans: Starter $1,900, Growth $3,600 and Scale $5,400 a month. Billed monthly, and you can upgrade or cancel anytime.",
    keywords: 'custom software development pricing, software development packages, web app development cost, mobile app development pricing, enterprise software pricing, monthly software development, no contract development, cloud tech pricing, custom software rates, development retainer packages, software development agency pricing',
    robots: 'index, follow',
    alternates: {
      canonical: 'https://www.cloudtach.com/pricing'
    }
};
export default function ContactLayout({ children }: { children: ReactNode }) {
  // This is a simple wrapper layout that just passes children through
  return <>{children}</>;
}