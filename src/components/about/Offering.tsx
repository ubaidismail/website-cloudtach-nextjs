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
                    <h2 className="text-[32px] text-center xl:text-[62px] xl:text-[62px] lg:text-left xl:text-left mt-[70px] font-bold text-dark lexend-giga">What We Deliver</h2>

                    <p className="text-xl text-dark roboto-regular mb-[20px] px-[5px]">
                        We don't just write code - we solve business problems. Every solution we build is designed to drive growth, <br/>
                         reduce costs, and give you peace of mind.</p>
                </div>
                {/* 2 rows of services */}

                <div className="services-list">
    <div className="list-inner flex justify-between items-center border rounded-[20px] pl-[60px] border-solid border-dark py-[40px] ">
        {/* 2 columns of services */}
        <div className="column-1 w-[60%]">
            <h3 className="text-[32px] text-dark font-bold lexend-giga mb-[20px]">Custom Software</h3>
            <p className="text-dark roboto-regular">Stop throwing money at software that doesn't deliver. We build solutions that solve real problems, integrate seamlessly with your workflow, and actually make your business more efficient.</p>
            <div className="more-defined mt-10">
                <ul>
                    <li> <span className="flex items-center gap-2"> <span className="text-[22px] font-bold lexend-giga">Web Applications</span></span>
                        <p className="text-dark roboto-regular ml-6">Not just pretty websites — revenue-generating machines that <br /> turn visitors into customers and keep them coming back.</p>
                    </li>
                    <li className="mt-2"> <span className="flex items-center gap-2">  <span className="text-[22px] font-bold lexend-giga">Enterprise Systems That Scale</span></span>
                        <p className="text-dark roboto-regular ml-6">Replace chaos with clarity. Streamline operations, eliminate <br /> bottlenecks, and build systems that grow with your business.</p>
                    </li>
                    <li className="mt-2"> <span className="flex items-center gap-2">  <span className="text-[22px] font-bold lexend-giga">APIs That Connect Everything</span></span>
                        <p className="text-dark roboto-regular ml-6">Break down data silos and create seamless workflows <br /> that save time and reduce errors across your entire organization.</p>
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
            <h3 className="text-[32px] text-dark font-bold lexend-giga mb-[20px]">SaaS Products</h3>
            <p className="text-dark roboto-regular">Turn your idea into a recurring revenue machine. We build SaaS platforms that customers love, investors want, and competitors fear. From MVP to enterprise, we've got you covered.</p>
            <div className="more-defined mt-10">
                <ul>
                    <li> <span className="flex items-center gap-2"> <span className="text-[22px] font-bold lexend-giga">Multi-Tenant Architecture</span></span>
                        <p className="text-dark roboto-regular ml-6">Serve thousands of customers securely while keeping costs low <br /> and performance high. Scale without breaking a sweat.</p>
                    </li>
                    <li className="mt-2"> <span className="flex items-center gap-2">  <span className="text-[22px] font-bold lexend-giga">Subscription Management</span></span>
                        <p className="text-dark roboto-regular ml-6">Automate billing, reduce churn, and maximize lifetime value <br /> with smart subscription systems that work while you sleep.</p>
                    </li>
                    <li className="mt-2"> <span className="flex items-center gap-2">  <span className="text-[22px] font-bold lexend-giga">Analytics That Drive Decisions</span></span>
                        <p className="text-dark roboto-regular ml-6">Turn data into dollars with insights that help you optimize <br /> pricing, features, and customer experience.</p>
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
            <h3 className="text-[32px] text-dark font-bold lexend-giga mb-[20px]">Mobile Apps</h3>
            <p className="text-dark roboto-regular">In a world where attention is currency, we build mobile experiences that capture and keep it. Whether native or cross-platform, your app will be fast, intuitive, and impossible to ignore.</p>
            <div className="more-defined mt-10">
                <ul>
                    <li> <span className="flex items-center gap-2"> <span className="text-[22px] font-bold lexend-giga">Native iOS Development</span></span>
                        <p className="text-dark roboto-regular ml-6">Apps that feel like they belong on Apple devices — smooth, <br /> intuitive, and built to Apple's exacting standards.</p>
                    </li>
                    <li className="mt-2"> <span className="flex items-center gap-2">  <span className="text-[22px] font-bold lexend-giga">Native Android Development</span></span>
                        <p className="text-dark roboto-regular ml-6">Android apps that work flawlessly across every device, <br /> from budget phones to premium tablets.</p>
                    </li>
                    <li className="mt-2"> <span className="flex items-center gap-2">  <span className="text-[22px] font-bold lexend-giga">Cross-Platform Solutions</span></span>
                        <p className="text-dark roboto-regular ml-6">Reach more users with less code. Build once, deploy everywhere <br /> without sacrificing performance or user experience.</p>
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
