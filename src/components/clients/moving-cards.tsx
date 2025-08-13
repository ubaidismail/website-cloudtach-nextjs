'use client';

import { HoverEffect } from "../ui/card-hover-effect";

export function CardHoverEffectDemo() {
  return (
    <div className="mx-auto md:px-8">
      <HoverEffect items={projects} />
    </div>
  );
}
export const projects = [
  {
    title: "CEO - Founder",
    name: 'Andrei',
    description:
      "We had the pleasure of working with Cloudtach on the development of job3net.com, a platform connecting web3 job seekers with employers. Throughout the project, Cloudtach consistently demonstrated exceptional technical skills. Their ability to solve complex problems, coupled with their dedication and proactive approach, made a significant impact on the success of our project.",
    link: "#",
  },
  {
    title: "Regional Director",
    name: 'Cody Barnhart',
    description:
      "Cloudtach developed the platform ahead of schedule and met all of the client's requirements. The team communicated via virtual meetings, emails, and messaging apps. We were impressed with the team's ability to address issues quickly and respond promptly.",
    link: "#",
  },
  {
    title: "CEO Digitam Design",
    name: 'Arjun M',
    description:
      "Cloudtach was exceptionally well equipped to deliver this difficult task. They not only solved the issue but also gave us more than expected. Team always gives his best. Code quality and work ethics are top notch. Will hire them again.",
    link: "#",
  },
  {
    title: "Data Aesthtics",
    name: 'Aftab Ahmed',
    description:
      "I worked with Cloudtach, and they have an awesome software Developers. Their technical skills are outstanding, and they're great at problem-solving. We teamed up on a many projects, and their contributions were key. I totally recommend cloudtach for their excellent work and commitment.",
    link: "#",
  },
  {
    title: "Set",
    name: 'Leith Siouffi',
    description:
      "The project were completed promptly with great attention to detail and professionalism. The efficiency and quality of work exceeded expectations, making the entire process smooth and hassle-free.",
    link: "#",
  },
  {
    title: "Space To Scale",
    name: 'Tanya',
    description:
      "One of the easiest people to work with and exceeded all expectations. I would refer him to anyone confidently!",
    link: "#",
  },
];

