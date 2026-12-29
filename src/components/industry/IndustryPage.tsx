import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { IconArrowDown, IconArrowUpRight, IconCircleCheck } from "@tabler/icons-react";

const BOOKING_URL = "https://calendly.com/ubaidismail/30min";

type IndustryPageProps = {
  kicker: string;
  /** Headings are two lines: the second is highlighted. */
  title: [string, string];
  description: string;
  leadPath: { index: string; title: string; note: string }[];
  proof: { kicker: string; title: string; text: string; href: string; image: StaticImageData; imageAlt: string; also: { name: string; href: string; about: string } };
  stepsTitle: [string, string];
  steps: { number: string; title: string; text: string }[];
  closing: { title: [string, string]; text: string };
};

export default function IndustryPage({ kicker, title, description, leadPath, proof, stepsTitle, steps, closing }: IndustryPageProps) {
  return (
    <>
      <section className="solutions-hero" aria-labelledby="estate-title">
        <div className="solutions-hero-inner">
          <div className="solutions-hero-grid">
            <div className="solutions-hero-copy">
              <span className="solutions-hero-kicker"><span /> {kicker}</span>
              <h1 id="estate-title">{title[0]}<br /><em>{title[1]}</em></h1>
              <p className="solutions-hero-description">{description}</p>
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
            <Image src={proof.image} alt={proof.imageAlt} sizes="(max-width: 760px) 100vw, 680px" />
          </div>
          <div>
            <span className="about-section-kicker"><span /> {proof.kicker}</span>
            <h2 id="estate-proof-title">{proof.title}</h2>
            <p>{proof.text}</p>
            <a href={proof.href} target="_blank" rel="noreferrer">Visit the website <IconArrowUpRight size={16} stroke={1.7} /></a>
            <p className="estate-proof-also">We also work with <a href={proof.also.href} target="_blank" rel="noreferrer">{proof.also.name}</a>, {proof.also.about}.</p>
          </div>
        </div>
      </section>

      <section className="build-path" id="how-it-works" aria-labelledby="estate-steps-title">
        <div className="build-path-inner">
          <div className="build-path-heading">
            <span className="build-path-kicker"><span /> HOW IT WORKS</span>
            <h2 id="estate-steps-title">{stepsTitle[0]}<br /><em>{stepsTitle[1]}</em></h2>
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
          <h2 id="estate-closing-title">{closing.title[0]}<br /><em>{closing.title[1]}</em></h2>
          <div className="closing-invitation-bottom">
            <p>{closing.text}</p>
            <Link href={BOOKING_URL} target="_blank" rel="noreferrer">Book a 30-minute call <IconArrowUpRight size={19} stroke={1.7} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
