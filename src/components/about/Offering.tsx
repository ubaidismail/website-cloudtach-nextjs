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
                        <div className="column-1 w-[50%]">
                            <h3 className="text-[32px] text-dark roboto-bold mb-[20px]">Product Development</h3>
                            <p className="text-dark roboto-regular">We specialize in end-to-end product development, combining agile methodologies, user-centric design, and scalable architecture to bring ideas to life. Whether it’s a disruptive startup app or an enterprise-grade platform.</p>
                            <div className="more-defined mt-10">
                                <ul>
                                    <li> <span className="flex items-center gap-2"> <span className="text-[22px] font-bold lexend-giga">SaaS Development</span></span>
                                        <p className="text-dark roboto-regular ml-6">We craft cloud-native SaaS platforms with subscription-ready architecture< br /> multi-tenant capabilities, and solid security.</p>
                                    </li>
                                    <li className="mt-2"> <span className="flex items-center gap-2">  <span className="text-[22px] font-bold lexend-giga">Analytics Dashboard</span></span>
                                        <p className="text-dark roboto-regular ml-6">Transform raw data into actionable insights. We design intuitive <br /> analytics dashboardsthat turn complex metrics into clear, visual stories.</p>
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
                            <h3 className="text-[32px] text-dark roboto-bold mb-[20px]">Web Design & Development</h3>
                            <p className="text-dark roboto-regular">Your website is more than just a digital presence – it’s your brand’s first impression, your 24/7 salesperson, and your gateway to growth. We specialize in custom web design and development that blends stunning visuals with seamless functionality.</p>
                            <div className="more-defined mt-10">
                                <ul>
                                    <li> <span className="flex items-center gap-2"> <span className="text-[22px] font-bold lexend-giga">CMS Development</span></span>
                                        <p className="text-dark roboto-regular ml-6">We build scalable, easy-to-manage solutions that streamline <br /> content updates and enhance performance</p>
                                    </li>
                                    <li className="mt-2"> <span className="flex items-center gap-2">  <span className="text-[22px] font-bold lexend-giga">E-commerce Development</span></span>
                                        <p className="text-dark roboto-regular ml-6">From Shopify and WooCommerce to custom-built solutions, <br /> we create stores that engage customers and drive conversions.</p>
                                    </li>
                                    <li className="mt-2"> <span className="flex items-center gap-2">  <span className="text-[22px] font-bold lexend-giga">WordPress Development</span></span>
                                        <p className="text-dark roboto-regular ml-6"> We develop SEO-friendly, responsive, and high-performance WordPress solutions tailored to your brand.</p>
                                    </li>
                                    <li className="mt-2"> <span className="flex items-center gap-2">  <span className="text-[22px] font-bold lexend-giga">UI/UX Design</span></span>
                                        <p className="text-dark roboto-regular ml-6">We craft visually stunning, intuitive, and user-centric designs that enhance engagement and improve user experience.</p>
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
                            <h3 className="text-[32px] text-dark roboto-bold mb-[20px]">Mobile App Development</h3>
                            <p className="text-dark roboto-regular">Turn your ideas into powerful, high-performance mobile apps that captivate users and drive results. Whether it’s iOS, Android, or cross-platform, we build apps that are fast, intuitive, and built to scale.</p>
                            <div className="more-defined mt-10">
                                <ul>
                                    <li> <span className="flex items-center gap-2"> <span className="text-[22px] font-bold lexend-giga">iOS Development</span></span>
                                        <p className="text-dark roboto-regular ml-6">Creating sleek, high-quality iOS apps that deliver a flawless experience on iPhones & iPads. From Swift to Flutter, we build App Store-ready apps that stand out in performance and design.</p>
                                    </li>
                                    <li className="mt-2"> <span className="flex items-center gap-2">  <span className="text-[22px] font-bold lexend-giga">Android Development</span></span>
                                        <p className="text-dark roboto-regular ml-6">Dominate the Google Play Store with feature-rich Android apps that are fast, secure, and optimized for every device.</p>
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

                    <div className="list-inner mt-10  flex justify-between items-center border rounded-[20px] pl-[60px] border-solid border-dark py-[40px] ">
                        {/* 2 columns of services */}
                        <div className="column-1 w-[50%]">
                            <h3 className="text-[32px] text-dark roboto-bold mb-[20px]">Marketing & SEO</h3>
                            <p className="text-dark roboto-regular">Drive more traffic and maximize conversions with our strategic marketing and SEO solutions. We help businesses increase visibility, engage the right audience, and turn visitors into loyal customers through data-driven strategies and targeted campaigns.</p>
                            <div className="more-defined mt-10">
                                <ul>
                                    <li> <span className="flex items-center gap-2"> <span className="text-[22px] font-bold lexend-giga">SEO/SEM</span></span>
                                        <p className="text-dark roboto-regular ml-6">Rank higher and get discovered faster with our SEO & SEM expertise. From keyword research and technical SEO to paid search campaigns.</p>
                                    </li>
                                    <li className="mt-2"> <span className="flex items-center gap-2"> <span className="text-[22px] font-bold lexend-giga">Social Media Marketing</span></span>
                                        <p className="text-dark roboto-regular ml-6">Grow your brand and build lasting relationships with social media marketing. We create engaging content, targeted ads, and data-driven strategies to enhance your brand’s presence on platforms like Facebook, Instagram, LinkedIn, and more.</p>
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
                                <iframe src="https://lottie.host/embed/d6e06b9c-60a6-46fb-8101-53e3629766a2/KYJmtVrPsq.lottie"></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    )
}
