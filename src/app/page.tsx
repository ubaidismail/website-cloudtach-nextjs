import Hero from "@/components/homeBanner/Hero";
import HomeAbout from "@/components/about/Offering";
import OurClients from "@/components/clients/OurClients";
import CallToAction1 from "@/components/calltoaction/call-to-action-1";
import CallToAction2 from "@/components/calltoaction/call-to-action-2";
import Reviews from "@/components/clients/Reviews";

export default function Home() {
  return (
    <>
      <Hero />
      <HomeAbout />
      <OurClients />
      <Reviews />
      <CallToAction1 />
      <CallToAction2 />
    </>
  );
}

