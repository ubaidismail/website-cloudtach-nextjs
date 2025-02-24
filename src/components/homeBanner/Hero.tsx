'use client'
import Link from "next/link";

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from "react";


export default function Hero() {
    // create a creative hero section with a background image and a text
    const img_useref  = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to(img_useref.current, {
        y:-50,
        scrollTrigger: {
          trigger: img_useref.current,
          start: 1, // Starts when element enters viewport
          end: -50, // Ends when element leaves viewport
          scrub: 2, // Smooth scrolling effect
        },
      });
  }, []);


    return (
        <section className="">
            <div className="hero-section-home flex flex-col  justify-center h-screen">
                <div className="container mx-auto text-center xl:text-left">

                    <div className="card word-run">
                        <div className="loader">
                            <p className="text-center text-[32px] xl:text-left  xl:text-[82px] mt-[0] font-bold text-black lexend-giga">We Make</p>
                            <div className="words text-center xl:text-left">
                                <span className="word">Products</span>
                                <span className="word">Websites</span>
                                <span className="word">Mobile Apps</span>
                                <span className="word">SaaS</span>
                                <span className="word">Products</span>
                            </div>
                        </div>
                    </div>

                    <p ref={img_useref} className="sm:block md:block lg:hidden xl:hidden text-xl text-black text-center xl:text-right mt-[30px] roboto-regular xl:w-[50%] ml-auto hero-banner-text bg-white rounded pr-[10px] pt-[10px] pb-[10px] bg-opacity-50	abt-para ">
                        From sleek Products that disrupt markets to Websites that captivate audiences, Mobile Apps that redefine user experiences, and SaaS platforms that scale with ambition – we engineer solutions that don’t just work, they dominate. Ready to build what’s next?

                    </p>
                    <Link href="/contact" className="hero-cta p-[3px] relative ml-[10px]  lg:inline-block xl:inline-block mt-[10px] text-center mx-auto justify-center ">
                        <div className="absolute inset-0 bg-[#fff] rounded-lg " />
                        <div className="btn-wrap px-8 flex items-center py-2  bg-[#000] rounded-[6px]  relative group transition duration-200 text-white hover:text-white hover:bg-[#3991ff]">
                            Discuss Now <svg className="w-[32px] h-[32px] text-black-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="m7 16 4-4-4-4m6 8 4-4-4-4" />
                            </svg>

                        </div>
                    </Link>
                    <p ref={img_useref} className="hidden sm:hidden md:hidden lg:block xl:block text-xl text-black text-center xl:text-right mt-[30px] roboto-regular xl:w-[50%] ml-auto hero-banner-text bg-white rounded pr-[10px] pt-[10px] pb-[10px]">
                        From sleek Products that disrupt markets to Websites that captivate audiences, Mobile Apps that redefine user experiences, and SaaS platforms that scale with ambition – we engineer solutions that don’t just work, they dominate. Ready to build what’s next?

                    </p>
                </div>
            </div>
            <div className="img-back  h-screen w-full bg-center bg-fixed" style={{backgroundColor:'#EEEEEE', backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 200 200'%3E%3Cdefs%3E%3ClinearGradient id='a' gradientUnits='userSpaceOnUse' x1='100' y1='33' x2='100' y2='-3'%3E%3Cstop offset='0' stop-color='%23000' stop-opacity='0'/%3E%3Cstop offset='1' stop-color='%23000' stop-opacity='1'/%3E%3C/linearGradient%3E%3ClinearGradient id='b' gradientUnits='userSpaceOnUse' x1='100' y1='135' x2='100' y2='97'%3E%3Cstop offset='0' stop-color='%23000' stop-opacity='0'/%3E%3Cstop offset='1' stop-color='%23000' stop-opacity='1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg fill='%23c6c6c6' fill-opacity='0.6'%3E%3Crect x='100' width='100' height='100'/%3E%3Crect y='100' width='100' height='100'/%3E%3C/g%3E%3Cg fill-opacity='0.5'%3E%3Cpolygon fill='url(%23a)' points='100 30 0 0 200 0'/%3E%3Cpolygon fill='url(%23b)' points='100 100 0 130 0 100 200 100 200 130'/%3E%3C/g%3E%3C/svg%3E")` }}></div>

        </section>
    );
}
