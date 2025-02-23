"use client";
import React, { useEffect, useState } from "react";
import { ContainerScroll } from "../ui/container-scroll-animation";
import dynamic from "next/dynamic";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export function HeroScrollDemo() {
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    fetch("/lottie.json")
      .then((response) => response.json())
      .then((data) => setAnimationData(data));
  }, []);

  return (
    <div className="flex flex-col overflow-hidden video_of_portf">
      <ContainerScroll
        titleComponent={
          <>
            <h2 className="check_out_head text-4xl font-semibold text-black dark:text-black lexend-giga">
              Check Out Our <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none">
                Achievements
              </span>
            </h2>
          </>
        }
      >
        {animationData && <Lottie animationData={animationData} loop={true} />}
      </ContainerScroll>
    </div>
  );
}
