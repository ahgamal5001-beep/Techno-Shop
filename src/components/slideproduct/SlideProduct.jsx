import React from "react";
import Product from "./Product";
import "./SlideProduct.css";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";

import { Navigation, Autoplay } from "swiper/modules";

function SlideProduct({ title, data }) {
  return (
    <div className="slide-products slide">
      <div className="container">
        <div className="top-slide">
          <h2>{title}</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
        </div>

        <Swiper
          slidesPerView={4}
          breakpoints={{
            0: { slidesPerView: 1.15 },
            480: { slidesPerView: 2.15 },
            768: { slidesPerView: 3 },
            992: { slidesPerView: 4 },
          }}
          loop={true}
          autoplay={{
            delay: 2100,
            disableOnInteraction: false,
          }}
          navigation={true}
          modules={[Navigation, Autoplay]}
          className="mySwiper"
        >
          {data?.map((item) => (
            <SwiperSlide key={item.id}>
              <Product item={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default SlideProduct;