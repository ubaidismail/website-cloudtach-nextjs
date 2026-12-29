import type { Metadata } from "next";
import IndustryPage from "@/components/industry/IndustryPage";
import Dsdt from "../../../public/images/portfolio/dsdt-showcase.webp";

const description = "We build websites and portals for course businesses that send each new course lead to the CRM you already use and start the follow-up automatically.";

export const metadata: Metadata = {
  title: "Course Websites and Portals Connected to Your CRM | CloudTach",
  description,
  alternates: { canonical: "https://www.cloudtach.com/edtech" },
};

export default function EdTechPage() {
  return (
    <IndustryPage
      kicker="FOR COURSE AND TRAINING BUSINESSES"
      title={["Every course lead,", "followed up."]}
      description={description}
      leadPath={[
        { index: "01", title: "Someone asks about a course", note: "Through your website or portal" },
        { index: "02", title: "It reaches your CRM", note: "Without anyone copying it across" },
        { index: "03", title: "The follow-up starts", note: "Even when your team is offline" },
      ]}
      proof={{
        kicker: "EDUCATION WORK",
        title: "DSDT",
        text: "A career portal that manages curriculum and connects students with employers.",
        href: "https://dsdt.edu/",
        image: Dsdt,
        imageAlt: "DSDT College website on a desktop screen and a phone",
        also: { name: "Gladeo", href: "https://www.gladeo.org/", about: "a US career-learning platform" },
      }}
      stepsTitle={["From course lead", "to first reply."]}
      steps={[
        { number: "01", title: "Review how course leads reach you now", text: "We look at your website, your CRM and what happens between a new course lead and the first reply." },
        { number: "02", title: "Build and connect the website or portal", text: "We build the pages and forms, then connect them to your CRM and agree the follow-up messages with you." },
        { number: "03", title: "Test it before launch", text: "We send test leads through every form and check that each one arrives and gets its follow-up." },
      ]}
      closing={{
        title: ["See what happens", "to your course leads."],
        text: "Tell us which CRM you use and how course leads reach you today. We’ll show you what we would connect.",
      }}
    />
  );
}
