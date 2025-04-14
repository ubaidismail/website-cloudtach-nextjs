"use client"
import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap';


export default function Banner() {

    const text_animaiton = useRef(null);

    useEffect(() => {
        
        gsap.to(text_animaiton.current, {
            y: -100,
            scrollTrigger: {
              trigger: text_animaiton.current,
              start: 1, 
              end: -50, 
              scrub: 2, 
            },
        });
      }, []);

    return (
        <div className='h-screen bg-contain bg-fixed bg-center' style={{ 
            backgroundColor: 'rgb(23 0 23 / 52%)',
            backgroundImage: 'url(https://4kwallpapers.com/images/walls/thumbs_3t/2903.png)',
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundBlendMode: 'overlay',
        }}>
            <div className='bluris pt-[300px] md:pt-[400px] lg:pt-[400px] xl:pt-[400px] pb-[40px]'>
                <div className="container mx-auto">
                    <div className='abt-hero-sec' ref={text_animaiton}>
                        <p className='w-[550px] text-white roboto-regular text-[18px]'>Our portfolio is a showcase of innovation, precision, and impact. From dynamic websites to powerful SaaS solutions, each project reflects our commitment to excellence. We blend creativity with cutting-edge technology to craft digital experiences that drive results. Explore our work and see how we turn ideas into reality</p>
                        <h1 className='text-[42px] text-white lexend-giga '>Showcase</h1>
                    </div>
                </div>
            </div>
        </div>
    )
}
