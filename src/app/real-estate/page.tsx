import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IconArrowDown, IconArrowUpRight, IconCircleCheck } from "@tabler/icons-react";
import Silverene from "../../../public/images/portfolio/silverina.png";

const BOOKING_URL = "https://calendly.com/ubaidismail/30min";

export const metadata: Metadata = {
  title: "Real Estate Websites Connected to Your CRM | Cloud Tach",
  description: "We build real estate websites that send each new lead to the CRM you already use and start the follow-up automatically.",
  alternates: { canonical: "https://cloudtach.com/real-estate" },
};

const leadPath = [
  { index: "01", title: "A lead contacts you", note: "Through a form on your website" },
  { index: "02", title: "It reaches your CRM", note: "Without anyone copying it across" },
  { index: "03", title: "The follow-up starts", note: "Even when the office is closed" },
];

const steps = [
  { number: "01", title: "Review how leads reach you now", text: "We look at your website, your CRM and what happens between a new lead and the first reply." },
  { number: "02", title: "Build and connect the website", text: "We build the pages and forms, then connect them to your CRM and agree the follow-up messages with you." },
  { number: "03", title: "Test it before launch", text: "We send test leads through every form and check that each one arrives and gets its follow-up." },
];

export default function RealEstatePage() {
  return (
    <>
      <section className="solutions-hero" aria-labelledby="estate-title">
        <div className="solutions-hero-inner">
          <div className="solutions-hero-grid">
            <div className="solutions-hero-copy">
              <span className="solutions-hero-kicker"><span /> FOR REAL ESTATE TEAMS</span>
              <h1 id="estate-title">Every website lead,<br /><em>followed up.</em></h1>
              <p className="solutions-hero-description">We build real estate websites that send each new lead to the CRM you already use and start the follow-up automatically.</p>
              <div className="solutions-hero-actions">
                <Link href={BOOKING_URL} target="_blank" rel="noreferrer">Book a 30-minute call <IconArrowUpRight size={18} stroke={1.7} /></Link>
                <a href="#how-it-works">See how it works <IconArrowDown size={16} stroke={1.7} /></a>
              </div>
            </div>
            <div className="solutions-build-map">
              <div className="solutions-build-map-head"><span>WHERE EACH LEAD GOES</span><span>01—03</span></div>
              <div className="solutions-build-map-list">
                {leadPath.map((step) => (
                  <div className="solutions-build-map-step" key={step.index}>
                    <span className="solutions-map-number">{step.index}</span>
                    <span className="solutions-map-copy"><b>{step.title}</b><small>{step.note}</small></span>
                    <IconCircleCheck size={17} stroke={1.4} aria-hidden="true" />
                  </div>
                ))}
              </div>
              <div className="solutions-build-map-foot"><span className="solutions-map-pulse" /> You keep the CRM you have now</div>
            </div>
          </div>
        </div>
      </section>

      <section className="estate-proof" aria-labelledby="estate-proof-title">
        <div className="estate-proof-inner">
          <div className="estate-proof-image">
            <Image src={Silverene} alt="Silverene Towers website homepage" sizes="(max-width: 760px) 100vw, 680px" />
          </div>
          <div>
            <span className="about-section-kicker"><span /> REAL ESTATE WORK</span>
            <h2 id="estate-proof-title">Silverene Towers</h2>
            <p>A residential development in Dubai Marina. We redesigned the website and worked on HubSpot and social media marketing.</p>
            <a href="https://www.silverenedubai.com/" target="_blank" rel="noreferrer">Visit the website <IconArrowUpRight size={16} stroke={1.7} /></a>
          </div>
        </div>
      </section>

      <section className="build-path" id="how-it-works" aria-labelledby="estate-steps-title">
        <div className="build-path-inner">
          <div className="build-path-heading">
            <span className="build-path-kicker"><span /> HOW IT WORKS</span>
            <h2 id="estate-steps-title">From new lead<br /><em>to first reply.</em></h2>
            <p>One team handles the website, the CRM connection and the follow-up.</p>
          </div>
          <div className="build-path-steps">
            {steps.map((step) => (
              <article key={step.number} className="build-path-step">
                <span className="build-path-step-number">{step.number}</span>
                <div><h3>{step.title}</h3><p>{step.text}</p></div>
                <IconCircleCheck className="build-path-step-icon" size={19} stroke={1.4} aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-invitation" aria-labelledby="estate-closing-title">
        <div className="closing-invitation-inner">
          <h2 id="estate-closing-title">See what happens<br /><em>to your leads.</em></h2>
          <div className="closing-invitation-bottom">
            <p>Tell us which CRM you use and how leads reach you today. We’ll show you what we would connect.</p>
            <Link href={BOOKING_URL} target="_blank" rel="noreferrer">Book a 30-minute call <IconArrowUpRight size={19} stroke={1.7} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
