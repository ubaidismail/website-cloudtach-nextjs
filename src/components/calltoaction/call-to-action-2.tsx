'use client'
import React from "react";
import Link from "next/link";

export default function CallToAction2() {
    return (
        <section className="call-to-action-1 mt-[100px] bg-fixed bg-black" style={{backgroundColor:'#EEEEEE', background:'radial-gradient(#3b8eff, transparent)', }}>
            {/* <div className="container mx-auto"> */}
                <div className="inner-call-to" >
                    <div className="content-call-to  text-center py-[100px]">
                        <h3 className="text-[62px] mt-[0] font-bold text-black lexend-giga">Want to launch? </h3>
                        <Link href="/contact" className="p-[3px] relative ml-[10px] inline-block mt-[10px]">
                        <div className="absolute inset-0 bg-[#fff] rounded-lg" />
                        <div className="px-8 py-2  bg-[#fff] rounded-[6px] roboto-regular relative group transition duration-200 text-black hover:bg-[#fff]">
                            Leave a Message now!
                        </div>
                        </Link>
                    </div>
                </div>
            {/* </div> */}
        </section>
    )
}