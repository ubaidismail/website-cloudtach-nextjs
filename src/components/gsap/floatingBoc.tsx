"use client"; // Ensure it runs only on the client side

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const RollingSvg = () => {
  const svgRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      let ctx = gsap.context(() => {
        gsap.to(svgRef.current, {
          x: -600, // Move down 500px
          ease: "none",
          scrollTrigger: {
            trigger: svgRef.current,
            start: "top center", // Starts moving when SVG enters viewport
            end: "bottom top", // Stops moving when SVG leaves viewport
            scrub: true, // Smooth scrolling animation
          },
        });
      });

      return () => ctx.revert(); // Clean up GSAP animations on unmount
    }
  }, []);

  return (
    <div className="flex flex-col items-end justify-center circle-anim absolute right-[-100px]">
      <svg
        ref={svgRef}
         xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 480" fill="#64FF82"><path d="M240 480a240 240 0 0 0 240-240L240 0A240 240 0 0 0 0 240l240 240Z"></path></svg>
    </div>
  );
};

export default RollingSvg;
