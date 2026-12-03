"use client";

import { motion, useReducedMotion } from "motion/react";
import { IconQuote } from "@tabler/icons-react";

const reviews = [
  {
    quote: "We had the pleasure of working with Cloudtach on the development of job3net.com, a platform connecting web3 job seekers with employers. Throughout the project, Cloudtach consistently demonstrated exceptional technical skills. Their ability to solve complex problems, coupled with their dedication and proactive approach, made a significant impact on the success of our project.",
    name: "Andrei",
    role: "CEO & Founder",
  },
  {
    quote: "Cloudtach developed the platform ahead of schedule and met all of the client's requirements. The team communicated via virtual meetings, emails, and messaging apps. We were impressed with the team's ability to address issues quickly and respond promptly.",
    name: "Cody Barnhart",
    role: "Regional Director",
  },
  {
    quote: "Cloudtach was exceptionally well equipped to deliver this difficult task. They not only solved the issue but also gave us more than expected. Team always gives his best. Code quality and work ethics are top notch. Will hire them again.",
    name: "Arjun M",
    role: "CEO, Digitam Design",
  },
  {
    quote: "I worked with Cloudtach, and they have awesome software developers. Their technical skills are outstanding, and they're great at problem-solving. We teamed up on many projects, and their contributions were key. I totally recommend Cloudtach for their excellent work and commitment.",
    name: "Aftab Ahmed",
    role: "Data Aesthetics",
  },
  {
    quote: "The project was completed promptly with great attention to detail and professionalism. The efficiency and quality of work exceeded expectations, making the entire process smooth and hassle-free.",
    name: "Leith Siouffi",
    role: "Set",
  },
  {
    quote: "One of the easiest people to work with and exceeded all expectations! I would refer him to anyone confidently!",
    name: "Tanya",
    role: "Space To Scale",
  },
];

function QuoteCard({ review, featured = false, index }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.figure
      className={`proof-quote ${featured ? "proof-quote-featured" : ""}`}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: .18 }}
      transition={{ duration: .45, delay: Math.min(index * .06, .24) }}
    >
      <IconQuote className="proof-quote-mark" size={featured ? 31 : 24} stroke={1.5} aria-hidden="true" />
      <blockquote>{review.quote}</blockquote>
      <figcaption><span className="proof-avatar" aria-hidden="true">{review.name.slice(0, 1)}</span><span><strong>{review.name}</strong><small>{review.role}</small></span></figcaption>
    </motion.figure>
  );
}

export default function Reviews() {
  return (
    <section className="proof-reviews" aria-labelledby="reviews-title">
      <div className="proof-reviews-inner">
        <div className="proof-reviews-heading">
          <span className="proof-reviews-kicker main-head-before"><span /> IDEAS MOVE THROUGH PEOPLE</span>
          <h2 id="reviews-title">From first conversation<br /><span>to real product.</span></h2>
          <p>Good delivery takes more than strong engineering. It takes a team that listens, solves problems openly, and keeps the work moving toward launch.</p>
        </div>
        <div className="proof-reviews-featured">
          <QuoteCard review={reviews[0]} featured index={0} />
          <div className="proof-reviews-side">
            <QuoteCard review={reviews[1]} index={1} />
            <QuoteCard review={reviews[2]} index={2} />
          </div>
        </div>
        <div className="proof-reviews-more">
          {reviews.slice(3).map((review, index) => <QuoteCard key={review.name} review={review} index={index + 3} />)}
        </div>
        <div className="proof-reviews-foot"><span>BUILT WITH PEOPLE, NOT JUST FOR THEM.</span><span>01—06</span></div>
      </div>
    </section>
  );
}
