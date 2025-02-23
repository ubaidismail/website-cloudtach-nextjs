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
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from 'next/image';
const images = [
    { src: ART, alt: "Image 1" },
    { src: Gladeo, alt: "Image 2" },
    { src: Job3, alt: "Image 3" },
    { src: CriptoItaliano, alt: "Image 4" },
    { src: DSDT, alt: "Image 5" },
    { src: PLD, alt: "Image 5" },
    { src: PHH, alt: "Image 5" },
    { src: Bilyst, alt: "Image 5" },
];
export default function OurClients() {
    return (
        <section className='clients_section'>
            <div className="container mx-auto">
                <h3 className="text-[62px] mt-[10px] font-bold text-dark lexend-giga">Our Clients</h3>
                <p className="text-xl text-dark roboto-regular mb-[10px]">Companies we have worked with!</p>
                {/* large deviecs logos */}
                <div className="hidden md:grid">
                <div className="h-auto xl:h-[200px] grid grid-cols-2 md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-5 gap-4 justify-center items-center">
                    <div><Image src={ART} width={250} height={80} alt="Image 1" /></div>
                    <div><Image src={Gladeo} width={250} height={80} alt="Image 2" /></div>
                    <div><Image src={Job3} width={250} height={80} alt="Image 3" /></div>
                    <div><Image src={CriptoItaliano} width={250} height={80} alt="Image 4" /></div>
                    <div className="flex justify-center col-span-2 sm:col-span-1">
                        <Image src={DSDT} width={250} height={80} alt="Image 5" /></div>
                </div>
                <div className=" grid  grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 gap-4 justify-center items-center">
                    <div><Image src={PLD} width={250} height={100} alt="Image 6" /></div>
                    <div><Image src={PHH} width={250} height={100} alt="Image 7" /></div>
                    <div><Image src={Bilyst} width={250} height={100} alt="Image 8" /></div>
                    <div><Image src={RPT} width={250} height={100} alt="Image 9" /></div>
                </div>
                </div>

                {/* Swiper Slider for small devices */}
                <div className="md:hidden">
                    <Swiper
                        modules={[Navigation, Pagination]}
                        spaceBetween={10}
                        slidesPerView={1}
                        loop={true}
                        navigation={false}
                        pagination={{
                            clickable: true
                        }}
                    >
                        {images.map((img, index) => (
                            <SwiperSlide key={index}>
                                <div className="flex justify-center">
                                    <Image src={img.src} width={200} height={80} alt={img.alt} />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>

        </section>
    )
}