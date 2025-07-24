"use client"
import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap';


export default function Banner() {

    const text_animaiton = useRef(null);

    useEffect(() => {
        
        gsap.to(text_animaiton.current, {
            y: -50,
            scrollTrigger: {
              trigger: text_animaiton.current,
              start: 1, 
              end: -50, 
              scrub: 2, 
            },
        });
      }, []);

    return (
        <div style={{backgroundColor: '#3991ff'}}>
            <div className='bluris pt-[100px] xl:pt-[200px] pb-[40px]'>
                <div className="container mx-auto">
                    <div className='abt-hero-sec' ref={text_animaiton}>
                        {/* <p className='w-[550px] text-white roboto-regular text-[18px]'>Our portfolio is a showcase of innovation, precision, and impact. From dynamic websites to powerful SaaS solutions, each project reflects our commitment to excellence. We blend creativity with cutting-edge technology to craft digital experiences that drive results. Explore our work and see how we turn ideas into reality</p> */}
                        <h1 className='text-[42px] text-white lexend-giga '>Our Portfolio</h1>
                    </div>
                </div>
            </div>
        </div>
    )
}
