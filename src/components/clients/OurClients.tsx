'use client'


import CriptoItaliano from "/public/images/clients/logo1.png";
import Job3 from "/public/images/clients/logo2.png";
import PHH from "/public/images/clients/logo3.webp";
import Gladeo from "/public/images/clients/logo4.png";
import DSDT from "/public/images/clients/logo5.png";
import RPT from "/public/images/clients/logo9.png";
import PLD from "/public/images/clients/logo6.png";
import ART from "/public/images/clients/logo7.avif";
import Bilyst from "/public/images/clients/logo8.svg";

import Image from 'next/image';
export default function OurClients() {
    return (
        <section className='clients_section'>
            <div className="container mx-auto">
                <h3 className="text-[62px] mt-[10px] font-bold text-dark lexend-giga">Our Clients</h3>
                <p className="text-xl text-dark roboto-regular mb-[10px]">Companies we have worked with!</p>
                <div className="h-[200px] grid grid-cols-5 gap-4 justify-center items-center">
                    <div><Image src={ART}  width={250} height={80}  alt="Image 1"/></div>
                    <div><Image src={Gladeo}  width={250} height={80}  alt="Image 2"/></div>
                    <div><Image src={Job3}  width={250} height={80}  alt="Image 3"/></div>
                    <div><Image src={CriptoItaliano}  width={250} height={80}  alt="Image 4"/></div>
                    <div><Image src={DSDT}  width={250} height={80}  alt="Image 5"/></div>
                </div>
                <div className=" grid grid-cols-4 gap-4 justify-center items-center">
                    <div><Image src={PLD}  width={250} height={100}  alt="Image 6"/></div>
                    <div><Image src={PHH}  width={250} height={100}  alt="Image 7"/></div>
                    <div><Image src={Bilyst}  width={250} height={100}  alt="Image 8"/></div>
                    <div><Image src={RPT}  width={250} height={100}  alt="Image 9"/></div>
                </div>
            </div>

        </section>
    )
}