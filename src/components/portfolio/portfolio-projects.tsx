'use client'
import React from 'react'
import Link from 'next/link';


export default function PortfolioProjects() {
    return (
        <section className='portfolio-project mt-[0]'>
            <div className='container mx-auto'>
                {/* <div className="grid grid-cols-2 items-center">
                <div className="project-img ml-[40px] mt-[30px]">
                    <Image src={MediaPopImg.src} alt="Portfolio" width={500}  height={500} />
                </div>
                <div className="project-content mt-4 mb-4">
                    <h3 className='text-[30px] lexend-giga text-bold'>Meddipop</h3>
                    <p>Meddipop. Is the administrative Support entity and all Clinical services.</p>

                    <ul className='ml-[20px]'>
                        <li className='flex items-center mt-[30px] mb-[5px]'><AiFillCheckCircle className='mr-[3px]' /> Conducted comprehensive research and planning.</li>
                        <li className='flex items-center mb-[5px]'><AiFillCheckCircle className='mr-[3px]' /> Designed a user-friendly and secure platform.</li>
                        <li className='flex items-center mb-[5px]'><AiFillCheckCircle className='mr-[3px]' /> Developed to a cloudbased and secure platform.</li>
                    </ul>

                    <Link href={'#'} className='px-10 mt-[30px] py-[10px] block bg-[#037dfd] text-white text-center w-[300px] border rounded-lg'>Request a Proposal</Link>

                </div>
            </div> */}
                <div className="request-btn m-auto">
                    <Link href={'#'} className='flex px-10 mt-[30px] py-[10px] inline-block bg-black text-white text-center w-[300px] border rounded-lg mx-auto'>Request Case Study <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
                    </svg>
                    </Link>
                </div>
            </div>
        </section>
    )
}
