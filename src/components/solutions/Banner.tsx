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
        <div className='about-area solution-banner h-screen bg-cover bg-fixed bg-center' style={{backgroundColor: '#000000',backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2000 1500'%3E%3Cdefs%3E%3Cpath fill='none' stroke-width='6.2' stroke-opacity='0.83' id='a' d='M0-478l-413.96 717h827.92L0-478l-413.96 717h827.92z'/%3E%3C/defs%3E%3Cg transform='scale(0.469)' style='transform-origin:center'%3E%3Cg transform='rotate(85.2 0 0)' style='transform-origin:center'%3E%3Cg transform='rotate(-81.6 0 0)' style='transform-origin:center'%3E%3Cg transform='translate(1000 750)'%3E%3Cuse stroke='%233991FF' href='%23a' transform='rotate(-40.8 0 0) scale(0.592)'/%3E%3Cuse stroke='%23338eff' href='%23a' transform='rotate(-35.7 0 0) scale(0.643)'/%3E%3Cuse stroke='%232e8bff' href='%23a' transform='rotate(-30.6 0 0) scale(0.694)'/%3E%3Cuse stroke='%232988ff' href='%23a' transform='rotate(-25.5 0 0) scale(0.745)'/%3E%3Cuse stroke='%232585ff' href='%23a' transform='rotate(-20.4 0 0) scale(0.796)'/%3E%3Cuse stroke='%232181ff' href='%23a' transform='rotate(-15.3 0 0) scale(0.847)'/%3E%3Cuse stroke='%231f7eff' href='%23a' transform='rotate(-10.2 0 0) scale(0.898)'/%3E%3Cuse stroke='%231e7aff' href='%23a' transform='rotate(-5.1 0 0) scale(0.949)'/%3E%3Cuse stroke='%231e77ff' href='%23a'/%3E%3Cuse stroke='%232073ff' href='%23a' transform='rotate(5.1 0 0) scale(1.051)'/%3E%3Cuse stroke='%23236fff' href='%23a' transform='rotate(10.2 0 0) scale(1.102)'/%3E%3Cuse stroke='%23276bff' href='%23a' transform='rotate(15.3 0 0) scale(1.153)'/%3E%3Cuse stroke='%232c67ff' href='%23a' transform='rotate(20.4 0 0) scale(1.204)'/%3E%3Cuse stroke='%233163ff' href='%23a' transform='rotate(25.5 0 0) scale(1.255)'/%3E%3Cuse stroke='%23375eff' href='%23a' transform='rotate(30.6 0 0) scale(1.306)'/%3E%3Cuse stroke='%233d59ff' href='%23a' transform='rotate(35.7 0 0) scale(1.357)'/%3E%3Cuse stroke='%234254ff' href='%23a' transform='rotate(40.8 0 0) scale(1.408)'/%3E%3Cuse stroke='%23484fff' href='%23a' transform='rotate(45.9 0 0) scale(1.459)'/%3E%3Cuse stroke='%234e49ff' href='%23a' transform='rotate(51 0 0) scale(1.51)'/%3E%3Cuse stroke='%235443ff' href='%23a' transform='rotate(56.1 0 0) scale(1.561)'/%3E%3Cuse stroke='%235a3cff' href='%23a' transform='rotate(61.2 0 0) scale(1.612)'/%3E%3Cuse stroke='%236034ff' href='%23a' transform='rotate(66.3 0 0) scale(1.663)'/%3E%3Cuse stroke='%23662aff' href='%23a' transform='rotate(71.4 0 0) scale(1.714)'/%3E%3Cuse stroke='%236b1dff' href='%23a' transform='rotate(76.5 0 0) scale(1.765)'/%3E%3Cuse stroke='%237106FF' href='%23a' transform='rotate(81.6 0 0) scale(1.816)'/%3E%3C/g%3E%3C/g%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`}}>
            
            <div className='bluris pt-[300px] md:pt-[400px] lg:pt-[400px] xl:pt-[400px] pb-[40px]'>
                <div className="container mx-auto">
                    <div className='abt-hero-sec' ref={text_animaiton}>
                        <p className='w-[550px] text-white roboto-regular text-[18px]'>
                            We turn ideas into digital experiences that inspire, engage, and drive results. From crafting visually stunning websites to building powerful business portals and scalable SaaS solutions, we bring innovation to every line of code. Whether you're launching a brand, streamlining operations, or redefining user experiences, our expertise transforms your vision into reality. Let’s build something extraordinary together!
                        </p>
                        <h1 className='text-[42px] text-white lexend-giga '>Our Services</h1>
                    </div>
                </div>
            </div>
        </div>
    )
}
