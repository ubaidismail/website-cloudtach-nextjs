"use client";

import { useState } from "react";
import { IconArrowUpRight, IconMinus, IconPlus } from "@tabler/icons-react";

// Starter FAQ copy; replace these entries with the questions and answers you provide.
const questions = [
  { question: "What if we’re not sure what to build first?", answer: "That’s a good place to start. We’ll help you understand the problem, identify what matters most, and shape a practical first release before committing to a larger build." },
  { question: "Do you work with early-stage startups?", answer: "Yes. We work with founders at the beginning of a product journey and with teams improving an existing product. We’ll right-size the team and scope around the decision in front of you." },
  { question: "Can you join a project that’s already underway?", answer: "Yes. We can help assess what’s working, find the bottlenecks, and recommend the next step—whether that means continuing, simplifying, or rebuilding a specific part." },
  { question: "How do we get started?", answer: "Start with a conversation about your idea, your users, and what feels unclear. We’ll come back with an honest view of where we can help and what a sensible first step looks like." },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-title">
      <div className="faq-inner">
        <div className="faq-heading">
          <span className="faq-kicker"><span /> BEFORE YOUR NEXT MOVE</span>
          <h2 id="faq-title">Questions on<br /><em>the way to market.</em></h2>
          <p>From shaping the idea to planning a first release, here are a few things founders often want to know.</p>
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
                <div id={`faq-answer-${index}`} className="faq-answer" hidden={!isOpen}><p>{item.answer}</p></div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
