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
            <div className="hero-section-home flex flex-col justify-center sm:h-[70vh] h-[60vh]">
                <div className="container mx-auto text-center xl:text-center">

                    <TypewriterComponent />

                    <Link href="https://calendly.com/ubaidismail/30min" target="_blank" className=" hero-cta p-[3px] relative ml-[10px]  lg:inline-block xl:inline-block mt-[10px] text-center mx-auto justify-center ">
                        
                        <div className="roboto-regular btn-wrap px-8 flex items-center py-2  bg-[#3991ff] rounded-[6px]  relative group transition duration-200 text-white hover:text-white hover:bg-[#3991ff]">
                            Lets talk!  <svg className="w-6 h-6 -rotate-45 text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
                            </svg>

                        </div>
                    </Link>


                </div>
            </div>

            
        </section>
    );
}
