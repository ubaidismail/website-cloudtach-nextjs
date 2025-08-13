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
import { Navigation, Pagination, Autoplay, FreeMode } from "swiper/modules";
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
    const logos = [ART, Gladeo, Job3, CriptoItaliano, DSDT, PLD, PHH, Bilyst, RPT];

    return (
        <section className='clients_section'>
            <div className="container mx-auto">
                <h3 className="text-[62px] mt-[10px] font-bold text-dark lexend-giga">Our Clients</h3>
                <p className="text-xl text-dark roboto-regular mb-[10px]">Companies we have worked with!</p>
            </div>
            {/* large deviecs logos */}
            <div className="hidden md:grid clients_section_desktop">
                <Swiper
                    modules={[Autoplay, FreeMode]}
                    slidesPerView="auto"
                    spaceBetween={30}
                    centeredSlides={true} // ADD THIS - essential for smooth infinite scroll
                    loop={true}
                    freeMode={{
                        enabled: true,
                        momentum: false, // CHANGE - prevent momentum after autoplay
                    }}
                    allowTouchMove={false}
                    speed={3000} // CHANGE - reduce from 20000 for smoother performance
                    autoplay={{
                        delay: 0,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: false, // ADD THIS - prevent pause on hover
                    }}
                    className="my-6 "
                >
                    {/* CHANGE - triple the logos for seamless infinite loop */}
                    {[...logos, ...logos, ...logos].map((logo, i) => (
                        <SwiperSlide key={i} style={{ width: "250px" }}>
                            <Image src={logo} width={250} height={100} alt={`Logo ${(i % logos.length) + 1}`} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* Swiper Slider for small devices */}
            <div className="container mx-auto">
                <div className="md:hidden">
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        spaceBetween={10}
                        slidesPerView={1}
                        loop={true}
                        navigation={false}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        pagination={{
                            // clickable: true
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