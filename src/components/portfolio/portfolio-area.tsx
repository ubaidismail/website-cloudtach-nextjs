"use client";
import React from "react";
import { ContainerScroll } from "../ui/container-scroll-animation";
import Lottie from "lottie-react"
import animationData from "../../../public/lottie.json"; // Adjust the path accordingly


export function HeroScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden">
      <ContainerScroll
        titleComponent={
          <>
            <h2 className="text-4xl font-semibold text-black dark:text-black lexend-giga">
              Check Out Our <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none">
                Achievements
              </span>
            </h2>
          </>
        }
      >
        {/* <Image
          src={dsdtImage}
          alt="hero"
          height={720}
          width={1400}
          className="mx-auto rounded-2xl object-cover h-full object-left-top"
          draggable={false}
        /> */}
        <Lottie animationData={animationData} loop={true} />
            
      </ContainerScroll>
    </div>
  );
}
