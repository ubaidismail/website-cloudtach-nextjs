"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  IconArrowUpRight,
  IconAutomation,
  IconBrowser,
  IconCloudCog,
  IconDeviceMobile,
  IconMessageCircle,
  IconPalette,
  IconRobot,
  IconTestPipe,
} from "@tabler/icons-react";

const services = [
  { number: "01", name: "AI agents", detail: "Automate multi-step work with agents connected to the tools and data your team already uses.", icon: IconRobot },
  { number: "02", name: "AI assistants & digital humans", detail: "Create helpful, natural interfaces that answer questions, guide customers, and get useful work done.", icon: IconMessageCircle },
  { number: "03", name: "Integration & automation", detail: "Connect the systems you rely on and remove the repetitive hand-offs slowing people down.", icon: IconAutomation },
  { number: "04", name: "Cloud & DevOps engineering", detail: "Build a dependable cloud foundation, from deployment pipelines to monitoring and scale.", icon: IconCloudCog },
  { number: "05", name: "QA & testing", detail: "Catch problems earlier with thoughtful test plans and automated checks around the things that matter.", icon: IconTestPipe },
  { number: "06", name: "UI/UX design", detail: "Turn complex workflows into clear, considered experiences people can use with confidence.", icon: IconPalette },
  { number: "07", name: "Web applications & websites", detail: "Launch fast, accessible web experiences designed around your customers and business goals.", icon: IconBrowser },
  { number: "08", name: "Mobile applications", detail: "Bring your product to iOS and Android with a focused, native-feeling mobile experience.", icon: IconDeviceMobile },
];

export default function HomeAbout() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home-intro" className="services-manifesto" aria-labelledby="services-title">
      <div className="services-heading">
        <div className="services-heading-inner">
          <div className="services-heading-copy">
            <p className="services-kicker"><span /> FROM IDEA TO MARKET</p>
            <h2 id="services-title">The tools to <br /> <em>move it forward.</em></h2>
          </div>
          <p className="services-intro">Product strategy, design, software, and AI engineering. What your idea needs to become useful in the real world.</p>
        </div>
        <div className="services-rule"><span>CAPABILITIES</span><span>01—08</span></div>
      </div>

      <div className="services-list">
        {services.map(({ icon: Icon, ...service }, index) => (
          <motion.article
            className="service-row"
            key={service.number}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .2 }}
            transition={{ duration: .45, delay: index % 2 ? .07 : 0 }}
          >
            <span className="service-number">{service.number}</span>
            <span className="service-icon"><Icon size={21} stroke={1.6} aria-hidden="true" /></span>
            <h3>{service.name}</h3>
            <p>{service.detail}</p>
            <span className="service-arrow" aria-hidden="true"><IconArrowUpRight size={17} stroke={1.6} /></span>
          </motion.article>
        ))}
      </div>
      <div className="services-footer">
        <span>NO EXTRA FEATURES JUST TO FILL A ROADMAP.</span>
        <Link href="https://calendly.com/ubaidismail/30min" target="_blank" rel="noreferrer">Tell us what feels missing <IconArrowUpRight size={17} stroke={1.7} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
