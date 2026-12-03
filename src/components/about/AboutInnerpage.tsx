"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { IconArrowDown, IconArrowUpRight, IconBulb, IconCompass, IconLayersSubtract } from "@tabler/icons-react";
import Reviews from "../clients/Reviews";
import CallToAction2 from "../calltoaction/call-to-action-2";

const principles = [
  { n: "01", title: "Curiosity before certainty", body: "We ask what’s behind the brief, listen for what users need, and make room to challenge assumptions before they become expensive." , icon: IconBulb },
  { n: "02", title: "Restraint is a skill", body: "A strong product is shaped by what it leaves out as much as what it includes. We help teams focus effort where it can make a difference.", icon: IconLayersSubtract },
  { n: "03", title: "Progress you can explain", body: "We keep decisions visible, communicate plainly, and make sure every step has a reason the whole team can stand behind.", icon: IconCompass },
];

export default function AboutInnerpage() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="about-page">
      <section className="about-hero" aria-labelledby="about-hero-title">
        <div className="about-hero-inner">

          <div className="about-hero-content">
            <motion.div className="about-hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
              <span className="about-kicker"><span /> Your Technology Partner</span>
              <h1 id="about-hero-title">We help you make<br /> <em>better bets.</em></h1>
              <p className="about-hero-description">CloudTach is a software and AI engineering studio for startups and Small businesses.</p>
              <div className="about-hero-actions"><Link href="/contact">Meet us where you are <IconArrowUpRight size={18} stroke={1.7} /></Link><a href="#our-belief">What we believe <IconArrowDown size={16} stroke={1.7} /></a></div>
            </motion.div>
            <motion.div className="about-hero-note" initial={reduceMotion ? false : { opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .65, delay: .12 }}>
              <span className="about-note-index">A NOTE ON HOW WE WORK <i>01 / 03</i></span>
              <div className="about-note-graphic" aria-hidden="true"><span className="about-note-ring about-note-ring-outer" /><span className="about-note-ring about-note-ring-inner" /><span className="about-note-node" /><span className="about-note-center">FIRST<br />THINGS<br /><b>FIRST</b></span></div>
              <p>We don’t start by asking how much we can build. We start by asking what deserves to exist.</p>
              <span className="about-note-signoff">THE CLOUDTACH APPROACH</span>
            </motion.div>
          </div>

        </div>
      </section>

      <section id="our-belief" className="about-belief" aria-labelledby="about-belief-title">
        <div className="about-belief-inner">
          <div className="about-belief-heading">
            <span className="about-section-kicker"><span /> WHAT WE BELIEVE</span>
            <h2 id="about-belief-title">The best build<br />begins <em>before code.</em></h2>
          </div>
          <div className="about-belief-copy"><p>When something important is still unclear, adding more features rarely makes it clearer. The useful work is finding the real need, deciding what a first version must prove, and building only as far as that answer takes us.</p><p>That’s the part we care about most: helping good ideas become focused products people can use, learn from, and grow with.</p></div>
        </div>
      </section>

      <section className="about-principles" aria-labelledby="about-principles-title">
        <div className="about-principles-inner">
          <div className="about-principles-head"><div><span className="about-section-kicker"><span /> HOW WE SHOW UP</span><h2 id="about-principles-title">A good partner<br /><em>changes the work.</em></h2></div><p>Technology matters. So does the way you get there. These principles guide the decisions we make with you along the way.</p></div>
          <div className="about-principles-list">{principles.map(({ icon: Icon, ...principle }, index) => <motion.article key={principle.n} className="about-principle" initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .4, delay: index * .07 }}><span className="about-principle-number">{principle.n}</span><Icon className="about-principle-icon" size={24} stroke={1.4} aria-hidden="true" /><h3>{principle.title}</h3><p>{principle.body}</p><span className="about-principle-line" /></motion.article>)}</div>
          <div className="about-principles-foot"><span>LESS GUESSWORK. MORE INTENT.</span><span>01—03</span></div>
        </div>
      </section>

      <Reviews />
      <CallToAction2 />
    </div>
  );
}
