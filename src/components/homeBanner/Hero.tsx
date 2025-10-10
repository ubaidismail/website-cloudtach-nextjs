'use client'
import Link from "next/link";

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from "react";
import TypewriterComponent from "../typeWriter/HeroTypeWriter";





export default function Hero() {
    // create a creative hero section with a background image and a text



    return (
        <section className="">
            <div className="hero-section-home flex flex-col justify-center md:h-screen sm:h-[70vh] h-[60vh]">
                <div className="container mx-auto text-center xl:text-left">

                   <TypewriterComponent />
                   
                    <Link href="https://calendly.com/ubaidismail/30min" target="_blank" className="hero-cta p-[3px] relative ml-[10px]  lg:inline-block xl:inline-block mt-[10px] text-center mx-auto justify-center ">
                        <div className="absolute inset-0 bg-[#fff] rounded-lg " />
                        <div className="roboto-regular btn-wrap px-8 flex items-center py-2  bg-[#3991ff] rounded-[6px]  relative group transition duration-200 text-white hover:text-white hover:bg-[#3991ff]">
                            Get Your Free Strategy Session  <svg className="w-6 h-6 -rotate-45 text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
                            </svg>

                        </div>
                    </Link>
                    
                    
                </div>
            </div>

            <div className="hidden md:block img-back  h-screen w-full bg-center bg-fixed " >
                <svg version="1.1" xmlns="http://svgjs.dev/svgjs" viewBox="0 0 800 800"><defs><linearGradient gradientTransform="rotate(45 0.5 0.5)" x1="50%" y1="0%" x2="50%" y2="100%" id="ppperspective-grad2"><stop stopColor="hsl(204, 90%, 53%)" stopOpacity="1" offset="0%"></stop><stop stopColor="hsl(204, 90%, 53%)" stopOpacity="0" offset="100%"></stop></linearGradient></defs><g fill="hsl(204, 90%, 53%)" shapeRendering="crispEdges"><polygon points="0,578 289,289 289,511 0,800" fill="url(#ppperspective-grad2)" opacity="0.45"></polygon><polygon points="0,800 289,511 511,511 222,800" fill="url(#ppperspective-grad2)" opacity="0.2"></polygon><rect width="222" height="222" x="289" y="289"></rect></g></svg>
            </div>

        </section>
    );
}
