'use client';
import Image from 'next/image';
import React from 'react'
// import DSDT from '../../../public/images/portfolio/DSDT.png';
import CRIPTO from '../../../public/images/portfolio/CRIPTO.png';
import JOB3 from '../../../public/images/portfolio/JOb3.png';
import PHH from '../../../public/images/portfolio/PHH.png';
import artdicacao from '../../../public/images/portfolio/artdicacao.png';
import MNT from '../../../public/images/portfolio/mnt-mock.png';

import Link from 'next/link';


export default function OurWork() {
    return (
        <section className='our-work-sec  lg:hidden xl:hidden  mt-[40px]'>
            <div className="sec-txt text-center">
                <h3 className='text-[32px] lg:xl:text-4xl font-semibold text-black dark:text-black lexend-giga'>Our Work</h3>
                <p className='roboto-regular mt-[10px]'>We helps you build solution orianted digital solution</p>
            </div>
            <div className="container mx-auto">
                <div className='work-card mt-[20px]'>
                    <div className='work-card-inner flex justify-between items-center flex-col pb-[20px]'>
                        <div className='work-card-back text-center pb-[20px]'>
                            <h4 className='text-[32px] lg:xl:text-4xl font-semibold text-black dark:text-black roboto-bold'>Career Portal</h4>
                            <p className='text-left md:text-center'>We partnered with DSDT College to develop a career portal that streamlines curriculum management while facilitating interaction between students and employers.</p>
                        </div>
                        <div className='work-card-front w-[90%] text-center block flex flex-col justify-center items-center'>
                            <Image src="/images/portfolio/DSDT.png" alt="DSDT" className='rounded-[20px]' width={400} height={400} />
                            <div className="request-btn m-auto">
                                <Link href={'https://calendly.com/ubaidismail/30min'} target='_blank' className='flex px-10 mt-[30px] py-[10px] inline-block bg-black text-white text-center w-[300px] border rounded-lg mx-auto'>Request Case Study <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
                                </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                    {/* 2 */}
                    <div className='work-card-inner flex justify-between items-center flex-col pb-[20px]'>
                        <div className='work-card-back text-center pb-[20px]'>
                            <h4 className='text-[32px] lg:xl:text-4xl font-semibold text-black dark:text-black roboto-bold'>Crypto Community</h4>
                            <p className='text-left md:text-center'>We collaborated with Criptovalute Gruppo Italiano, a leading platform dedicated to cryptocurrency education, market news, and investment insights. Our goal was to create a seamless and engaging user experience, enabling crypto enthusiasts to stay updated with the latest trends, strategies, and market movements.</p>
                        </div>
                        <div className='work-card-front w-[90%] text-center block flex flex-col justify-center items-center'>
                            <Image src="/images/portfolio/CRIPTO.png" alt="CRIPTO" className='rounded-[20px]' width={400} height={400} />
                            
                            <div className="request-btn m-auto">
                                <Link href={'https://calendly.com/ubaidismail/30min'} target='_blank' className='flex px-10 mt-[30px] py-[10px] inline-block bg-black text-white text-center w-[300px] border rounded-lg mx-auto'>Request Case Study <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
                                </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                    {/* 3 */}
                    <div className='work-card-inner flex justify-between items-center flex-col pb-[20px]'>
                        <div className='work-card-back text-center pb-[20px]'>
                            <h4 className='text-[32px] lg:xl:text-4xl font-semibold text-black dark:text-black roboto-bold'>WEB3 Portal</h4>
                            <p className='text-left md:text-center'>This Portal helps Web3 professionals find their dream job in the right field. Discover 1,900+ remote Web3 Jobs around the world at companies working on blockchain, AI, smart contract, DeFi, NFT, crypto etc. Reach and hire 20,000+ remote workers in web3 space every month. Here you will find the best remote web3 job offers and the best candidates</p>
                        </div>
                        <div className='work-card-front w-[90%] text-center block flex flex-col justify-center items-center'>
                            <Image src="/images/portfolio/JOB3.png" alt="JOB3" className='rounded-[20px]' width={400} height={400} />
                            <div className="request-btn m-auto">
                                <Link href={'https://calendly.com/ubaidismail/30min'} target='_blank' className='flex px-10 mt-[30px] py-[10px] inline-block bg-black text-white text-center w-[300px] border rounded-lg mx-auto'>Request Case Study <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
                                </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                    {/* 4 */}
                    <div className='work-card-inner flex justify-between items-center flex-col pb-[20px]'>
                        <div className='work-card-back text-center pb-[20px]'>
                            <h4 className='text-[32px] lg:xl:text-4xl font-semibold text-black dark:text-black roboto-bold'>PET Portal</h4>
                            <p className='text-left md:text-center'>Our ongoing collaboration with Pet Health Harbour, a pet portal that helps pet owners to manage their pet's health and activities. The website offers a range of resources, including peer-reviewed articles authored by veterinarians, covering topics such as eye health, skin conditions, dental care, and aging in both dogs and cats. The website's founding veterinarians bring nearly 100 years of combined clinical expertise, ensuring that the information provided is both reliable and comprehensive.While some content is freely accessible, Pet Health Harbour offers subscription plans for unlimited access to all articles and resources. New users can register for a free trial to explore the platform's offerings.</p>
                        </div>
                        <div className='work-card-front w-[90%] text-center block flex flex-col justify-center items-center'>
                            <Image src="/images/portfolio/PHH.png" alt="PHH" className='rounded-[20px]' width={400} height={400} />
                            <div className="request-btn m-auto">
                                <Link href={'https://calendly.com/ubaidismail/30min'} target='_blank' className='flex px-10 mt-[30px] py-[10px] inline-block bg-black text-white text-center w-[300px] border rounded-lg mx-auto'>Request Case Study <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
                                </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                    {/* 5 */}
                    <div className='work-card-inner flex justify-between items-center flex-col pb-[20px]'>
                        <div className='work-card-back text-center pb-[20px]'>
                            <h4 className='text-[32px] lg:xl:text-4xl font-semibold text-black dark:text-black roboto-bold'>E-commerce Store </h4>
                            <p className='text-left md:text-center'>We partnered with Artdicacao, a luxury chocolate brand, to develop a sophisticated e-commerce platform that showcases their handcrafted chocolates while providing a seamless shopping experience. The website beautifully blends aesthetics with functionality, reflecting the premium quality of the brand.</p>
                        </div>
                        <div className='work-card-front w-[90%] text-center block flex flex-col justify-center items-center'>
                            <Image src="/images/portfolio/artdicacao.png" alt="artdicacao" className='rounded-[20px]' width={400} height={400} />
                            <div className="request-btn m-auto">
                                <Link href={'https://calendly.com/ubaidismail/30min'} target='_blank' className='flex px-10 mt-[30px] py-[10px] inline-block bg-black text-white text-center w-[300px] border rounded-lg mx-auto'>Request Case Study <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
                                </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                    {/* 6 */}
                    <div className='work-card-inner flex justify-between items-center flex-col pb-[20px]'>
                        <div className='work-card-back text-center pb-[20px]'>
                            <h4 className='text-[32px] lg:xl:text-4xl font-semibold text-black dark:text-black roboto-bold'>Ticket Booking App</h4>
                            <p className='text-left md:text-center'>We collaborated with MNT Tourism to develop a seamless tourism and travel booking platform that allows users to explore and book exclusive tours, activities, and experiences with ease. The website is designed to provide an intuitive and engaging experience for travelers looking for personalized adventures.</p>
                        </div>
                        <div className='work-card-front w-[90%] text-center block flex flex-col justify-center items-center'>
                        <Image src="/images/portfolio/mnt-mock.png" alt="MNT" className='rounded-[20px]' width={400} height={400} />

                            <div className="request-btn m-auto">
                                <Link href={'https://calendly.com/ubaidismail/30min'} target='_blank' className='flex px-10 mt-[30px] py-[10px] inline-block bg-black text-white text-center w-[300px] border rounded-lg mx-auto'>Request Case Study <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
                                </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    )
}
