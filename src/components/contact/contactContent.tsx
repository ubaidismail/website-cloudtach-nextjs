import Link from "next/link";
import { IconArrowDownRight, IconArrowUpRight, IconBrandLinkedin, IconBrandWhatsapp, IconMail } from "@tabler/icons-react";

export default function ContactContent() {
  return (
    <div className="contact-copy">
      <span className="contact-kicker"><span /> START A CONVERSATION</span>
      <h1>Let’s get your<br />idea <em>moving.</em></h1>
      <p className="contact-lede">You don’t need a finished brief. Tell us what you’re trying to launch, what feels unclear, or where you’re stuck. We’ll help you find a useful next step.</p>

      <div className="contact-first-steps">
        <span className="contact-first-steps-label">A GOOD PLACE TO START</span>
        <div><IconArrowDownRight size={18} stroke={1.5} /><span>What are you hoping to make possible?</span></div>
        <div><IconArrowDownRight size={18} stroke={1.5} /><span>What do you know—and what’s still uncertain?</span></div>
        <div><IconArrowDownRight size={18} stroke={1.5} /><span>What would a useful first release change?</span></div>
      </div>

      <div className="contact-direct-options">
        <a href="mailto:info@cloudtach.com"><IconMail size={19} stroke={1.5} /><span><small>EMAIL US</small><b>info@cloudtach.com</b></span><IconArrowUpRight className="contact-option-arrow" size={16} stroke={1.5} /></a>
        <a href="https://wa.me/14065059474" target="_blank" rel="noreferrer"><IconBrandWhatsapp size={19} stroke={1.5} /><span><small>PREFER A QUICK MESSAGE?</small><b>Chat on WhatsApp</b></span><IconArrowUpRight className="contact-option-arrow" size={16} stroke={1.5} /></a>
      </div>

      <div className="contact-social-row"><span>FOLLOW THE STUDIO</span><a href="https://www.linkedin.com/company/cloud-tach/" target="_blank" rel="noreferrer" aria-label="CloudTach on LinkedIn"><IconBrandLinkedin size={16} stroke={1.6} /></a></div>
    </div>
  );
}
