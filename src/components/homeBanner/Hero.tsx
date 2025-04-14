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
                            Get in Touch <svg className="w-[32px] h-[32px] text-black-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="m7 16 4-4-4-4m6 8 4-4-4-4" />
                            </svg>

                        </div>
                    </Link>
                    <p ref={img_useref} className="hidden sm:hidden md:hidden lg:block xl:block text-xl text-black text-center xl:text-right mt-[30px] roboto-regular xl:w-[50%] ml-auto hero-banner-text bg-white rounded pr-[10px] pt-[10px] pb-[10px]">
                        From sleek Products that disrupt markets to Websites that captivate audiences, Mobile Apps that redefine user experiences, and SaaS platforms that scale with ambition – we engineer solutions that don’t just work, they dominate. Ready to build what’s next?

                    </p>
                </div>
            </div>
            
            <div className="img-back  h-screen w-full bg-center bg-fixed" > 

            <svg version="1.1" xmlns="http://svgjs.dev/svgjs" viewBox="0 0 800 800"><defs><linearGradient gradientTransform="rotate(45 0.5 0.5)" x1="50%" y1="0%" x2="50%" y2="100%" id="ppperspective-grad2"><stop stopColor="hsl(204, 90%, 53%)" stopOpacity="1" offset="0%"></stop><stop stopColor="hsl(204, 90%, 53%)" stopOpacity="0" offset="100%"></stop></linearGradient></defs><g fill="hsl(204, 90%, 53%)" shapeRendering="crispEdges"><polygon points="0,578 289,289 289,511 0,800" fill="url(#ppperspective-grad2)" opacity="0.45"></polygon><polygon points="0,800 289,511 511,511 222,800" fill="url(#ppperspective-grad2)" opacity="0.2"></polygon><rect width="222" height="222" x="289" y="289"></rect></g></svg>
  
  </div>

        </section>
    );
}
