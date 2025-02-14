'use client'
import React from "react";
import Link from "next/link";

export default function CallToAction2() {
    return (
        <section className="call-to-action-1 mt-[100px] bg-fixed bg-black" style={{backgroundColor:'#EEEEEE', backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 200 200'%3E%3Cdefs%3E%3ClinearGradient id='a' gradientUnits='userSpaceOnUse' x1='100' y1='33' x2='100' y2='-3'%3E%3Cstop offset='0' stop-color='%23000' stop-opacity='0'/%3E%3Cstop offset='1' stop-color='%23000' stop-opacity='1'/%3E%3C/linearGradient%3E%3ClinearGradient id='b' gradientUnits='userSpaceOnUse' x1='100' y1='135' x2='100' y2='97'%3E%3Cstop offset='0' stop-color='%23000' stop-opacity='0'/%3E%3Cstop offset='1' stop-color='%23000' stop-opacity='1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg fill='%23c6c6c6' fill-opacity='0.6'%3E%3Crect x='100' width='100' height='100'/%3E%3Crect y='100' width='100' height='100'/%3E%3C/g%3E%3Cg fill-opacity='0.5'%3E%3Cpolygon fill='url(%23a)' points='100 30 0 0 200 0'/%3E%3Cpolygon fill='url(%23b)' points='100 100 0 130 0 100 200 100 200 130'/%3E%3C/g%3E%3C/svg%3E")` }}>
            {/* <div className="container mx-auto"> */}
                <div className="inner-call-to" >
                    <div className="content-call-to p-[30px] text-center py-[100px]">
                        <h3 className="text-[62px] mt-[0] font-bold text-black lexend-giga">Want to launch? </h3>
                        <Link href="/contact" className="p-[3px] relative ml-[10px] inline-block mt-[10px]">
                        <div className="absolute inset-0 bg-[#fff] rounded-lg" />
                        <div className="px-8 py-2  bg-[#fff] rounded-[6px]  relative group transition duration-200 text-black hover:bg-[#fff]">
                            Try It Risk-Free
                        </div>
                        </Link>
                    </div>
                </div>
            {/* </div> */}
        </section>
    )
}