'use client'

import Link from "next/link";


export default function HomeAbout(props: any) {
    return (
        <section className="mb-10 abt-componenet">
            <svg className="wifi" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 480"><path d="M197.6 42.4 42.4 197.6a60 60 0 0 0 0 84.8l155.2 155.2a60 60 0 0 0 84.8 0l155.2-155.2a60 60 0 0 0 0-84.8L282.4 42.4a60 60 0 0 0-84.8 0Z" fill="#EDF6FF"></path></svg>
            {/* {
                props.showAnimaion === false ? '': <span className="abt_element"></span> 
            } */}
            <div className="container mx-auto">
                <div className="offer-txt-area">
                    <h2 className="text-[32px] text-center xl:text-[62px] xl:text-[62px] lg:text-left xl:text-left mt-[70px] font-bold text-dark lexend-giga">What We Offer</h2>

                    <p className="text-xl text-dark roboto-regular mb-[20px]">We provide comprehensive design & development services to enhance your product’s usability and visual appeal.</p>
                </div>
                {/* 2 rows of services */}

                <div className="services-list">
    <div className="list-inner flex justify-between items-center border rounded-[20px] pl-[60px] border-solid border-dark py-[40px] ">
        {/* 2 columns of services */}
        <div className="column-1 w-[60%]">
            <h3 className="text-[32px] text-dark font-bold lexend-giga mb-[20px]">Custom Software Development</h3>
            <p className="text-dark roboto-regular">We build scalable, high-performance software solutions tailored to your business needs. From web applications to enterprise systems, we deliver custom software that drives growth and efficiency.</p>
            <div className="more-defined mt-10">
                <ul>
                    <li> <span className="flex items-center gap-2"> <span className="text-[22px] font-bold lexend-giga">Web Applications</span></span>
                        <p className="text-dark roboto-regular ml-6">Custom web apps built with modern frameworks like React, Node.js, <br /> and scalable cloud architecture for optimal performance.</p>
                    </li>
                    <li className="mt-2"> <span className="flex items-center gap-2">  <span className="text-[22px] font-bold lexend-giga">Enterprise Software</span></span>
                        <p className="text-dark roboto-regular ml-6">Robust enterprise solutions that streamline operations, <br /> integrate with existing systems, and scale with your business.</p>
                    </li>
                    <li className="mt-2"> <span className="flex items-center gap-2">  <span className="text-[22px] font-bold lexend-giga">API Development</span></span>
                        <p className="text-dark roboto-regular ml-6">Secure, well-documented APIs that connect your systems <br /> and enable seamless data flow across platforms.</p>
                    </li>
                </ul>
            </div>
            <div className="goto-learnmore mt-10">
                <Link href="https://calendly.com/ubaidismail/30min" target="_blank" className="flex items-center gap-2 decoration-2 decoration-[#3991ff] underline underline-offset-4 text-dark roboto-bold">Learn More <svg className="w-6 h-6 text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
                </svg>
                </Link>
            </div>
        </div>
        <div className="column-2 w-[30%]">
            <div className="relative-service-img">
                <iframe src="https://lottie.host/embed/5ae65bb2-922e-4ba6-a355-4593c8140985/6TOqvecKDw.lottie"></iframe>
            </div>
        </div>
    </div>

    <div className="list-inner mt-10  flex justify-between items-center border rounded-[20px] pl-[60px] border-solid border-dark py-[40px] ">
        {/* 2 columns of services */}
        <div className="column-1 w-[50%]">
            <h3 className="text-[32px] text-dark font-bold lexend-giga mb-[20px]">SaaS Development</h3>
            <p className="text-dark roboto-regular">Launch your SaaS product with confidence. We build cloud-native platforms with subscription billing, multi-tenant architecture, and enterprise-grade security that scales from startup to enterprise.</p>
            <div className="more-defined mt-10">
                <ul>
                    <li> <span className="flex items-center gap-2"> <span className="text-[22px] font-bold lexend-giga">Multi-Tenant Architecture</span></span>
                        <p className="text-dark roboto-regular ml-6">Secure, scalable SaaS platforms that isolate customer data <br /> while maximizing resource efficiency and performance.</p>
                    </li>
                    <li className="mt-2"> <span className="flex items-center gap-2">  <span className="text-[22px] font-bold lexend-giga">Subscription Management</span></span>
                        <p className="text-dark roboto-regular ml-6">Built-in billing systems, payment processing, and subscription <br /> management to monetize your SaaS from day one.</p>
                    </li>
                    <li className="mt-2"> <span className="flex items-center gap-2">  <span className="text-[22px] font-bold lexend-giga">Analytics Dashboard</span></span>
                        <p className="text-dark roboto-regular ml-6">Transform raw data into actionable insights with intuitive <br /> analytics dashboards that drive business decisions.</p>
                    </li>
                </ul>
            </div>
            <div className="goto-learnmore mt-10">
                <Link href="https://calendly.com/ubaidismail/30min" target="_blank" className="flex items-center gap-2 decoration-2 decoration-[#3991ff] underline underline-offset-4 text-dark roboto-bold">Learn More <svg className="w-6 h-6 text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
                </svg>
                </Link>
            </div>
        </div>
        <div className="column-2 w-[30%]">
            <div className="relative-service-img">
                <iframe src="https://lottie.host/embed/5d4b7a74-e686-411c-a2af-58d91acf3e2e/vAODMHkda6.lottie"></iframe>
            </div>
        </div>
    </div>

    <div className="list-inner mt-10  flex justify-between items-center border rounded-[20px] pl-[60px] border-solid border-dark py-[40px] ">
        {/* 2 columns of services */}
        <div className="column-1 w-[50%]">
            <h3 className="text-[32px] text-dark font-bold lexend-giga mb-[20px]">Mobile App Development</h3>
            <p className="text-dark roboto-regular">Turn your ideas into powerful, high-performance mobile apps that captivate users and drive results. Whether it's iOS, Android, or cross-platform, we build apps that are fast, intuitive, and built to scale.</p>
            <div className="more-defined mt-10">
                <ul>
                    <li> <span className="flex items-center gap-2"> <span className="text-[22px] font-bold lexend-giga">Native iOS Development</span></span>
                        <p className="text-dark roboto-regular ml-6">Creating sleek, high-performance iOS apps using Swift that deliver <br /> a flawless experience on iPhones & iPads.</p>
                    </li>
                    <li className="mt-2"> <span className="flex items-center gap-2">  <span className="text-[22px] font-bold lexend-giga">Native Android Development</span></span>
                        <p className="text-dark roboto-regular ml-6">Feature-rich Android apps built with Kotlin that are fast, <br /> secure, and optimized for every device.</p>
                    </li>
                    <li className="mt-2"> <span className="flex items-center gap-2">  <span className="text-[22px] font-bold lexend-giga">Cross-Platform Apps</span></span>
                        <p className="text-dark roboto-regular ml-6">Build once, deploy everywhere with React Native or Flutter <br /> for cost-effective mobile solutions.</p>
                    </li>
                </ul>
            </div>
            <div className="goto-learnmore mt-10">
                <Link href="https://calendly.com/ubaidismail/30min" className="flex items-center gap-2 decoration-2 decoration-[#3991ff] underline underline-offset-4 text-dark roboto-bold">Learn More <svg className="w-6 h-6 text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
                </svg>
                </Link>
            </div>
        </div>
        <div className="column-2 w-[30%]">
            <div className="relative-service-img">
                <iframe src="https://lottie.host/embed/2f0a4be9-ef78-448c-a51e-b2ca0d4b4bd0/ScpMy21sNv.lottie"></iframe>
            </div>
        </div>
    </div>
</div>
            </div>

        </section>
    )
}
