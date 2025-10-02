import Hero from "@/components/homeBanner/Hero";
import WebsiteMaturityTest from "@/components/leadMagnet/WebsiteMaturityTest";
import HomeAbout from "@/components/about/Offering";
import OurClients from "@/components/clients/OurClients";
import CallToAction1 from "@/components/calltoaction/call-to-action-1";
import CallToAction2 from "@/components/calltoaction/call-to-action-2";
import Reviews from "@/components/clients/Reviews";
import PortfolioTabs from "@/components/portfolio/portfolio-area";
import PackagesSection from "@/components/pricingPackages/PackagesSection";


export default function Home() {
  return (
    <>
      <Hero />
      {/* <WebsiteMaturityTest /> */}
      <HomeAbout />
      <OurClients />
      <Reviews />
      <PortfolioTabs />
      <PackagesSection />
      <CallToAction1 />
      <CallToAction2 />
    </>
  );
}

