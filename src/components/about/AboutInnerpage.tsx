'use client';
import React, { useEffect, useRef } from 'react'
import ABTHERO from '../../../public/images/call-to.jpg'
import Reviews from '../clients/Reviews'
import CallToAction1 from '../calltoaction/call-to-action-1'
import CallToAction2 from '../calltoaction/call-to-action-2'

import { gsap } from 'gsap';


export default function AboutInnerpage() {
    const bgRef = useRef(null);
    const text_animaiton = useRef(null);

    useEffect(() => {
        gsap.to(bgRef.current, {
          backgroundPosition: '50% 60%',  // Smooth vertical movement
          duration: 4,
        //   rotate: 360,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',  // Easing for natural flow
          delay: 1,
        });
        
        gsap.to(text_animaiton.current, {
            y:-50,
            scrollTrigger: {
              trigger: text_animaiton.current,
              start: 1, // Starts when element enters viewport
              end: -50, // Ends when element leaves viewport
              scrub: 2, // Smooth scrolling effect
            },
        });
      }, []);

    return (
    <div>
      <div className='about-area h-screen'>
            <div className='bluris pt-[200px] md:pt-[400px] lg:pt-[400px] xl:pt-[300px] pb-[40px]'>
                <div className="container mx-auto">
                    <div className='abt-hero-sec' ref={text_animaiton}>
                        <p className='w-[550px] text-black roboto-regular text-[18px]'>
                            <b>Cloudtach</b> provides exceptional AI & tech solutions using cutting edge technologies that delivers results on time without compromising on quality. At <b>Cloudtach</b> we assist business of all sizes, from startups to Fortune 500 companies, across industries ranging from healthcare to finance and beyond. Our business is driven by a passion for innovation, a commitment to excellence, and a desire to make a positive impact on the world.
                        </p>
                        <h1 className='text-[42px] text-black lexend-giga '>More Than a <br /> Company—We're a Family</h1>
                    </div>
                </div>
            </div>
      </div>
      <div ref={bgRef}  className='bg-abt-heroImage' style={{backgroundColor: '#fff',backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 900'%3E%3Cdefs%3E%3ClinearGradient id='a' x1='0' x2='0' y1='1' y2='0'%3E%3Cstop offset='0' stop-color='%230FF'/%3E%3Cstop offset='1' stop-color='%23CF6'/%3E%3C/linearGradient%3E%3ClinearGradient id='b' x1='0' x2='0' y1='0' y2='1'%3E%3Cstop offset='0' stop-color='%23F00'/%3E%3Cstop offset='1' stop-color='%23FC0'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg fill='%23FFF' fill-opacity='0' stroke-miterlimit='10'%3E%3Cg stroke='url(%23a)' stroke-width='2'%3E%3Cpath transform='translate(0 0)' d='M1409 581 1450.35 511 1490 581z'/%3E%3Ccircle stroke-width='4' transform='rotate(0 800 450)' cx='500' cy='100' r='40'/%3E%3Cpath transform='translate(0 0)' d='M400.86 735.5h-83.73c0-23.12 18.74-41.87 41.87-41.87S400.86 712.38 400.86 735.5z'/%3E%3C/g%3E%3Cg stroke='url(%23b)' stroke-width='4'%3E%3Cpath transform='translate(0 0)' d='M149.8 345.2 118.4 389.8 149.8 434.4 181.2 389.8z'/%3E%3Crect stroke-width='8' transform='rotate(0 1089 759)' x='1039' y='709' width='100' height='100'/%3E%3Cpath transform='rotate(0 1400 132)' d='M1426.8 132.4 1405.7 168.8 1363.7 168.8 1342.7 132.4 1363.7 96 1405.7 96z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`}}>
        
      </div>
        <div className='about-area-2 bg-black pt-[100px] pb-[100px]'>

            <div className="container mx-auto">
                <div className='abt-hero-sec-2'>
                
                    <div className="grid grid-cols-1">
                        <div className="rows-1-abt">
                            <h3 className="text-[82px] font-bold text-white lexend-giga">Who We Are?</h3>
                            <div className="txt-area text-white roboto-regular text-[20px]">
                                <p className='mb-[20px] mt-[20px]'>Founded with a vision to revolutionize the tech industry, <b>Cloudtach</b> is more than just a software house. We are problem-solvers, innovators, and technology partners dedicated to delivering tailored solutions that meet your unique business needs.</p> 
                                <p>From website development to custom portals and SaaS solutions, we provide full-cycle software development services that blend creativity with technology. Whether you need a high-performance eCommerce platform, an AI-powered chatbot, or an enterprise-grade application, we turn ideas into reality.</p>
                            </div>

                            <h3 className="text-[82px] font-bold text-white lexend-giga">Our Team</h3>
                            <div className="txt-area text-white roboto-regular text-[20px]">
                                <p className='mb-[20px] mt-[20px]'>At <b>Cloudtach</b>, our strength lies in our people. We are a team of passionate developers, creative designers, and strategic thinkers, working together to craft innovative digital solutions. With expertise across multiple technologies and industries, we transform ideas into high-performance software that empowers businesses. Our team is driven by a shared passion for innovation, a commitment to excellence, and a desire to make a positive impact on the world.</p>

                                </div>
                        </div>
                        
                    </div>
                </div>
            </div>
        </div>

        <div className='abt-reviews mt-[50px]'>
            <Reviews/>
        </div>
        <div className="call-to-action-abt">
            <CallToAction1/>
        </div>
        <div className="call-to-action-abt">
            <CallToAction2/>
        </div>
        </div>
    );
  }
  
