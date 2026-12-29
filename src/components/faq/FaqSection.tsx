"use client";

import { useState } from "react";
import { IconArrowUpRight, IconMinus, IconPlus } from "@tabler/icons-react";

const questions = [
  {
    question: "What does working with CloudTach on a project look like?",
    answer: [
      "Once we agree on requirements, we create a shared project tracker. For every feature, you’ll see the expected delivery date, development status, and relevant comments.",
      "You’ll receive a progress update every week. Every two weeks, we meet to review milestones, discuss your feedback, and agree on priorities. We track, prioritize, and address revision requests within the agreed scope.",
    ],
  },
  {
    question: "What if I need to add a new feature during development?",
    answer: [
      "You can request a feature at any stage. We’ll review what you need, check technical feasibility, and assess how the feature fits into the existing scope.",
      "If we need more detail, we’ll schedule a call. We’ll walk you through any changes to cost or timeline and get your agreement before we start building the feature.",
    ],
  },
  {
    question: "How do you deliver a project?",
    answer: [
      "Before handover, we check the product against the requirements and acceptance criteria we agreed on. Depending on the project, our quality assurance process includes functional, unit, integration, and regression testing.",
      "Once testing is complete and you’ve accepted the product, we hand over the full source code, relevant technical documentation, and deployment information. Then we formally close the project.",
    ],
  },
  {
    question: "Do you provide ongoing support after delivery?",
    answer: [
      "Yes. For 30 days after delivery, we fix bugs within the agreed project scope at no additional cost. The Growth plan extends this to 60 days and the Scale plan to 90.",
      "After that, you can choose a monthly maintenance and support plan to keep your application secure, stable, and up to date.",
    ],
  },
  {
    question: "What if something stops working after the complimentary support period?",
    answer: [
      "If something goes wrong after that period, we’ll assess the issue at no additional cost. Your maintenance agreement covers fixes, patches, or code updates according to its terms. For work outside that coverage, we’ll provide a separate fixed-price or hourly quote.",
      "To make your product reliable and easier to maintain over time, we use industry-standard technologies, actively maintained frameworks, and established development practices.",
    ],
  },
  {
    question: "Why choose CloudTach?",
    answer: [
      "We’ve helped clients across the US, Canada, the UK, and the Middle East build reliable software, guiding them from the first product decisions through delivery.",
      "As your product development partner, we ask what each feature needs to achieve. We challenge assumptions and refine requirements with you so the product serves your business goals.",
      "That might mean simplifying a feature, choosing a technology that can scale with demand, or deciding what can wait. We help you weigh those trade-offs and avoid unnecessary development costs.",
    ],
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-title">
      <div className="faq-inner">
        <div className="faq-heading">
          <span className="faq-kicker"><span /> WORKING WITH CLOUDTACH</span>
          <h2 id="faq-title">Before launch.<br /><em>And beyond.</em></h2>
          <p>What happens when priorities shift mid-build? Who handles a bug after launch? Here’s how we work with you from kickoff through support.</p>
          <a href="/contact" className="faq-contact-link">Ask us directly <IconArrowUpRight size={17} stroke={1.7} /></a>
        </div>
        <div className="faq-list">
          {questions.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <article className={`faq-item ${isOpen ? "is-open" : ""}`} key={item.question}>
                <button className="faq-question" type="button" aria-expanded={isOpen} aria-controls={`faq-answer-${index}`} onClick={() => setOpenIndex(isOpen ? null : index)}>
                  <span className="faq-number">0{index + 1}</span><span>{item.question}</span>
                  {isOpen ? <IconMinus size={19} stroke={1.5} aria-hidden="true" /> : <IconPlus size={19} stroke={1.5} aria-hidden="true" />}
                </button>
                <div id={`faq-answer-${index}`} className="faq-answer" hidden={!isOpen}>
                  {item.answer.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
