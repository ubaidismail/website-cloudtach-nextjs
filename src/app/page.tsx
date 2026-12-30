import type { Metadata } from "next";
import Hero from "@/components/homeBanner/Hero";
import HomeAbout from "@/components/about/Offering";
import OurClients from "@/components/clients/OurClients";
import Reviews from "@/components/clients/Reviews";
import PortfolioTabs from "@/components/portfolio/portfolio-area";
import CallToAction1 from "@/components/calltoaction/call-to-action-1";
import CallToAction2 from "@/components/calltoaction/call-to-action-2";
import FaqSection from "@/components/faq/FaqSection";
import { Suspense } from 'react';
import ArticleList from '@/components/articles/ArticleList';

export const metadata: Metadata = {
  alternates: { canonical: "https://www.cloudtach.com" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <HomeAbout />
      <OurClients />
      <Reviews />
      <PortfolioTabs />
      <CallToAction1 />
      <FaqSection />
      <Suspense fallback={<div>Loading articles...</div>}>
        <ArticleList limit={9} />
      </Suspense>
      <CallToAction2 />
    </>
  );
}
