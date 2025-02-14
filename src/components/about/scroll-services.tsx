"use client";
import React from "react";
import { StickyScroll } from "../ui/sticky-scroll-reveal";
import Image from "next/image";

const content = [
  {
    title: "Web Design & Development",
    description: "We design and develop websites that are both functional and aesthetically pleasing. We use the latest technologies and best practices to ensure that your website is fast, secure, and easy to use.",
    content: (
      <iframe src="https://lottie.host/embed/5ae65bb2-922e-4ba6-a355-4593c8140985/6TOqvecKDw.lottie"></iframe>
    ),
  },
  {
    title: "Mobile App Development",
    description:
      "We develop mobile apps that are both functional and aesthetically pleasing. We use the latest technologies and best practices to ensure that your app is fast, secure, and easy to use.",
    content: (
      <iframe src="https://lottie.host/embed/2f0a4be9-ef78-448c-a51e-b2ca0d4b4bd0/ScpMy21sNv.lottie"></iframe>
    ),
  },
  {
    title: "UI/UX Design",
    description:
      "We design user interfaces that are both functional and aesthetically pleasing. We use the latest technologies and best practices to ensure that your app is fast, secure, and easy to use.",
    content: (
      <iframe src="https://lottie.host/embed/080412a7-348e-45c9-8545-58fa766d6328/BFYT4tqPJp.lottie"></iframe>
    ),
  },
  {
    title: "Marketing & SEO",
    description:
      "We help you get more traffic to your website and increase your online presence. We use the latest technologies and best practices to ensure that your website is fast, secure, and easy to use.",
    content: (
      <iframe src="https://lottie.host/embed/d6e06b9c-60a6-46fb-8101-53e3629766a2/KYJmtVrPsq.lottie"></iframe>
    ),
  },
];
export function StickyScrollRevealDemo() {
  return (
    <div className="">
      <StickyScroll content={content} />
    </div>
  );
}
