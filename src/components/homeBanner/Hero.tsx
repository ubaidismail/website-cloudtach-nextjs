"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { IconArrowDown, IconArrowRight, IconArrowUpRight } from "@tabler/icons-react";

const orbitItems = [
  { className: "orbit-node-strategy", number: "01", label: "Strategy", detail: "Find the signal" },
  { className: "orbit-node-product", number: "02", label: "Product", detail: "Shape what matters" },
  { className: "orbit-node-engineering", number: "03", label: "Engineering", detail: "Ship with intent" },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="studio-hero" aria-labelledby="hero-title">
      <div className="studio-hero-grain" aria-hidden="true" />


      <div className="studio-hero-layout">
        <motion.div
          className="studio-hero-copy"
          // No fade: starting at opacity 0 hides the headline until the scripts load.
          initial={reduceMotion ? false : { y: 20 }}
          animate={{ y: 0 }}
          transition={{ duration: .7, ease: "easeOut" }}
        >
          <h1 id="hero-title" >Product <em>Development</em> <br /> & AI Engineering <span>Studio</span>.</h1>
          <p className="studio-hero-lede">CloudTach designs and builds websites, web and mobile apps, and AI agents for businesses in the US, Canada, the UK and the Middle East.</p>
          <div className="studio-hero-actions">
            <Link href="https://calendly.com/ubaidismail/30min" target="_blank" rel="noreferrer" className="studio-primary-cta">Get a clear build plan <IconArrowUpRight size={17} stroke={1.8} aria-hidden="true" /></Link>
            <Link href="/solutions" className="studio-secondary-cta">Explore the studio <IconArrowRight size={17} stroke={1.8} aria-hidden="true" /></Link>
          </div>
        </motion.div>

        <div className="studio-orbit-scene" aria-label="Strategy, product, and engineering orbit around one focused first release">
          <div className="orbit-index"><span>THE STARTING POINT</span><b>ONE CLEAR MOVE<span className="orbit-cursor">_</span></b><small>Everything else can wait its turn.</small></div>
          <motion.svg className="studio-orbit-svg" viewBox="0 0 720 720" fill="none" aria-hidden="true" initial={false}>
            <defs>
              <linearGradient id="orbitGradient" x1="142" y1="122" x2="563" y2="584" gradientUnits="userSpaceOnUse"><stop stopColor="#00C8E7"/><stop offset=".48" stopColor="#168CF4"/><stop offset="1" stopColor="#315CFF"/></linearGradient>
              <radialGradient id="coreGradient"><stop stopColor="#00C8E7" stopOpacity=".28"/><stop offset="1" stopColor="#168CF4" stopOpacity="0"/></radialGradient>
            </defs>
            <circle cx="360" cy="360" r="306" stroke="#fff" strokeOpacity=".08" strokeDasharray="1 8" />
            <circle cx="360" cy="360" r="245" stroke="#fff" strokeOpacity=".12" />
            <circle cx="360" cy="360" r="183" stroke="#fff" strokeOpacity=".07" strokeDasharray="4 8" />
            <motion.circle cx="360" cy="360" r="245" stroke="url(#orbitGradient)" strokeWidth="2" strokeDasharray="210 54 96 640" animate={reduceMotion ? undefined : { rotate: 360 }} transition={{ duration: 48, repeat: Infinity, ease: "linear" }} style={{ transformOrigin: "360px 360px" }} />
            <circle cx="360" cy="360" r="130" fill="url(#coreGradient)" />
            <path d="M360 113v80m0 334v80M113 360h80m334 0h80" stroke="url(#orbitGradient)" strokeOpacity=".62" />
            <circle cx="360" cy="113" r="5" fill="#00C8E7"/><circle cx="607" cy="360" r="4" fill="#168CF4"/><circle cx="360" cy="607" r="5" fill="#315CFF"/><circle cx="113" cy="360" r="4" fill="#00C8E7"/>
            <circle cx="533" cy="187" r="3" fill="#00C8E7"/><circle cx="187" cy="533" r="3" fill="#168CF4"/>
          </motion.svg>
          {orbitItems.map((item, index) => (
            <motion.div
              key={item.number}
              className={`orbit-node ${item.className}`}
              initial={reduceMotion ? false : { opacity: 0, scale: .92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: .5, delay: .35 + index * .16 }}
            >
              <span className="orbit-node-number">{item.number}</span><span className="orbit-node-text"><b>{item.label}</b><small>{item.detail}</small></span>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="studio-hero-bottomline"><a href="#home-intro">SCROLL TO EXPLORE <IconArrowDown size={15} stroke={1.8} aria-hidden="true" /></a></div>
    </section>
  );
}
