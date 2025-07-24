"use-client"
import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap';


export default function Banner() {
    const text_animaiton = useRef(null);

    useEffect(() => {
        
        gsap.to(text_animaiton.current, {
            y:-50,
            scrollTrigger: {
              trigger: text_animaiton.current,
              start: 1, 
              end: -50, 
              scrub: 2, 
            },
        });
      }, []);
    return (
        <div className='about-area solution-banner bg-cover bg-fixed bg-center' style={{backgroundColor: '#3991ff'}}>
            
            <div className='bluris pt-[100px] xl:pt-[200px] pb-[40px]'>
                <div className="container mx-auto">
                    <div className='abt-hero-sec' ref={text_animaiton}>
                        <p className='w-[550px] text-white roboto-regular text-[18px]'>
                            {/* We turn ideas into digital experiences that inspire, engage, and drive results. From crafting visually stunning websites to building powerful business portals and scalable SaaS solutions, we bring innovation to every line of code. Whether you're launching a brand, streamlining operations, or redefining user experiences, our expertise transforms your vision into reality. Let’s build something extraordinary together! */}
                        </p>
                        <h1 className='text-[42px] text-white lexend-giga '>Our Solutions</h1>
                    </div>
                </div>
            </div>
        </div>
    )
}
