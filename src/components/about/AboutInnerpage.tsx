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
      <div className='about-area'>
            <div className='bluris pt-[100px] xl:pt-[200px] pb-[40px]'>
                <div className="container mx-auto">
                    <div className='abt-hero-sec' ref={text_animaiton}>
                        <p className='w-[550px] text-black roboto-regular text-[18px]'>
                            {/* <b>Cloudtach</b> provides exceptional AI & tech solutions using cutting edge technologies that delivers results on time without compromising on quality. At <b>Cloudtach</b> we assist business of all sizes, from startups to Fortune 500 companies, across industries ranging from healthcare to finance and beyond. Our business is driven by a passion for innovation, a commitment to excellence, and a desire to make a positive impact on the world. */}
                        </p>
                        <h1 className='text-[42px] text-white lexend-giga '>More Than a <br /> Company—We're a Family</h1>
                    </div>
                </div>
            </div>
      </div>
      <div ref={bgRef}  className='bg-abt-heroImage' style={{backgroundColor: '#3991ff',}}>
        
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
  
