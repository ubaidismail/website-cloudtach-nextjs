"use client";

import Image from "next/image";
import CriptoItaliano from "/public/images/clients/logo1.png";
import PHH from "/public/images/clients/logo3.webp";
import Gladeo from "/public/images/clients/logo4.png";
import DSDT from "/public/images/clients/logo5.png";
// import ART from "/public/images/clients/logo7.avif";
import Bilyst from "/public/images/clients/logo8.svg";
import RPT from "/public/images/clients/logo9.png";
import { Autoplay, FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const partners = [
  { src: Gladeo, name: "Gladeo" },
  { src: CriptoItaliano, name: "Criptovalute Gruppo Italiano" },
  { src: DSDT, name: "DSDT" },
  { src: PHH, name: "Pet Health Harbour" },
  { src: Bilyst, name: "Buylyst" },
  { src: RPT, name: "Royal Pickups" },
];

export default function OurClients() {
  return (
    <section className="partner-proof" aria-labelledby="partner-proof-title">
      <div className="partner-proof-inner">
        <div className="partner-proof-heading">
          <h2 id="partner-proof-title">Different starting points.<br /><span>One goal: move forward.</span></h2>
          <p className="partner-proof-intro">We work alongside teams turning ambitious ideas into useful products, platforms, and experiences.</p>
        </div>
        <div className="partner-logo-track" aria-label="Selected client and partner organizations">
          <Swiper
            modules={[Autoplay, FreeMode]}
            slidesPerView="auto"
            spaceBetween={34}
            loop
            allowTouchMove
            freeMode={{ enabled: true, momentum: false }}
            speed={6500}
            autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: true }}
            className="partner-logo-swiper"
          >
            {[...partners, ...partners].map(({ src, name }, index) => (
              <SwiperSlide key={`${name}-${index}`}>
                <div className="partner-logo">
                  <Image src={src} width={138} height={48} alt={index < partners.length ? name : ""} aria-hidden={index >= partners.length} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="partner-proof-foot"><span>STRATEGY, ENGINEERING, AND AI—IN SERVICE OF THE IDEA.</span></div>
      </div>
    </section>
  );
}
