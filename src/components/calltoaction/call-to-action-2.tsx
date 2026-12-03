import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";

export default function CallToAction2() {
  return (
    <section className="closing-invitation" aria-labelledby="closing-title">
      <div className="closing-invitation-inner">
        <span className="closing-kicker main-head-before"> READY TO MOVE YOUR IDEA FORWARD?</span>
        <h2 id="closing-title">Let’s take it<br /><em>to market.</em></h2>
        <div className="closing-invitation-bottom">
          <p>Bring us the idea, the ambition, or the part you haven’t figured out yet. We’ll help you shape a practical path forward.</p>
          <Link href="/contact">Talk through your idea <IconArrowUpRight size={19} stroke={1.7} /></Link>
        </div>
        <span className="closing-mark" aria-hidden="true">C<span>.</span></span>
      </div>
    </section>
  );
}
