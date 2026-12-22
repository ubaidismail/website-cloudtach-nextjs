"use client";

import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import type { Article } from "@/lib/articles";
import ArticleCard from "./ArticleCard";

export default function ArticleSlider({ articles }: { articles: Article[] }) {
  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      spaceBetween={20}
      slidesPerView={1}
      breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
      rewind
      pagination={{ clickable: true }}
      autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
      className="article-slider !pb-12"
    >
      {articles.map((article, index) => (
        <SwiperSlide key={article.id} className="!flex !h-auto">
          <ArticleCard article={article} index={index} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
