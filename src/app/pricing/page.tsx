import React from 'react'
import Reviews from '@/components/clients/Reviews'
import  PortfolioTabs  from '@/components/portfolio/portfolio-area'
import PortfolioProjects from '@/components/portfolio/portfolio-projects'
import Banner from '@/components/pricingPackages/Banner'
import PackagesSection from '@/components/pricingPackages/PackagesSection'
import CallToAction1 from "@/components/calltoaction/call-to-action-1";
import CallToAction2 from "@/components/calltoaction/call-to-action-2";

export default function page() {
  return (
    <>
        <Banner/>
        <PackagesSection />
        <Reviews />
        <PortfolioTabs />
        <PortfolioProjects/>
        <CallToAction1 />
        <CallToAction2 />
    </>
  )
}
