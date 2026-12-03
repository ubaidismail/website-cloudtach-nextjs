"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { IconArrowDown, IconArrowUpRight } from "@tabler/icons-react";

const disciplines = ["Product engineering", "Web & mobile", "AI experiences", "Digital design"];

export default function Banner() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="portfolio-hero" aria-labelledby="portfolio-hero-title">
      <div className="portfolio-hero-inner">
        

        <div className="portfolio-hero-layout">
          <motion.div className="portfolio-hero-copy"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, ease: "easeOut" }}>
            <span className="portfolio-hero-kicker"><span /> A SELECTION OF OUR WORK</span>
            <h1 id="portfolio-hero-title">The Next Success Story<br /> <em>Could Be Yours</em>.</h1>
            <div className="portfolio-hero-actions mt-10">
              <a href="#selected-work-title">Explore selected work <IconArrowDown size={16} stroke={1.7} /></a>
              <Link href="/contact">Have a project in mind? <IconArrowUpRight size={16} stroke={1.7} /></Link>
            </div>
          </motion.div>

          <motion.div className="portfolio-hero-index" aria-label="CloudTach disciplines represented in this portfolio"
            initial={reduceMotion ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }} transition={{ duration: .6, delay: .1, ease: "easeOut" }}>
            <div className="portfolio-hero-index-head"><span>BUILT ACROSS DISCIPLINES</span><span>01—04</span></div>
            <div className="portfolio-hero-index-body">
              <div className="portfolio-hero-orbit" aria-hidden="true">
                <span className="portfolio-hero-orbit-ring portfolio-hero-orbit-ring-outer" />
                <span className="portfolio-hero-orbit-ring portfolio-hero-orbit-ring-inner" />
                <span className="portfolio-hero-orbit-point" />
                <span className="portfolio-hero-orbit-center">IDEA<br /><b>→</b><br />IMPACT</span>
              </div>
              <div className="portfolio-hero-disciplines">
                {disciplines.map((discipline, index) => <div className="portfolio-hero-discipline" key={discipline}><span>0{index + 1}</span><b>{discipline}</b><i /></div>)}
              </div>
            </div>
            <div className="portfolio-hero-index-foot"><span /> One connected team, from first thought to finished product.</div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
