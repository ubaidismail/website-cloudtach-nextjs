"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { IconArrowDown, IconArrowUpRight, IconCircleCheck } from "@tabler/icons-react";

const buildSteps = [
  { index: "01", title: "Find the signal", note: "What matters to your users?" },
  { index: "02", title: "Shape the first release", note: "What should work exceptionally well?" },
  { index: "03", title: "Build what earns its place", note: "What moves the product forward?" },
];

export default function Banner() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="solutions-hero" aria-labelledby="solutions-hero-title">
      <div className="solutions-hero-inner">

        <div className="solutions-hero-grid">
          <motion.div className="solutions-hero-copy"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, ease: "easeOut" }}>
            <span className="solutions-hero-kicker before-main-head"><span /> START WITH THE RIGHT PROBLEM</span>
            <h1 id="solutions-hero-title ">Build what moves<br /><em>you forward.</em></h1>
            <div className="solutions-hero-actions mt-10">
              <Link href="https://calendly.com/ubaidismail/30min" target="_blank" rel="noreferrer">Find your first move <IconArrowUpRight size={18} stroke={1.7} /></Link>
              <a href="#home-intro">Explore capabilities <IconArrowDown size={16} stroke={1.7} /></a>
            </div>
          </motion.div>

          <motion.div className="solutions-build-map" aria-label="Our focused product process"
            initial={reduceMotion ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }} transition={{ duration: .6, delay: .12, ease: "easeOut" }}>
            <div className="solutions-build-map-head"><span>THE FIRST BUILD</span><span>01—03</span></div>
            <div className="solutions-build-map-rail" aria-hidden="true"><i /><i /><i /></div>
            <div className="solutions-build-map-list">
              {buildSteps.map((step, index) => (
                <div className={`solutions-build-map-step ${index === 1 ? "is-focused" : ""}`} key={step.index}>
                  <span className="solutions-map-number">{step.index}</span>
                  <span className="solutions-map-copy"><b>{step.title}</b><small>{step.note}</small></span>
                  <IconCircleCheck size={17} stroke={1.4} aria-hidden="true" />
                </div>
              ))}
            </div>
            <div className="solutions-build-map-foot"><span className="solutions-map-pulse" /></div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
