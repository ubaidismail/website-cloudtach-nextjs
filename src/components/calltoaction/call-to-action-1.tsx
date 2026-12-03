"use client";

import { motion, useReducedMotion } from "motion/react";
import { IconArrowDownRight, IconCircleCheck } from "@tabler/icons-react";

const steps = [
  { number: "01", title: "Find the opportunity", text: "We get close to the user need and the business goal behind your idea." },
  { number: "02", title: "Shape the first release", text: "Together, we define the focused product that can create value and teach you what comes next." },
  { number: "03", title: "Build toward launch", text: "Strategy, design, software, and AI come together to take the product into the world." },
];

export default function CallToAction1() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="build-path" aria-labelledby="build-path-title">
      <div className="build-path-inner">
        <div className="build-path-heading">
          <span className="build-path-kicker main-head-before"><span /> A CLEARER PATH TO MARKET</span>
          <h2 id="build-path-title">Move from idea<br /><em>to market.</em></h2>
          <p>We connect the strategic choices to the hands-on build, so each stage moves the product closer to a useful launch.</p>
          <a href="#faq" className="build-path-link">Questions before launch <IconArrowDownRight size={18} stroke={1.7} /></a>
        </div>
        <div className="build-path-steps">
          {steps.map((step, index) => (
            <motion.article key={step.number} className="build-path-step"
              initial={reduceMotion ? false : { opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .25 }}
              transition={{ duration: .42, delay: index * .08 }}>
              <span className="build-path-step-number">{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.text}</p></div>
              <IconCircleCheck className="build-path-step-icon" size={19} stroke={1.4} aria-hidden="true" />
            </motion.article>
          ))}
          <div className="build-path-footnote"><span className="build-path-dot" /> Strategy to launch, with one team beside you.</div>
        </div>
      </div>
    </section>
  );
}
