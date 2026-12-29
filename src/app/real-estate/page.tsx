import type { Metadata } from "next";
import IndustryPage from "@/components/industry/IndustryPage";
import Silverene from "../../../public/images/portfolio/silverene-showcase.webp";

const description = "We build real estate websites that send each new lead to the CRM you already use and start the follow-up automatically.";

export const metadata: Metadata = {
  title: "Real Estate Websites Connected to Your CRM | CloudTach",
  description,
  alternates: { canonical: "https://www.cloudtach.com/real-estate" },
};

export default function RealEstatePage() {
  return (
    <IndustryPage
      kicker="FOR REAL ESTATE TEAMS"
      title={["Every website lead,", "followed up."]}
      description={description}
      leadPath={[
        { index: "01", title: "A lead contacts you", note: "Through a form on your website" },
        { index: "02", title: "It reaches your CRM", note: "Without anyone copying it across" },
        { index: "03", title: "The follow-up starts", note: "Even when the office is closed" },
      ]}
      proof={{
        kicker: "REAL ESTATE WORK",
        title: "Silverene Towers",
        text: "A residential development in Dubai Marina. We redesigned the website and worked on HubSpot and social media marketing.",
        href: "https://www.silverenedubai.com/",
        image: Silverene,
        imageAlt: "Silverene Towers website on a desktop screen and a phone",
        also: { name: "Palma Holding", href: "https://palmaholding.com/", about: "the developer behind Silverene Towers" },
      }}
      stepsTitle={["From new lead", "to first reply."]}
      steps={[
        { number: "01", title: "Review how leads reach you now", text: "We look at your website, your CRM and what happens between a new lead and the first reply." },
        { number: "02", title: "Build and connect the website", text: "We build the pages and forms, then connect them to your CRM and agree the follow-up messages with you." },
        { number: "03", title: "Test it before launch", text: "We send test leads through every form and check that each one arrives and gets its follow-up." },
      ]}
      closing={{
        title: ["See what happens", "to your leads."],
        text: "Tell us which CRM you use and how leads reach you today. We’ll show you what we would connect.",
      }}
    />
  );
}
